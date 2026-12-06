export const SITE_URL = "https://metropol-bz.de";
export const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/images/metropol-social.jpg`;

export interface SeoEntry {
  title: string;
  description: string;
  robots?: string;
}

export const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const PRIVATE_ROBOTS = "noindex, nofollow, noarchive";

export const staticSeo: Record<string, SeoEntry> = {
  "/": {
    title: "Berufskraftfahrer-Ausbildung in Hannover, Garbsen & Bremen | METROPOL",
    description: "Berufskraftfahrer-Ausbildung, LKW- und Busführerschein, BKF-Module und Fahrlehrer-Ausbildung in Hannover, Garbsen und Bremen. Persönliche Beratung zu Kursen und Förderung.",
  },
  "/berufskraftfahrer": {
    title: "Berufskraftfahrer werden: Ausbildung, Umschulung & Weiterbildung | METROPOL",
    description: "Berufskraftfahrer werden in Hannover, Garbsen oder Bremen: LKW- und Busführerschein, beschleunigte Grundqualifikation, BKF-Weiterbildung und Beratung zum Bildungsgutschein.",
  },
  "/bildungsgutschein": {
    title: "Bildungsgutschein für LKW-, Bus- & BKF-Weiterbildung | METROPOL",
    description: "Bildungsgutschein für berufliche Weiterbildung einlösen: Voraussetzungen, Antrag und zugelassene Kurse in Hannover, Garbsen und Bremen. Jetzt Förderberatung anfragen.",
  },
  "/fahrlehrer-ausbildung": {
    title: "Fahrlehrer-Ausbildung BE, CE & DE in Niedersachsen | METROPOL",
    description: "Fahrlehrer werden in Hannover, Garbsen oder Bremen: Ausbildungsinhalte, Voraussetzungen, Ablauf und Fördermöglichkeiten für die Fahrlehrerklassen BE, CE und DE.",
  },
  "/ratgeber": {
    title: "Ratgeber für Berufskraftfahrer & Bildungsgutschein | METROPOL",
    description: "Fachlich geprüfte Ratgeber zu Berufskraftfahrer-Ausbildung, beschleunigter Grundqualifikation, BKF-Modulen, Fahrerqualifizierungsnachweis und Bildungsgutschein.",
  },
  "/ueber-uns": {
    title: "Über das METROPOL Bildungszentrum | Aus- und Weiterbildung",
    description: "Lernen Sie das METROPOL Bildungszentrum, seine Ausbildungsangebote und die Standorte Hannover, Garbsen und Bremen kennen.",
  },
  "/kontakt": {
    title: "Kontakt & Beratung für Ihre Weiterbildung | METROPOL",
    description: "Kontaktieren Sie das METROPOL Bildungszentrum für eine persönliche Kurs- und Förderberatung in Hannover, Garbsen oder Bremen.",
  },
  "/impressum": {
    title: "Impressum | METROPOL Bildungszentrum",
    description: "Impressum und gesetzliche Anbieterkennzeichnung der METROPOL Bildungszentrum GmbH.",
    robots: "noindex, follow",
  },
  "/datenschutz": {
    title: "Datenschutzerklärung | METROPOL Bildungszentrum",
    description: "Informationen der METROPOL Bildungszentrum GmbH zum Datenschutz und zur Verarbeitung personenbezogener Daten.",
    robots: "noindex, follow",
  },
};

export const publicRoutePatterns = [
  "/",
  "/berufskraftfahrer",
  "/bildungsgutschein",
  "/fahrlehrer-ausbildung",
  "/ratgeber",
  "/ratgeber/:slug",
  "/ueber-uns",
  "/kontakt",
  "/impressum",
  "/datenschutz",
  "/fuehrerschein/:classType",
  "/standort/:locationSlug",
];

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}
