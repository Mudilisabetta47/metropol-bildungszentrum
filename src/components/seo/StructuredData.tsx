import { Helmet } from "react-helmet-async";
import { DEFAULT_SOCIAL_IMAGE, SITE_URL } from "@/config/seo";

const organizationData = {
  "@type": ["EducationalOrganization", "DrivingSchool"],
  "@id": `${SITE_URL}/#organization`,
  name: "METROPOL Bildungszentrum GmbH",
  alternateName: "Metropol BZ",
  description: "Berufskraftfahrer-Ausbildung, Fahrlehrer-Ausbildung und BKF-Weiterbildung in Niedersachsen und Bremen.",
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` },
  image: DEFAULT_SOCIAL_IMAGE,
  telephone: "+49 511 6425068",
  email: "info@metropol-bz.de",
  foundingDate: "2020",
  areaServed: [
    { "@type": "State", name: "Niedersachsen" },
    { "@type": "State", name: "Bremen" },
  ],
  sameAs: [
    "https://www.facebook.com/metropolbildungszentrum",
    "https://www.instagram.com/metropolbildungszentrum",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vahrenwalder Str. 213",
    addressLocality: "Hannover",
    postalCode: "30165",
    addressCountry: "DE",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+49 511 6425068",
    contactType: "customer service",
    availableLanguage: ["German"],
  },
};

const websiteData = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: "METROPOL Bildungszentrum",
  inLanguage: "de-DE",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const locationsData = [
  {
    "@type": ["LocalBusiness", "EducationalOrganization"],
    "@id": `${SITE_URL}/standort/hannover#location`,
    name: "METROPOL Bildungszentrum Hannover",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: { "@type": "PostalAddress", streetAddress: "Vahrenwalder Str. 213", addressLocality: "Hannover", postalCode: "30165", addressCountry: "DE" },
    telephone: "+49 511 6425068",
    email: "info@metropol-bz.de",
    url: `${SITE_URL}/standort/hannover`,
    openingHours: ["Mo-Fr 08:00-12:00", "Mo-Fr 12:30-16:30"],
  },
  {
    "@type": ["LocalBusiness", "EducationalOrganization"],
    "@id": `${SITE_URL}/standort/garbsen#location`,
    name: "METROPOL Bildungszentrum Garbsen",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: { "@type": "PostalAddress", streetAddress: "Planetenring 25-27", addressLocality: "Garbsen", postalCode: "30823", addressCountry: "DE" },
    telephone: "+49 5137 8903395",
    email: "garbsen@fahrschule-metropol.de",
    url: `${SITE_URL}/standort/garbsen`,
    openingHours: ["Mo-Fr 08:00-12:00", "Mo-Fr 12:30-16:30"],
  },
  {
    "@type": ["LocalBusiness", "EducationalOrganization"],
    "@id": `${SITE_URL}/standort/bremen#location`,
    name: "METROPOL Bildungszentrum Bremen",
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    address: { "@type": "PostalAddress", streetAddress: "Bahnhofsplatz 41", addressLocality: "Bremen", postalCode: "28195", addressCountry: "DE" },
    telephone: "+49 421 48445910",
    email: "bremen@fahrschule-metropol.de",
    url: `${SITE_URL}/standort/bremen`,
    openingHours: ["Mo-Fr 08:00-12:00", "Mo-Fr 12:30-16:30"],
  },
];

const coursesData = [
  {
    "@type": "Course",
    "@id": `${SITE_URL}/fuehrerschein/c-ce#course`,
    name: "LKW-Führerschein Klasse C/CE",
    description: "Ausbildung zum Berufskraftfahrer mit LKW-Führerschein Klasse C und CE.",
    provider: { "@id": `${SITE_URL}/#organization` },
    educationalCredentialAwarded: "Führerschein Klasse C/CE",
    occupationalCategory: "Berufskraftfahrer",
    courseMode: "onsite",
    availableLanguage: ["German"],
    url: `${SITE_URL}/fuehrerschein/c-ce`,
  },
  {
    "@type": "Course",
    "@id": `${SITE_URL}/fuehrerschein/d-de#course`,
    name: "Bus-Führerschein Klasse D/DE",
    description: "Ausbildung zum Busfahrer mit Führerschein Klasse D und DE.",
    provider: { "@id": `${SITE_URL}/#organization` },
    educationalCredentialAwarded: "Führerschein Klasse D/DE",
    occupationalCategory: "Busfahrer",
    courseMode: "onsite",
    availableLanguage: ["German"],
    url: `${SITE_URL}/fuehrerschein/d-de`,
  },
  {
    "@type": "Course",
    "@id": `${SITE_URL}/fahrlehrer-ausbildung#course`,
    name: "Fahrlehrer-Ausbildung",
    description: "Fahrlehrerausbildung mit theoretischer und praktischer Ausbildung.",
    provider: { "@id": `${SITE_URL}/#organization` },
    educationalCredentialAwarded: "Fahrlehrerlaubnis",
    occupationalCategory: "Fahrlehrer",
    courseMode: "onsite",
    availableLanguage: ["German"],
    url: `${SITE_URL}/fahrlehrer-ausbildung`,
  },
  {
    "@type": "Course",
    "@id": `${SITE_URL}/fuehrerschein/bkf-weiterbildung-module-1-5-nach-bkrfqg#course`,
    name: "BKF-Weiterbildung Module 1–5",
    description: "Berufskraftfahrer-Weiterbildung nach BKrFQG.",
    provider: { "@id": `${SITE_URL}/#organization` },
    educationalCredentialAwarded: "Nachweis der BKF-Weiterbildung",
    occupationalCategory: "Berufskraftfahrer",
    courseMode: "onsite",
    availableLanguage: ["German"],
    url: `${SITE_URL}/fuehrerschein/bkf-weiterbildung-module-1-5-nach-bkrfqg`,
  },
];

export function generateBreadcrumbData(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [organizationData, websiteData, ...locationsData, ...coursesData],
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(graph)}</script>
    </Helmet>
  );
}

export { organizationData, locationsData, coursesData, SITE_URL };
