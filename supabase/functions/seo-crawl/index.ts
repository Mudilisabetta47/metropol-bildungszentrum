import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { requireStaff } from "../_shared/staff-auth.ts";

const corsJsonHeaders = { ...corsHeaders, "Content-Type": "application/json" };
const BASE_URL = "https://metropol-bz.de";
const CONCURRENCY = 3;

function extractFirst(html: string, pattern: RegExp) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

function normalizeUrl(value: string) {
  try {
    const url = new URL(value);
    url.hash = "";
    url.search = "";
    url.pathname = url.pathname.replace(/\/+$/, "") || "/";
    return url.href;
  } catch {
    return value;
  }
}

async function checkUrl(url: string) {
  const started = performance.now();
  try {
    const res = await fetch(url, {
      redirect: "manual",
      signal: AbortSignal.timeout(15000),
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" },
    });
    const responseTime = Math.round(performance.now() - started);
    const location = res.headers.get("location") ?? "";
    const redirectTarget = [301, 302, 307, 308].includes(res.status)
      ? (location.startsWith("/") ? `${BASE_URL}${location}` : location)
      : "";
    const contentType = res.headers.get("content-type") ?? "";
    const html = res.ok && contentType.includes("text/html") ? await res.text() : "";
    if (res.body && !html) await res.body.cancel();

    const canonical = extractFirst(html, /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i)
      || extractFirst(html, /<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["']/i);
    const title = extractFirst(html, /<title[^>]*>([\s\S]*?)<\/title>/i).replace(/\s+/g, " ");
    const robots = extractFirst(html, /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/i)
      || extractFirst(html, /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']robots["']/i);
    const description = extractFirst(html, /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)
      || extractFirst(html, /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i);
    const issues: string[] = [];
    if (html) {
      if (!title) issues.push("Seitentitel fehlt im HTML");
      if (!description) issues.push("Meta-Description fehlt im HTML");
      if (!canonical) issues.push("Canonical fehlt im HTML");
      if (canonical && normalizeUrl(canonical) !== normalizeUrl(url)) issues.push(`Canonical verweist auf ${canonical}`);
      if (/\bnoindex\b/i.test(robots)) issues.push("Seite enthält noindex");
      if (!/<h1\b/i.test(html)) issues.push("H1 fehlt im gelieferten HTML");
    }

    return {
      url,
      status_code: res.status,
      response_time_ms: responseTime,
      error_message: res.status >= 400 ? `HTTP ${res.status}` : null,
      content_length: html ? new TextEncoder().encode(html).length : 0,
      redirected_to: redirectTarget || null,
      is_error: res.status >= 400 || res.status === 0,
      canonical_url: canonical || null,
      meta_title: title || null,
      meta_robots: robots || null,
      seo_issues: issues,
      checked_at: new Date().toISOString(),
    };
  } catch {
    return {
      url,
      status_code: null,
      response_time_ms: Math.round(performance.now() - started),
      error_message: "URL nicht erreichbar oder Zeitüberschreitung",
      content_length: 0,
      redirected_to: null,
      is_error: true,
      canonical_url: null,
      meta_title: null,
      meta_robots: null,
      seo_issues: ["URL nicht erreichbar oder Zeitüberschreitung"],
      checked_at: new Date().toISOString(),
    };
  }
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, worker: (item: T) => Promise<R>) {
  const results = new Array<R>(items.length);
  let index = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (index < items.length) {
      const current = index++;
      results[current] = await worker(items[current]);
    }
  }));
  return results;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return new Response(JSON.stringify({ error: "Method not allowed" }), { status: 405, headers: corsJsonHeaders });

  try {
    const crawlStarted = performance.now();
    const auth = await requireStaff(req);
    if (auth.response) return auth.response;

    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`, { signal: AbortSignal.timeout(15000) });
    if (!sitemapRes.ok) throw new Error(`Sitemap fetch failed: ${sitemapRes.status}`);
    const xml = await sitemapRes.text();
    const urls = [...new Set([...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1].trim()))]
      .filter((url) => { try { return new URL(url).origin === BASE_URL; } catch { return false; } });
    if (urls.length === 0) throw new Error("No same-origin URLs found in sitemap");
    if (urls.length > 500) throw new Error("Crawl limit of 500 URLs exceeded");
    const sortedUrls = [...urls].sort();
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(sortedUrls.join("\n")));
    const sitemapHash = Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");

    const results = await mapWithConcurrency(urls, CONCURRENCY, checkUrl);
    const errorCount = results.filter((r) => r.is_error).length;
    const redirectCount = results.filter((r) => r.status_code !== null && r.status_code >= 300 && r.status_code < 400).length;
    const okCount = results.filter((r) => r.status_code === 200).length;
    const seoIssueCount = results.reduce((sum, row) => sum + row.seo_issues.length, 0);

    const { data: prevSnapshot } = await auth.service.from("seo_sitemap_snapshots")
      .select("content_hash,urls").order("captured_at", { ascending: false }).limit(1).maybeSingle();
    const previousUrls = new Set(Array.isArray(prevSnapshot?.urls) ? prevSnapshot.urls as string[] : []);
    const currentUrls = new Set(urls);
    const addedUrls = prevSnapshot ? urls.filter((url) => !previousUrls.has(url)) : urls;
    const removedUrls = prevSnapshot ? [...previousUrls].filter((url) => !currentUrls.has(url)) : [];

    const { data: run, error: runError } = await auth.service.from("seo_crawl_runs").insert({
      finished_at: new Date().toISOString(),
      duration_ms: Math.round(performance.now() - crawlStarted),
      total_urls: urls.length,
      ok_count: okCount,
      error_count: errorCount,
      redirect_count: redirectCount,
      source: "manual",
      notes: `${seoIssueCount} HTML-/SEO-Hinweise`,
    }).select().single();
    if (runError) throw runError;

    const { error: resultsError } = await auth.service.from("seo_crawl_results")
      .insert(results.map(({ is_error: _isError, ...r }) => ({ ...r, run_id: run.id })));
    if (resultsError) throw resultsError;

    await auth.service.from("seo_sitemap_snapshots").insert({
      url_count: urls.length,
      content_hash: sitemapHash,
      urls: sortedUrls,
      added_urls: addedUrls,
      removed_urls: removedUrls,
    });

    return new Response(JSON.stringify({
      run_id: run.id,
      total: urls.length,
      ok: okCount,
      errors: errorCount,
      redirects: redirectCount,
      seo_issues: seoIssueCount,
      urls_added: addedUrls.length,
      urls_removed: removedUrls.length,
      sitemap_hash: sitemapHash,
    }), { headers: corsJsonHeaders });
  } catch (error) {
    console.error("seo-crawl", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), { status: 500, headers: corsJsonHeaders });
  }
});
