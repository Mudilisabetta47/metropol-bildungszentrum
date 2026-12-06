import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { guideArticles } from "../src/data/ratgeber";
import { SITE_URL } from "../src/config/seo";

interface SitemapEntry {
  path: string;
  priority: string;
  changefreq: "weekly" | "monthly" | "yearly";
  lastmod?: string;
}

const staticEntries: SitemapEntry[] = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/berufskraftfahrer", changefreq: "weekly", priority: "0.9" },
  { path: "/bildungsgutschein", changefreq: "weekly", priority: "0.9" },
  { path: "/fahrlehrer-ausbildung", changefreq: "monthly", priority: "0.9" },
  { path: "/ratgeber", changefreq: "weekly", priority: "0.8" },
  { path: "/ueber-uns", changefreq: "monthly", priority: "0.6" },
  { path: "/kontakt", changefreq: "monthly", priority: "0.7" },
];

const fallbackCourses = [
  "auslieferungsfahrer", "beschleunigte-grundqualifikation-nach-bkrfqg",
  "bkf-weiterbildung-modul-1-eco-training-assistenzsysteme", "bkf-weiterbildung-modul-1-intelligent-fahren",
  "bkf-weiterbildung-modul-2-rechtssicher-dokumentieren", "bkf-weiterbildung-modul-2-sozialvorschriften-fahrtenschreiber",
  "bkf-weiterbildung-modul-3-sicher-und-gesund-unterwegs", "bkf-weiterbildung-modul-4-professionell-kundenorientiert",
  "bkf-weiterbildung-modul-5-gueterverkehr-spezial", "bkf-weiterbildung-modul-5-personenverkehr-spezial",
  "bkf-weiterbildung-module-1-5-nach-bkrfqg", "c-ce", "c1-c1e", "citylogistiker", "d-de",
  "fahrlehrer-a", "fahrlehrer-ausbildung-be", "fahrlehrer-ce", "fahrlehrer-de",
  "fahrlehrer-fortbildungslehrgang-53-abs-1", "fahrlehrer-fortbildungslehrgang-nach-7-bkrfqv",
  "fortbildungslehrgang-fuer-ausbildungsfahrlehrer-53-abs-3",
];
const fallbackLocations = ["hannover", "garbsen", "bremen"];
const excludedCourseAliases = new Set([
  "bkf-weiterbildung-modul-3-sicher-gesund-unterwegs",
  "bkf-weiterbildung-modul-4-professionell-kundenorientiertu",
]);

function localEnv() {
  try {
    return Object.fromEntries(
      readFileSync(resolve(".env"), "utf8")
        .split(/\r?\n/)
        .filter((line) => line && !line.startsWith("#") && line.includes("="))
        .map((line) => {
          const index = line.indexOf("=");
          return [line.slice(0, index).trim(), line.slice(index + 1).trim().replace(/^['"]|['"]$/g, "")];
        }),
    );
  } catch {
    return {} as Record<string, string>;
  }
}

async function fetchPublished(table: "courses" | "locations") {
  const env = { ...localEnv(), ...process.env };
  const baseUrl = env.VITE_SUPABASE_URL;
  const anonKey = env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!baseUrl || !anonKey) throw new Error("Backend configuration is unavailable");

  const select = table === "courses" ? "slug,category" : "slug";
  const response = await fetch(`${baseUrl}/rest/v1/${table}?select=${select}&is_active=eq.true`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
  });
  if (!response.ok) throw new Error(`${table} request failed with HTTP ${response.status}`);
  const rows = await response.json() as { slug: string; category?: string }[];
  return rows
    .filter((row) => table !== "courses" || (row.category !== "sprache" && !excludedCourseAliases.has(row.slug)))
    .map((row) => row.slug)
    .sort();
}

async function publishedSlugs(table: "courses" | "locations") {
  try {
    return await fetchPublished(table);
  } catch (error) {
    const fallback = table === "courses" ? fallbackCourses : fallbackLocations;
    console.warn(`Sitemap: using verified ${table} fallback (${error instanceof Error ? error.message : "unknown error"})`);
    return fallback;
  }
}

function xml(entries: SitemapEntry[]) {
  const urls = entries.map((entry) => [
    "  <url>",
    `    <loc>${SITE_URL}${entry.path}</loc>`,
    entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
    `    <changefreq>${entry.changefreq}</changefreq>`,
    `    <priority>${entry.priority}</priority>`,
    "  </url>",
  ].filter(Boolean).join("\n"));

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
}

const [courses, locations] = await Promise.all([publishedSlugs("courses"), publishedSlugs("locations")]);
const entries: SitemapEntry[] = [
  ...staticEntries,
  ...guideArticles.map((article) => ({ path: `/ratgeber/${article.slug}`, lastmod: article.updatedAt, changefreq: "monthly" as const, priority: "0.7" })),
  ...locations.map((slug) => ({ path: `/standort/${slug}`, changefreq: "weekly" as const, priority: "0.8" })),
  ...courses.map((slug) => ({ path: `/fuehrerschein/${slug}`, changefreq: "weekly" as const, priority: "0.8" })),
];

writeFileSync(resolve("public/sitemap.xml"), xml(entries));
console.log(`Sitemap written with ${entries.length} canonical public URLs (${courses.length} courses, ${locations.length} locations, ${guideArticles.length} guides).`);
