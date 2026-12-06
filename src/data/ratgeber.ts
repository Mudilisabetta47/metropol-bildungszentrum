export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface GuideSource {
  title: string;
  url: string;
}

export interface GuideArticle {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  category: string;
  updatedAt: string;
  directAnswer: string;
  sections: GuideSection[];
  sources: GuideSource[];
  relatedCourse?: { name: string; path: string };
}

export const guideArticles: GuideArticle[] = [
  {
    slug: "bildungsgutschein-beantragen",
    title: "Bildungsgutschein beantragen: Voraussetzungen und Ablauf",
    shortTitle: "Wie bekomme ich einen Bildungsgutschein?",
    description: "Wie Sie einen Bildungsgutschein für eine berufliche Weiterbildung beantragen, welche Unterlagen wichtig sind und welche Entscheidung die Agentur für Arbeit trifft.",
    category: "Förderung",
    updatedAt: "2026-12-06",
    directAnswer: "Einen Bildungsgutschein beantragen Sie bei Ihrer Agentur für Arbeit. In einem persönlichen Beratungsgespräch wird geprüft, ob die Weiterbildung für Ihre berufliche Eingliederung notwendig ist und ob Träger und Maßnahme zugelassen sind. Einen automatischen Anspruch gibt es nicht.",
    sections: [
      {
        heading: "Was ist ein Bildungsgutschein?",
        paragraphs: [
          "Der Bildungsgutschein ist eine individuelle Zusage der Agentur für Arbeit zur Förderung einer beruflichen Weiterbildung. Er enthält unter anderem das Bildungsziel, die Geltungsdauer und den regionalen Bezug. Diese Angaben sind für die Auswahl des Kurses verbindlich.",
          "Seit dem 1. Januar 2025 erfolgt die finanzielle Unterstützung auch für Kundinnen und Kunden des Jobcenters durch die Agentur für Arbeit. Die konkrete Förderentscheidung wird immer im Einzelfall getroffen.",
        ],
      },
      {
        heading: "Wie läuft die Beantragung ab?",
        bullets: [
          "Klären Sie zunächst, welches berufliche Ziel Sie mit der Weiterbildung erreichen möchten.",
          "Wählen Sie eine passende, für die Förderung zugelassene Maßnahme und lassen Sie sich die Kursinformationen geben.",
          "Vereinbaren Sie ein Beratungsgespräch mit Ihrer Arbeitsvermittlung und erläutern Sie Ihre berufliche Situation.",
          "Reichen Sie die geforderten Unterlagen ein und warten Sie die individuelle Entscheidung ab.",
          "Stimmen Sie nach der Bewilligung den Kursbeginn mit dem Bildungsträger ab.",
        ],
      },
      {
        heading: "Welche Kosten werden übernommen?",
        paragraphs: [
          "Mit dem Bildungsgutschein sichert die Agentur für Arbeit die Übernahme der im Einzelfall festgelegten Weiterbildungskosten zu. Weitere Leistungen hängen von den individuellen Voraussetzungen und der Bewilligung ab. Verbindlich ist deshalb immer der ausgestellte Bildungsgutschein beziehungsweise die Bewilligung.",
        ],
      },
      {
        heading: "Wie unterstützt METROPOL?",
        paragraphs: [
          "Wir besprechen mit Ihnen die passende Qualifizierung und stellen die für Ihr Beratungsgespräch benötigten Kursinformationen zusammen. Die Förderentscheidung selbst kann und darf der Bildungsträger nicht übernehmen.",
        ],
      },
    ],
    sources: [
      { title: "Bundesagentur für Arbeit: Bildungsgutschein für berufliche Weiterbildung", url: "https://www.arbeitsagentur.de/karriere-und-weiterbildung/bildungsgutschein" },
      { title: "Bundesagentur für Arbeit: Förderung der beruflichen Weiterbildung", url: "https://www.arbeitsagentur.de/karriere-und-weiterbildung/foerderung-berufliche-weiterbildung" },
    ],
    relatedCourse: { name: "Zur Bildungsgutschein-Beratung", path: "/bildungsgutschein" },
  },
  {
    slug: "beschleunigte-grundqualifikation",
    title: "Beschleunigte Grundqualifikation für LKW und Bus",
    shortTitle: "Was ist die beschleunigte Grundqualifikation?",
    description: "Definition, Unterschied zur Grundqualifikation und gesetzlicher Ablauf der beschleunigten Grundqualifikation nach BKrFQG.",
    category: "Berufskraftfahrer",
    updatedAt: "2026-12-06",
    directAnswer: "Die beschleunigte Grundqualifikation ist ein gesetzlich geregelter Weg in bestimmte gewerbliche Fahrertätigkeiten. Sie wird durch Unterricht bei einer anerkannten Ausbildungsstätte und eine bestandene theoretische Prüfung bei einer Industrie- und Handelskammer erworben.",
    sections: [
      {
        heading: "Wie unterscheidet sie sich von der Grundqualifikation?",
        paragraphs: [
          "Nach § 2 BKrFQG wird die Grundqualifikation durch eine theoretische und eine praktische Prüfung bei einer Industrie- und Handelskammer oder durch bestimmte abgeschlossene Berufsausbildungen erworben. Bei der beschleunigten Grundqualifikation sind der Unterricht bei einer anerkannten Ausbildungsstätte und eine theoretische IHK-Prüfung vorgesehen.",
          "Beide Qualifikationen werden auf bestimmte Fahrerlaubnisklassen bezogen erworben. Welche Variante für Ihr Vorhaben benötigt wird, hängt unter anderem von Ihrer Fahrerlaubnis und der angestrebten Tätigkeit ab.",
        ],
      },
      {
        heading: "Was ist vor der Anmeldung zu klären?",
        bullets: [
          "Vorhandene Fahrerlaubnisklassen und gegebenenfalls frühere Qualifikationen",
          "Angestrebte Tätigkeit im Güter- oder Personenkraftverkehr",
          "Passender Kurs für die betreffende Fahrerlaubnisklasse",
          "Aktuelle Kurs- und Prüfungstermine sowie erforderliche Nachweise",
        ],
      },
      {
        heading: "Was passiert nach dem Erwerb?",
        paragraphs: [
          "Die regelmäßige Weiterbildung ist nach § 5 BKrFQG grundsätzlich im Abstand von jeweils fünf Jahren abzuschließen. Für die erste Weiterbildung gelten besondere Regelungen. Lassen Sie Ihren persönlichen Stichtag anhand Ihrer Dokumente prüfen, statt ausschließlich auf eine allgemeine Datumsangabe zu vertrauen.",
        ],
      },
    ],
    sources: [
      { title: "§ 2 BKrFQG: Erwerb der Grundqualifikation und der beschleunigten Grundqualifikation", url: "https://www.gesetze-im-internet.de/bkrfqg_2020/__2.html" },
      { title: "§ 5 BKrFQG: Weiterbildung", url: "https://www.gesetze-im-internet.de/bkrfqg_2020/__5.html" },
    ],
    relatedCourse: { name: "Kurs beschleunigte Grundqualifikation", path: "/fuehrerschein/beschleunigte-grundqualifikation-nach-bkrfqg" },
  },
  {
    slug: "bkf-module",
    title: "BKF-Module 1 bis 5: Welche Weiterbildung benötige ich?",
    shortTitle: "Welche BKF-Module benötige ich?",
    description: "Wie die BKF-Weiterbildung nach BKrFQG funktioniert, wie die Module zusammenhängen und worauf Sie bei Ihrem persönlichen Stichtag achten sollten.",
    category: "BKF-Weiterbildung",
    updatedAt: "2026-12-06",
    directAnswer: "Die BKF-Weiterbildung besteht aus mehreren Unterrichtsbereichen und wird bei einer anerkannten Ausbildungsstätte absolviert. Sie ist grundsätzlich alle fünf Jahre abzuschließen. Welche Module und Termine für Sie passen, richtet sich nach Ihrem Qualifikationsstand, Ihrer Tätigkeit und Ihrem persönlichen Fristende.",
    sections: [
      {
        heading: "Warum gibt es die BKF-Weiterbildung?",
        paragraphs: [
          "Die Weiterbildung soll die durch die Grundqualifikation oder beschleunigte Grundqualifikation vermittelten Fertigkeiten und Kenntnisse aktuell halten. Nach § 5 BKrFQG gilt sie für alle Fahrerlaubnisklassen, für die bei der betreffenden Person eine Weiterbildungspflicht besteht.",
        ],
      },
      {
        heading: "Welche Themen stehen im Kursangebot?",
        bullets: [
          "Modul 1: umweltbewusstes und sicheres Fahren beziehungsweise Fahrzeugtechnik",
          "Modul 2: rechtliche und sozialrechtliche Vorschriften",
          "Modul 3: Sicherheit, Gesundheit und Verantwortung im Straßenverkehr",
          "Modul 4: professionelles und kundenorientiertes Verhalten",
          "Modul 5: vertiefende Inhalte für Güter- oder Personenverkehr",
        ],
        paragraphs: [
          "Die genaue Zuordnung und Bezeichnung der angebotenen Module finden Sie auf den jeweiligen Kursseiten. Prüfen Sie vor der Buchung, ob die Auswahl Ihren Qualifikationsbedarf abdeckt.",
        ],
      },
      {
        heading: "Woran erkenne ich meinen Weiterbildungsbedarf?",
        paragraphs: [
          "Ausgangspunkt sind Ihre vorhandenen Nachweise und das Datum der letzten Grundqualifikation oder Weiterbildung. Bei einer Rückkehr in eine entsprechende Fahrertätigkeit können besondere Regelungen gelten. Auch ein Unternehmenswechsel ändert eine bereits erfolgte Weiterbildung nach § 5 Abs. 6 BKrFQG nicht.",
        ],
      },
    ],
    sources: [
      { title: "§ 5 BKrFQG: Weiterbildung", url: "https://www.gesetze-im-internet.de/bkrfqg_2020/__5.html" },
      { title: "Berufskraftfahrerqualifikationsgesetz – aktuelle Gesetzesfassung", url: "https://www.gesetze-im-internet.de/bkrfqg_2020/BJNR257510020.html" },
    ],
    relatedCourse: { name: "BKF-Weiterbildung Module 1–5", path: "/fuehrerschein/bkf-weiterbildung-module-1-5-nach-bkrfqg" },
  },
  {
    slug: "fahrerqualifizierungsnachweis",
    title: "Fahrerqualifizierungsnachweis und Schlüsselzahl 95",
    shortTitle: "Wie funktioniert der Fahrerqualifizierungsnachweis?",
    description: "Wozu der Fahrerqualifizierungsnachweis dient, welche Nachweise im Straßenverkehr gelten und warum Ihre persönlichen Dokumente entscheidend sind.",
    category: "Nachweise",
    updatedAt: "2026-12-06",
    directAnswer: "Der Fahrerqualifizierungsnachweis dokumentiert die erforderliche berufliche Qualifikation. Zusammen mit den gesetzlich vorgesehenen Nachweisen auf der Fahrerlaubnis oder im Fahrerlaubnisregister bildet er die Grundlage für die Kontrolle der Qualifikationspflicht. Für Ihre persönliche Situation sind die vorhandenen Dokumente und Eintragungen maßgeblich.",
    sections: [
      {
        heading: "Wann ist ein Qualifikationsnachweis erforderlich?",
        paragraphs: [
          "Das BKrFQG regelt, welche Fahrer im Güter- oder Personenkraftverkehr eine Grundqualifikation und regelmäßige Weiterbildungen benötigen. Der Nachweis dient dazu, die Einhaltung dieser Anforderungen zu dokumentieren. Ob und in welchem Umfang die Pflicht für Sie gilt, hängt von Fahrzeug, Tätigkeit und möglichen Ausnahmen ab.",
        ],
      },
      {
        heading: "Was sollten Sie für die Beratung bereitlegen?",
        bullets: [
          "Aktueller Führerschein und vorhandene Eintragungen",
          "Frühere Bescheinigungen über Grundqualifikation oder Weiterbildung",
          "Fahrerqualifizierungsnachweis, sofern bereits vorhanden",
          "Informationen zur angestrebten oder aktuellen Fahrertätigkeit",
        ],
      },
      {
        heading: "Was bedeutet die Schlüsselzahl 95?",
        paragraphs: [
          "Die Schlüsselzahl 95 wird im Zusammenhang mit dem Qualifikationsnachweis auf der Fahrerlaubnis verwendet. Entscheidend ist nicht nur die Zahl, sondern auch das jeweils eingetragene Geltungsdatum und die betreffende Fahrerlaubnisklasse. Eine Beratung sollte deshalb immer die originalen Angaben prüfen.",
        ],
      },
    ],
    sources: [
      { title: "§ 7 BKrFQG: Nachweis der Qualifikation", url: "https://www.gesetze-im-internet.de/bkrfqg_2020/__7.html" },
      { title: "§ 8 BKrFQG: Pflicht zum Mitführen des Nachweises", url: "https://www.gesetze-im-internet.de/bkrfqg_2020/__8.html" },
    ],
    relatedCourse: { name: "BKF-Weiterbildung ansehen", path: "/fuehrerschein/bkf-weiterbildung-module-1-5-nach-bkrfqg" },
  },
  {
    slug: "berufskraftfahrer-ausbildung-kosten",
    title: "Was kostet eine Berufskraftfahrer-Ausbildung?",
    shortTitle: "Was kostet die Berufskraftfahrer-Ausbildung?",
    description: "Welche Kostenbestandteile bei einer Berufskraftfahrer-Ausbildung zusammenkommen und warum ein individuelles Angebot wichtiger als ein pauschaler Preis ist.",
    category: "Ausbildung",
    updatedAt: "2026-12-06",
    directAnswer: "Die Kosten hängen vom gewählten Führerschein, den benötigten Qualifikationen, Ihren Vorkenntnissen und möglichen Förderungen ab. Ein seriöses Angebot sollte deshalb alle enthaltenen Leistungen und möglichen zusätzlichen Kosten transparent ausweisen.",
    sections: [
      {
        heading: "Welche Leistungen gehören in ein Angebot?",
        bullets: [
          "Theoretischer und praktischer Unterricht für den gewählten Kurs",
          "Erforderliche Qualifizierungen oder Module",
          "Anmelde-, Prüfungs- und Behördenkosten, soweit sie nicht bereits enthalten sind",
          "Lehrmaterial, Nachweise und gegebenenfalls weitere klar ausgewiesene Leistungen",
        ],
      },
      {
        heading: "Warum gibt es keinen einheitlichen Preis?",
        paragraphs: [
          "Bei bestehenden Fahrerlaubnisklassen, früheren Qualifikationen oder Erweiterungen kann sich der Ausbildungsbedarf deutlich unterscheiden. Auch Kursform und Standort können die Planung beeinflussen. Deshalb ist ein individuell geprüftes Angebot aussagekräftiger als ein allgemeiner Einstiegspreis ohne Leistungsumfang.",
        ],
      },
      {
        heading: "Wie kann ein Bildungsgutschein helfen?",
        paragraphs: [
          "Die Agentur für Arbeit kann eine berufliche Weiterbildung fördern, wenn die individuellen Voraussetzungen erfüllt sind und die Maßnahme zugelassen ist. Ob eine Förderung erfolgt und welche Kosten übernommen werden, ergibt sich aus der Bewilligung. Lassen Sie sich vor Kursbeginn beraten und reichen Sie die erforderlichen Unterlagen rechtzeitig ein.",
        ],
      },
    ],
    sources: [
      { title: "Bundesagentur für Arbeit: Bildungsgutschein", url: "https://www.arbeitsagentur.de/karriere-und-weiterbildung/bildungsgutschein" },
    ],
    relatedCourse: { name: "LKW-Führerschein C/CE ansehen", path: "/fuehrerschein/c-ce" },
  },
];

export function getGuideArticle(slug: string | undefined) {
  return guideArticles.find((article) => article.slug === slug);
}
