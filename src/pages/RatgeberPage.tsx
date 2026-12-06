import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { guideArticles } from "@/data/ratgeber";
import { Button } from "@/components/ui/button";

export default function RatgeberPage() {
  return (
    <div className="min-h-screen">
      <Seo
        title="Ratgeber für Berufskraftfahrer & Bildungsgutschein | METROPOL"
        description="Fachlich geprüfte Ratgeber zu Berufskraftfahrer-Ausbildung, beschleunigter Grundqualifikation, BKF-Modulen, Fahrerqualifizierungsnachweis und Bildungsgutschein."
        path="/ratgeber"
        breadcrumbs={[{ name: "Startseite", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }]}
      />
      <Header />
      <main>
        <section className="pt-28 sm:pt-32 pb-16 bg-secondary">
          <div className="section-container">
            <Breadcrumbs items={[{ name: "Startseite", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }]} />
            <div className="max-w-3xl mt-8">
              <BookOpen className="h-9 w-9 text-primary mb-5" />
              <h1 className="text-4xl sm:text-5xl font-bold mb-6">Ratgeber für Fahrerlaubnis, BKF und Förderung</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">Verständliche Antworten auf wichtige Fragen vor der Ausbildung. Fachliche Aussagen werden mit offiziellen Quellen verlinkt und mit Aktualisierungsdatum veröffentlicht.</p>
            </div>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="section-container grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {guideArticles.map((article) => (
              <article key={article.slug} className="flex flex-col rounded-2xl border border-border bg-card p-7 hover:border-primary/40 hover:shadow-lg transition-all">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-4">{article.category}</p>
                <h2 className="text-2xl font-semibold leading-tight mb-4">{article.shortTitle}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">{article.description}</p>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6"><CalendarDays className="h-4 w-4" />Aktualisiert am {new Date(`${article.updatedAt}T12:00:00`).toLocaleDateString("de-DE")}</div>
                <Button variant="outline" asChild className="w-full"><Link to={`/ratgeber/${article.slug}`}>Artikel lesen<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              </article>
            ))}
          </div>
        </section>
        <section className="py-12 bg-secondary">
          <div className="section-container flex flex-col md:flex-row items-center justify-between gap-6">
            <div><h2 className="text-2xl font-bold mb-2">Sie möchten Ihren persönlichen Fall klären?</h2><p className="text-muted-foreground">Wir helfen bei der Auswahl des passenden Kurses und den nächsten Schritten.</p></div>
            <Button size="lg" asChild><Link to="/kontakt">Beratung anfragen</Link></Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
