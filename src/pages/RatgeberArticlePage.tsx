import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, ExternalLink, UserRoundCheck } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/seo/Seo";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { getGuideArticle } from "@/data/ratgeber";
import { PRIVATE_ROBOTS, SITE_URL } from "@/config/seo";

export default function RatgeberArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = getGuideArticle(slug);

  if (!article) {
    return (
      <div className="min-h-screen">
        <Seo title="Ratgeber nicht gefunden | METROPOL" description="Der angeforderte Ratgeber ist nicht verfügbar." robots={PRIVATE_ROBOTS} />
        <Header />
        <main className="section-container py-40 text-center"><h1 className="text-3xl font-bold mb-4">Ratgeber nicht gefunden</h1><Button asChild><Link to="/ratgeber">Zur Übersicht</Link></Button></main>
        <Footer />
      </div>
    );
  }

  const path = `/ratgeber/${article.slug}`;
  const url = `${SITE_URL}${path}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    headline: article.title,
    description: article.description,
    datePublished: article.updatedAt,
    dateModified: article.updatedAt,
    inLanguage: "de-DE",
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    citation: article.sources.map((source) => source.url),
  };

  return (
    <div className="min-h-screen">
      <Seo
        title={`${article.title} | METROPOL`}
        description={article.description}
        path={path}
        type="article"
        breadcrumbs={[{ name: "Startseite", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }, { name: article.shortTitle, path }]}
        schemas={[articleSchema]}
      />
      <Header />
      <main>
        <article>
          <header className="pt-28 sm:pt-32 pb-12 bg-secondary">
            <div className="section-container max-w-4xl">
              <Breadcrumbs items={[{ name: "Startseite", path: "/" }, { name: "Ratgeber", path: "/ratgeber" }, { name: article.shortTitle, path }]} />
              <p className="text-primary font-semibold text-sm uppercase tracking-[0.18em] mt-8 mb-4">{article.category}</p>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">{article.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">{article.description}</p>
              <div className="flex flex-wrap gap-5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" />Aktualisiert am {new Date(`${article.updatedAt}T12:00:00`).toLocaleDateString("de-DE")}</span>
                <span className="inline-flex items-center gap-2"><UserRoundCheck className="h-4 w-4" />Redaktion METROPOL Bildungszentrum</span>
              </div>
            </div>
          </header>

          <div className="section-container max-w-4xl py-12 md:py-16">
            <aside className="rounded-2xl border-l-4 border-primary bg-secondary p-6 mb-12" aria-label="Kurzantwort">
              <h2 className="text-xl font-semibold mb-3">Kurz beantwortet</h2>
              <p className="text-muted-foreground leading-relaxed">{article.directAnswer}</p>
            </aside>

            {article.sections.map((section, sectionIndex) => (
              <section key={section.heading} className="mb-12" aria-labelledby={`section-${sectionIndex}`}>
                <h2 id={`section-${sectionIndex}`} className="text-2xl sm:text-3xl font-bold mb-5">{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph} className="text-muted-foreground leading-8 mb-4">{paragraph}</p>)}
                {section.bullets && <ul className="space-y-3 my-5">{section.bullets.map((bullet) => <li key={bullet} className="flex items-start gap-3 text-muted-foreground leading-7"><span className="h-2 w-2 rounded-full bg-primary shrink-0 mt-3" />{bullet}</li>)}</ul>}
              </section>
            ))}

            <section className="rounded-2xl border border-border bg-card p-6 mb-12" aria-labelledby="quellen">
              <h2 id="quellen" className="text-2xl font-bold mb-4">Offizielle Quellen</h2>
              <p className="text-sm text-muted-foreground mb-5">Die fachlichen und rechtlichen Grundlagen dieses Artikels können Sie hier direkt nachlesen.</p>
              <ul className="space-y-3">{article.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-2 text-primary hover:underline"><ExternalLink className="h-4 w-4 shrink-0 mt-1" />{source.title}</a></li>)}</ul>
            </section>

            {article.relatedCourse && <aside className="rounded-2xl bg-primary text-primary-foreground p-7 mb-12"><h2 className="text-2xl font-bold mb-3">Passende Informationen bei METROPOL</h2><p className="text-primary-foreground/80 mb-6">Sehen Sie sich die zugehörige Leistungs- oder Förderseite an und fragen Sie Ihren persönlichen Fall unverbindlich an.</p><Button variant="secondary" asChild><Link to={article.relatedCourse.path}>{article.relatedCourse.name}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button></aside>}
            <Button variant="ghost" asChild><Link to="/ratgeber"><ArrowLeft className="mr-2 h-4 w-4" />Zurück zum Ratgeber</Link></Button>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
