import { createClient, type SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";

function jsonError(message: string, status: number) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

export async function requireStaff(req: Request): Promise<
  { service: SupabaseClient; userId: string; response?: never } | { response: Response; service?: never; userId?: never }
> {
  const authorization = req.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) return { response: jsonError("Authentication required", 401) };

  const url = Deno.env.get("SUPABASE_URL")!;
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const userClient = createClient(url, anonKey, { global: { headers: { Authorization: authorization } } });
  const { data: { user }, error: userError } = await userClient.auth.getUser();
  if (userError || !user) return { response: jsonError("Invalid or expired session", 401) };

  const service = createClient(url, serviceKey);
  const { data: roles, error: roleError } = await service
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .in("role", ["admin", "super_admin"])
    .limit(1);
  if (roleError) return { response: jsonError("Could not verify staff access", 500) };
  if (!roles?.length) return { response: jsonError("Staff access required", 403) };

  return { service, userId: user.id };
}
