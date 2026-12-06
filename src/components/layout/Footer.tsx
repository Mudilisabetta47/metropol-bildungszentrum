import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, Clock, Facebook, Instagram } from "lucide-react";
import logoMetropol from "@/assets/logo-metropol.png";
import { useLocations } from "@/hooks/useLocations";
import { useSiteSettings, formatPhoneLink } from "@/hooks/useSiteSettings";
const courses = [
  { name: "Berufskraftfahrer werden", href: "/berufskraftfahrer" },
  { name: "Ratgeber & Wissen", href: "/ratgeber" },
  { name: "Berufskraftfahrer C/CE", href: "/fuehrerschein/c-ce" },
  { name: "Führerschein C1/C1E", href: "/fuehrerschein/c1-c1e" },
  { name: "Busführerschein D/DE", href: "/fuehrerschein/d-de" },
  { name: "Fahrlehrer*innen-Ausbildung", href: "/fahrlehrer-ausbildung" },
  { name: "Bildungsgutschein einlösen", href: "/bildungsgutschein" },
  { name: "BKF-Weiterbildung Module 1-5", href: "/fuehrerschein/bkf-weiterbildung-module-1-5-nach-bkrfqg" },
  { name: "Auslieferungsfahrer", href: "/fuehrerschein/auslieferungsfahrer" },
  { name: "Citylogistiker", href: "/fuehrerschein/citylogistiker" },
];

const legal = [
  { name: "Impressum", href: "/impressum" },
  { name: "Datenschutz", href: "/datenschutz" },
];

export const Footer = forwardRef<HTMLElement>(function Footer(_props, ref) {
  const { data: locations = [] } = useLocations();
  const { data: settings } = useSiteSettings();
  return (
    <footer ref={ref} className="bg-primary text-primary-foreground">
      {/* Main footer content */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="mb-6">
              <img 
                src={logoMetropol} 
                alt="Metropol Bildungszentrum GmbH" 
                className="h-16 w-auto brightness-0 opacity-70 sepia hue-rotate-[90deg] saturate-150"
                width={256}
                height={64}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-4">
              Ihr Partner für professionelle Berufskraftfahrer-Ausbildung und Weiterbildung in Niedersachsen und Bremen.
            </p>
            
            <a
              href="https://www.google.com/maps/place/METROPOL+Bildungszentrum+GmbH"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors mb-6 text-sm"
            >
              METROPOL bei Google Maps öffnen
            </a>
            
            <div className="flex gap-4">
              <a href="https://www.facebook.com/metropolbildungszentrum" target="_blank" rel="noopener noreferrer" aria-label="METROPOL auf Facebook" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://www.instagram.com/metropolbildungszentrum" target="_blank" rel="noopener noreferrer" aria-label="METROPOL auf Instagram" className="p-2 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Courses */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Unsere Kurse</h3>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li key={course.name}>
                  <Link to={course.href} className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                    {course.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations - Now from Database */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Standorte</h3>
            <ul className="space-y-4">
              {locations.map((location) => (
                <li key={location.id} className="text-sm">
                  <Link to={`/standort/${location.slug}`} className="hover:text-primary-foreground/100 transition-colors">
                    <p className="font-medium mb-1">{location.name}</p>
                    <p className="text-primary-foreground/70">{location.address}, {location.zip_city}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-lg mb-6">Kontakt</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <Phone className="h-5 w-5 text-primary-foreground/80 mt-0.5" />
                <div>
                  <p className="font-medium">Telefon</p>
                  <a href={formatPhoneLink(settings?.central_phone || "")} className="text-primary-foreground/80 hover:text-primary-foreground">
                    {settings?.central_phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Mail className="h-5 w-5 text-primary-foreground/80 mt-0.5" />
                <div>
                  <p className="font-medium">E-Mail</p>
                  <a href={`mailto:${settings?.central_email}`} className="text-primary-foreground/80 hover:text-primary-foreground">
                    {settings?.central_email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <Clock className="h-5 w-5 text-primary-foreground/80 mt-0.5" />
                <div>
                  <p className="font-medium">Öffnungszeiten</p>
                  <p className="text-primary-foreground/80">Mo-Fr: 08:00 - 12:00</p>
                  <p className="text-primary-foreground/80">12:30 - 16:30 Uhr</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="section-container py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} {settings?.company_name}. Alle Rechte vorbehalten.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {legal.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <span className="text-primary-foreground/30">|</span>
            <Link
              to="/portal/login"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              Teilnehmer-Login
            </Link>
            <Link
              to="/auth"
              className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              Agentur Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
});
