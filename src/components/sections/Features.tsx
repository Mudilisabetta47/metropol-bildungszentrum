import { Shield, Award, TrendingUp, Clock, CreditCard, Users, CheckCircle, ArrowUpRight } from "lucide-react";
import fleetVehicles from "@/assets/fleet-vehicles.jpg";
import tqcertLogo from "@/assets/tqcert-logo.webp";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { TrafficSignPattern } from "@/components/ui/TrafficSignPattern";

const features = [
  {
    icon: Shield,
    title: "AZAV zertifiziert",
    description: "Zugelassener Bildungsträger mit unabhängig geprüften Qualitätsprozessen.",
  },
  {
    icon: Award,
    title: "Erfahrene Ausbilder",
    description: "Praxisorientierte Begleitung durch unsere Ausbildungsteams.",
  },
  {
    icon: TrendingUp,
    title: "Praxisnah lernen",
    description: "Theoretische Inhalte und praktische Ausbildung werden aufeinander abgestimmt.",
  },
  {
    icon: Clock,
    title: "Flexible Termine",
    description: "Wir bieten Kurse zu verschiedenen Zeiten an, um Ihren Bedürfnissen gerecht zu werden.",
  },
  {
    icon: CreditCard,
    title: "Förderberatung",
    description: "Wir bereiten die Kursinformationen für Ihr Gespräch mit der Agentur für Arbeit vor.",
  },
  {
    icon: Users,
    title: "Kleine Gruppen",
    description: "Maximale Aufmerksamkeit durch kleine Gruppengrößen und individuelle Betreuung.",
  },
];

const certifications = [
  "AZAV-zertifizierter Bildungsträger",
  "Anerkannt durch die Agentur für Arbeit",
  "TQCert-zertifizierte Qualitätsprozesse",
  "Praxisorientierte Aus- und Weiterbildung",
];

function GoogleReviewBadge() {
  return (
    <a
      href="https://www.google.com/maps/place/METROPOL+Bildungszentrum+GmbH"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-3 px-6 py-4 bg-card rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 text-sm font-medium"
    >
      METROPOL bei Google Maps ansehen
      <ArrowUpRight className="h-4 w-4 text-primary" />
    </a>
  );
}

export function Features() {
  return (
    <section id="ueber-uns" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <TrafficSignPattern className="opacity-50" />
      <div className="section-container relative z-10">
        {/* Trust badges section */}
        <AnimatedSection>
          <div className="bg-muted/50 rounded-2xl p-8 mb-16 border border-border">
            <div className="flex flex-col xl:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <img src={tqcertLogo} alt="TQ Cert Zertifizierung" className="h-24 w-auto" />
              </div>
              <div className="flex-1 text-center lg:text-left">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">Zertifizierter Bildungsträger</h3>
                <p className="text-muted-foreground mb-4">
                  Wir sind ein nach AZAV zugelassener Träger für die Förderung der beruflichen Weiterbildung. 
                  Unsere Qualität wird regelmäßig durch unabhängige Prüfstellen kontrolliert.
                </p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                  {certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 w-full xl:w-auto">
                <GoogleReviewBadge />
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <AnimatedSection direction="left">
            <div className="relative">
              <img 
                src={fleetVehicles}
                alt="Metropol Fahrzeugflotte - LKW, Bus und Fahrschulwagen"
                className="rounded-3xl shadow-2xl w-full hover:shadow-2xl transition-shadow duration-500"
                width={1920}
                height={1080}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground rounded-xl p-6 shadow-xl hidden sm:block">
                <p className="font-display text-3xl font-bold">3</p>
                <p className="text-sm text-primary-foreground/80">Standorte</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Content */}
          <AnimatedSection direction="right" delay={200}>
            <p className="inline-flex items-center gap-3 text-primary font-semibold text-xs uppercase tracking-[0.2em] mb-5"><span className="h-px w-8 bg-primary" />Warum Metropol</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-6">Ihre Vorteile bei uns</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Wir setzen auf Qualität, Erfahrung und persönliche Betreuung für Ihren Erfolg.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <AnimatedSection key={feature.title} delay={300 + i * 100}>
                  <div className="flex items-start gap-4 group">
                    <div className="p-2 rounded-lg bg-primary/10 shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                      <feature.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
