import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { requireStaff } from "../_shared/staff-auth.ts";

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";
const TARGET_URL = "https://metropol-bz.de";

function response(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function coversTarget(siteUrl: string, target: URL) {
  if (siteUrl.startsWith("sc-domain:")) {
    const domain = siteUrl.slice("sc-domain:".length).toLowerCase();
    const host = target.hostname.toLowerCase();
    return host === domain || host.endsWith(`.${domain}`);
  }
  try {
    return target.href.startsWith(new URL(siteUrl).href);
  } catch {
    return false;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return response({ error: "Method not allowed" }, 405);

  try {
    const auth = await requireStaff(req);
    if (auth.response) return auth.response;

    const lovableKey = Deno.env.get("LOVABLE_API_KEY");
    const connectionKey = Deno.env.get("GOOGLE_SEARCH_CONSOLE_API_KEY");
    if (!lovableKey || !connectionKey) return response({ error: "Search Console connection is not configured" }, 503);
    const headers = { Authorization: `Bearer ${lovableKey}`, "X-Connection-Api-Key": connectionKey, "Content-Type": "application/json" };

    const sitesResponse = await fetch(`${GATEWAY}/webmasters/v3/sites`, { headers });
    if (!sitesResponse.ok) return response({ error: "Could not list Search Console properties", status: sitesResponse.status, details: await sitesResponse.text() }, sitesResponse.status);
    const sites = await sitesResponse.json() as { siteEntry?: { siteUrl: string; permissionLevel?: string }[] };
    const target = new URL(TARGET_URL);
    const matches = (sites.siteEntry ?? []).filter((entry) => entry.permissionLevel !== "siteUnverifiedUser" && coversTarget(entry.siteUrl, target));
    if (matches.length === 0) return response({ error: "No verified Search Console property covers this website" }, 404);
    if (matches.length > 1) return response({ error: "Multiple Search Console properties match; select one explicitly", candidates: matches.map((entry) => entry.siteUrl) }, 409);
    const siteUrl = matches[0].siteUrl;

    const periodEnd = new Date();
    periodEnd.setUTCDate(periodEnd.getUTCDate() - 1);
    const periodStart = new Date(periodEnd);
    periodStart.setUTCDate(periodStart.getUTCDate() - 27);
    const startDate = periodStart.toISOString().slice(0, 10);
    const endDate = periodEnd.toISOString().slice(0, 10);

    const query = async (dimensions: string[], rowLimit: number) => {
      const result = await fetch(`${GATEWAY}/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
        method: "POST",
        headers,
        body: JSON.stringify({ startDate, endDate, dimensions, rowLimit, orderBy: [{ fieldName: "CLICKS", sortOrder: "DESCENDING" }] }),
      });
      if (result.status === 403) return { error: "The connected account cannot access this property", status: 403 } as const;
      if (!result.ok) throw new Error(`Search Analytics failed [${result.status}]: ${await result.text()}`);
      return result.json();
    };

    const [totals, queries, pages] = await Promise.all([
      query([], 1),
      query(["query"], 25),
      query(["page"], 25),
    ]);
    if ("error" in totals || "error" in queries || "error" in pages) return response({ error: "Search Console property access failed" }, 403);

    const total = totals.rows?.[0] ?? { clicks: 0, impressions: 0, ctr: 0, position: 0 };
    const snapshot = {
      target_url: TARGET_URL,
      site_url: siteUrl,
      period_start: startDate,
      period_end: endDate,
      clicks: total.clicks,
      impressions: total.impressions,
      ctr: total.ctr,
      average_position: total.position,
      top_queries: queries.rows ?? [],
      top_pages: pages.rows ?? [],
    };
    const { data: saved, error: saveError } = await auth.service.from("seo_search_snapshots").insert(snapshot).select().single();
    if (saveError) throw saveError;
    return response(saved);
  } catch (error) {
    console.error("seo-search-console", error);
    return response({ error: error instanceof Error ? error.message : "Unknown error" }, 500);
  }
});
