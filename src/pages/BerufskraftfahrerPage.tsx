import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Bus, CheckCircle, FileCheck, GraduationCap, MapPin, Phone, Truck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { Button } from "@/components/ui/button";
import { Seo } from "@/components/seo/Seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { guideArticles } from "@/data/ratgeber";
import { useSiteSettings, formatPhoneLink } from "@/hooks/useSiteSettings";

const paths = [
  { icon: Truck, title: "LKW-Führerschein C/CE", text: "Für den gewerblichen Güterverkehr: Fahrerlaubnis und Informationen zur passenden beruflichen Qualifikation.", path: "/fuehrerschein/c-ce" },
  { icon: Bus, title: "Busführerschein D/DE", text: "Für den Personenverkehr: Informationen zur Ausbildung für Busfahrerinnen und Busfahrer.", path: "/fuehrerschein/d-de" },
  { icon: GraduationCap, title: "Beschleunigte Grundqualifikation", text: "Unterricht bei einer anerkannten Ausbildungsstätte und theoretische IHK-Prüfung nach BKrFQG.", path: "/fuehrerschein/beschleunigte-grundqualifikation-nach-bkrfqg" },
  { icon: BookOpen, title: "BKF-Weiterbildung Module 1–5", text: "Regelmäßige Weiterbildung für Fahrerinnen und Fahrer mit entsprechender Qualifikationspflicht.", path: "/fuehrerschein/bkf-weiterbildung-module-1-5-nach-bkrfqg" },
  { icon: Truck, title: "Citylogistiker", text: "Qualifizierung für den Stadt- und Lieferverkehr; Voraussetzungen und Fördermöglichkeiten auf der Kursseite.", path: "/fuehrerschein/citylogistiker" },
  { icon: Truck, title: "Auslieferungsfahrer", text: "Informationen zur Qualifizierung für Auslieferungstätigkeiten mit Fahrerlaubnis Klasse B.", path: "/fuehrerschein/auslieferungsfahrer" },
];

const faqs = [
  { q: "Wie werde ich Berufskraftfahrer?", a: "Der Weg hängt von Ihrem beruflichen Ziel ab. Für viele gewerbliche Fahrertätigkeiten benötigen Sie neben der passenden Fahrerlaubnis eine Grundqualifikation oder beschleunigte Grundqualifikation. Für die regelmäßige Weiterbildung gelten die Regelungen des BKrFQG." },
  { q: "Kann ich die Ausbildung mit einem Bildungsgutschein finanzieren?", a: "Die Agentur für Arbeit kann eine berufliche Weiterbildung fördern, wenn die individuellen Voraussetzungen erfüllt sind und Träger sowie Maßnahme zugelassen sind. Die Entscheidung erfolgt nach einem persönlichen Beratungsgespräch." },
  { q: "Wo findet die Ausbildung statt?", a: "METROPOL hat Standorte in Hannover, Garbsen und Bremen. Welcher Kurs an welchem Standort angeboten wird, sehen Sie anhand der aktuell veröffentlichten Kurstermine oder nach einer individuellen Anfrage." },
];

export default function BerufskraftfahrerPage() {
  const { data: settings } = useSiteSettings();
  return (
    <div className="min-h-screen">
      <Seo
        title="Berufskraftfahrer werden: Ausbildung, Umschulung & Weiterbildung | METROPOL"
        description="Berufskraftfahrer werden in Hannover, Garbsen oder Bremen: LKW- und Busführerschein, beschleunigte Grundqualifikation, BKF-Weiterbildung und Beratung zum Bildungsgutschein."
        path="/berufskraftfahrer"
        breadcrumbs={[{ name: "Startseite", path: "/" }, { name: "Berufskraftfahrer", path: "/berufskraftfahrer" }]}
        schemas={[{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.q, acceptedAnswer: { "@type": "Answer", text: faq.a } })),
        }]}
      />
      <Header />
      <main>
        <section className="pt-28 sm:pt-32 pb-16 bg-secondary">
          <div className="section-container">
            <Breadcrumbs items={[{ name: "Startseite", path: "/" }, { name: "Berufskraftfahrer", path: "/berufskraftfahrer" }]} />
            <div className="max-w-4xl mt-8">
              <p className="text-primary font-semibold text-sm uppercase tracking-[0.2em] mb-4">Ausbildung · Umschulung · Weiterbildung</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">Berufskraftfahrer werden in Hannover, Garbsen und Bremen</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">Ob LKW, Bus, Quereinstieg oder gesetzlich vorgeschriebene Weiterbildung: Hier finden Sie den passenden Qualifizierungsweg, aktuelle Kursinformationen und persönliche Beratung zu Fördermöglichkeiten.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild><a href="#kontakt">Kursberatung anfragen<ArrowRight className="ml-2 h-4 w-4" /></a></Button>
                <Button size="lg" variant="outline" asChild><a href={formatPhoneLink(settings?.central_phone || "")}><Phone className="mr-2 h-4 w-4" />Direkt anrufen</a></Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="wege">
          <div className="section-container">
            <h2 id="wege" className="text-3xl font-bold mb-4">Welcher Ausbildungsweg passt zu Ihnen?</h2>
            <p className="text-muted-foreground max-w-3xl mb-10">Wählen Sie zunächst das berufliche Ziel. Auf der jeweiligen Kursseite finden Sie vorhandene Angaben zu Voraussetzungen, Ablauf, Dauer und künftigen Terminen.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paths.map((item) => (
                <Link key={item.path} to={item.path} className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-lg transition-all">
                  <item.icon className="h-8 w-8 text-primary mb-5" />
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">{item.text}</p>
                  <span className="inline-flex items-center text-sm font-medium text-primary">Kursdetails<ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary" aria-labelledby="ablauf">
          <div className="section-container">
            <h2 id="ablauf" className="text-3xl font-bold mb-10 text-center">Ihr Weg in die Qualifizierung</h2>
            <ol className="grid md:grid-cols-4 gap-6 list-none">
              {["Ziel und vorhandene Dokumente klären", "Passenden Kurs und Standort wählen", "Fördermöglichkeiten prüfen lassen", "Ausbildung und erforderliche Nachweise abschließen"].map((step, index) => (
                <li key={step} className="p-6 rounded-2xl bg-card border border-border">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold mb-4">{index + 1}</span>
                  <h3 className="font-semibold leading-snug">{step}</h3>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-16 md:py-24" aria-labelledby="foerderung">
          <div className="section-container grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <FileCheck className="h-9 w-9 text-primary mb-5" />
              <h2 id="foerderung" className="text-3xl font-bold mb-4">Berufskraftfahrer-Ausbildung mit Bildungsgutschein</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">Eine Förderung ist möglich, wenn die Agentur für Arbeit die individuellen Voraussetzungen bestätigt und die konkrete Maßnahme zugelassen ist. Es besteht kein automatischer Anspruch und keine Garantie durch den Bildungsträger.</p>
              <p className="text-muted-foreground leading-relaxed mb-6">Wir helfen Ihnen, die Kursinformationen für Ihr Beratungsgespräch vorzubereiten und den passenden Ausbildungsweg zu strukturieren.</p>
              <Button asChild><Link to="/bildungsgutschein">Bildungsgutschein verstehen<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </div>
            <div className="p-7 rounded-2xl bg-secondary border border-border">
              <h3 className="text-xl font-semibold mb-5">Für die erste Beratung hilfreich</h3>
              <ul className="space-y-4">
                {["Vorhandener Führerschein", "Frühere Qualifikations- oder Weiterbildungsnachweise", "Gewünschte Tätigkeit und Fahrzeugklasse", "Möglicher Kurszeitraum und Standortwunsch"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-muted-foreground"><CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary" aria-labelledby="ratgeber">
          <div className="section-container">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div><p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">Wissen</p><h2 id="ratgeber" className="text-3xl font-bold">Antworten vor der Anmeldung</h2></div>
              <Button variant="outline" asChild><Link to="/ratgeber">Alle Ratgeber</Link></Button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {guideArticles.slice(0, 3).map((article) => (
                <Link key={article.slug} to={`/ratgeber/${article.slug}`} className="p-6 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">{article.category}</p>
                  <h3 className="text-xl font-semibold mb-3">{article.shortTitle}</h3>
                  <p className="text-sm text-muted-foreground">{article.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16" aria-labelledby="standorte">
          <div className="section-container text-center">
            <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
            <h2 id="standorte" className="text-3xl font-bold mb-4">Ausbildung in Ihrer Region</h2>
            <p className="text-muted-foreground mb-8">Das konkrete Kursangebot eines Standorts richtet sich nach den aktuell veröffentlichten Terminen.</p>
            <div className="flex flex-wrap justify-center gap-3">
              {["hannover", "garbsen", "bremen"].map((location) => <Button key={location} variant="outline" asChild><Link to={`/standort/${location}`} className="capitalize">{location}</Link></Button>)}
            </div>
          </div>
        </section>

        <section className="py-16 bg-secondary" aria-labelledby="faq">
          <div className="section-container max-w-3xl">
            <h2 id="faq" className="text-3xl font-bold mb-8">Häufige Fragen zur Berufskraftfahrer-Ausbildung</h2>
            <div className="space-y-4">{faqs.map((faq) => <details key={faq.q} className="rounded-xl bg-card border border-border p-5"><summary className="font-semibold cursor-pointer">{faq.q}</summary><p className="text-muted-foreground mt-4 leading-relaxed">{faq.a}</p></details>)}</div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
