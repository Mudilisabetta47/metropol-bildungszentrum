import { Helmet } from "react-helmet-async";
import { matchPath, useLocation } from "react-router-dom";
import {
  DEFAULT_SOCIAL_IMAGE,
  INDEX_ROBOTS,
  PRIVATE_ROBOTS,
  SITE_URL,
  absoluteUrl,
  publicRoutePatterns,
  staticSeo,
} from "@/config/seo";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoProps {
  title: string;
  description: string;
  path?: string;
  canonicalPath?: string;
  robots?: string;
  image?: string;
  type?: "website" | "article";
  schemas?: Record<string, unknown>[];
  breadcrumbs?: BreadcrumbItem[];
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webpageSchema(title: string, description: string, path: string, image = DEFAULT_SOCIAL_IMAGE) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "de-DE",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: image,
      ...(image === DEFAULT_SOCIAL_IMAGE ? { width: 1200, height: 630 } : {}),
    },
  };
}

export function Seo({
  title,
  description,
  path,
  canonicalPath,
  robots = INDEX_ROBOTS,
  image = DEFAULT_SOCIAL_IMAGE,
  type = "website",
  schemas = [],
  breadcrumbs,
}: SeoProps) {
  const location = useLocation();
  const currentPath = path ?? `${location.pathname}${location.search}`;
  const canonical = absoluteUrl(canonicalPath ?? path ?? location.pathname);
  const socialImage = absoluteUrl(image);
  const structuredData = [
    webpageSchema(title, description, canonicalPath ?? path ?? location.pathname, socialImage),
    ...(breadcrumbs?.length ? [breadcrumbSchema(breadcrumbs)] : []),
    ...schemas,
  ];

  return (
    <Helmet prioritizeSeoTags>
      <html lang="de" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <link rel="canonical" href={canonical} />
      <meta property="og:locale" content="de_DE" />
      <meta property="og:site_name" content="METROPOL Bildungszentrum" />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={socialImage} />
      {socialImage === DEFAULT_SOCIAL_IMAGE && <meta property="og:image:width" content="1200" />}
      {socialImage === DEFAULT_SOCIAL_IMAGE && <meta property="og:image:height" content="630" />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={socialImage} />
      {structuredData.map((schema, index) => (
        <script key={`${canonical}-${index}`} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}

export function RouteSeo() {
  const { pathname } = useLocation();
  const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const isPublic = publicRoutePatterns.some((pattern) => matchPath({ path: pattern, end: true }, normalizedPath));
  const isPrivate = ["/admin", "/portal", "/auth", "/invite"].some(
    (prefix) => normalizedPath === prefix || normalizedPath.startsWith(`${prefix}/`),
  );
  const hasPageMetadata = [
    "/", "/berufskraftfahrer", "/bildungsgutschein", "/fahrlehrer-ausbildung",
    "/ratgeber", "/ratgeber/:slug", "/fuehrerschein/:classType", "/standort/:locationSlug",
  ].some((pattern) => matchPath({ path: pattern, end: true }, normalizedPath));
  if (hasPageMetadata) return null;

  const entry = staticSeo[normalizedPath];
  const title = entry?.title ?? (isPrivate ? "Geschützter Bereich | METROPOL" : isPublic ? "METROPOL Bildungszentrum" : "Seite nicht gefunden | METROPOL");
  const description = entry?.description ?? (isPrivate
    ? "Geschützter interner Bereich des METROPOL Bildungszentrums."
    : "Aus- und Weiterbildung für Berufskraftfahrer, Busfahrer und Fahrlehrer in Hannover, Garbsen und Bremen.");

  return (
    <Seo
      title={title}
      description={description}
      path={normalizedPath}
      robots={entry?.robots ?? (isPrivate || !isPublic ? PRIVATE_ROBOTS : INDEX_ROBOTS)}
      breadcrumbs={entry && normalizedPath !== "/" ? [
        { name: "Startseite", path: "/" },
        { name: title.split("|")[0].trim(), path: normalizedPath },
      ] : undefined}
    />
  );
}
