import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Truck, Bus, GraduationCap, BookOpen, Award, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useCourses } from "@/hooks/useCourses";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TrafficSignPattern } from "@/components/ui/TrafficSignPattern";


const categories = [
  { id: "all", name: "Alle Kurse" },
  { id: "lkw", name: "LKW-Führerschein" },
  { id: "bus", name: "Bus-Führerschein" },
  { id: "fahrlehrer", name: "Fahrlehrer" },
  { id: "bkf", name: "Weiterbildung" },
  { id: "sonstige", name: "Qualifizierungen" },
];

// Map category to icon
const categoryIcons: Record<string, typeof Truck> = {
  lkw: Truck,
  bus: Bus,
  fahrlehrer: GraduationCap,
  bkf: BookOpen,
  sonstige: Truck,
  sprache: BookOpen,
};

// Featured courses (slugs)
const featuredSlugs = ["c-ce", "d-de"];

export function CoursesFromDB() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { data: courses, isLoading, error } = useCourses();

  const filteredCourses = courses?.filter(course => 
    activeCategory === "all" || course.category === activeCategory
  ) || [];

  if (isLoading) {
    return (
      <section id="kurse" className="py-24 md:py-32 bg-secondary">
        <div className="section-container">
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-3 text-muted-foreground">Kurse werden geladen...</span>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="kurse" className="py-24 md:py-32 bg-secondary">
        <div className="section-container">
          <div className="text-center py-20">
            <p className="text-destructive">Fehler beim Laden der Kurse</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="kurse" className="py-24 md:py-32 bg-secondary relative overflow-hidden">
      <TrafficSignPattern />
      <div className="section-container relative z-10">
        {/* Header */}
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-12">
          <p className="inline-flex items-center gap-3 text-primary font-semibold text-xs uppercase tracking-[0.2em] mb-5"><span className="h-px w-8 bg-primary" />Unser Angebot</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground mb-6">
            Professionelle Aus- und Weiterbildung
          </h2>
          <p className="text-lg text-muted-foreground">
            Wählen Sie aus unserem umfangreichen Kursangebot und starten Sie Ihre Karriere im Transportwesen.
          </p>
        </AnimatedSection>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-medium transition-all",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => {
            const Icon = categoryIcons[course.category] || Truck;
            const isFeatured = featuredSlugs.includes(course.slug);
            
            return (
              <AnimatedSection key={course.id} delay={index * 80}>
              <div
                className={cn(
                  "card-elevated rounded-3xl border border-border/60 p-7 flex flex-col relative overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300",
                  isFeatured && "ring-2 ring-primary"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {isFeatured && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4 self-start">
                    <Award className="h-3.5 w-3.5" />
                    Beliebt
                  </div>
                )}
                
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg text-foreground mb-1">
                      {course.title}
                    </h3>
                    {course.price_info && (
                      <p className="text-primary font-semibold text-sm">{course.price_info}</p>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-6 flex-1">
                  {course.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                  {course.duration_info && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration_info}</span>
                    </div>
                  )}
                </div>

                <Button 
                  variant="default" 
                  className="w-full group" 
                  asChild
                >
                  <Link to={`/fuehrerschein/${course.slug}`}>
                    Mehr erfahren
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Haben Sie Fragen zu unseren Kursen?</p>
          <Button variant="outline" size="lg" asChild>
            <a href="#kontakt">Jetzt Beratung anfragen</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
