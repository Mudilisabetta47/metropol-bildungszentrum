# Enterprise SEO 2027 für METROPOL

## Ziel
Die bestehende Website wird technisch sauber indexierbar, inhaltlich aussagekräftiger und messbar schneller. Corporate Design, bestehende URLs, Formulare, Verwaltung und Geschäftslogik bleiben erhalten. Sprachkurse werden ausdrücklich nicht erstellt oder vorbereitet.

## Ausgangslage
- Der aktuelle Basis-SEO-Check besteht alle Prüfungen.
- Google Search Console, 28 abgeschlossene Tage: 4.854 Impressionen, 68 Klicks, 1,40 % CTR, durchschnittliche Position 17,82.
- Google meldet auf der Startseite fehlerhafte Review-Snippets mit mehrfachen Gesamtbewertungen.
- Fahrlehrer-, Kurs- und Datenschutzseiten sind indexiert, nennen Google aber die Startseite als Canonical statt ihrer eigenen URL.
- Gemessene mobile Lighthouse-Werte der Live-Startseite: Performance 75, SEO 100, LCP 2,8 s, Total Blocking Time 580 ms, CLS 0.

## Umsetzung

### 1. Zentrale technische SEO-Grundlage
- Wiederverwendbare SEO-Komponente und zentrale Konfiguration für Titel, Beschreibung, Canonical, Indexierung, Open Graph, Twitter Card und JSON-LD einführen.
- Selbstreferenzierende Canonicals für jede öffentliche Seite; private Admin-, Login- und Teilnehmerbereiche auf `noindex, nofollow` setzen.
- Automatische, semantische Breadcrumbs und konsistente Entitäten für Organisation, Standorte, WebSite, WebPage und Kurse.
- Fehlerhafte beziehungsweise nicht belegte Bewertungsdaten entfernen; keine künstlichen Ratings hinzufügen.

### 2. Bestehende Seiten und Suchintentionen verbessern
- Kurs-, Standort-, Bildungsgutschein- und Fahrlehrerseiten mit individuellen Metadaten, eindeutiger H1/H2/H3-Struktur und hilfreichen internen Links ausstatten.
- Bestehende Leistungsseiten um bestätigte Voraussetzungen, Ablauf, Förderung, Abschluss, Standorte, Termine und Beratungsmöglichkeiten ergänzen, soweit die Informationen bereits im Projekt vorliegen.
- Eine zentrale Berufskraftfahrer-Seite und einen kompakten Ratgeber mit wenigen fachlich geprüften Artikeln aufbauen; offizielle Quellen und Aktualisierungsdatum ausweisen.
- Keine Massen-Ortsseiten, keine erfundenen Filialen, Preise, Erfolgsquoten, Zertifizierungen oder Bewertungen.

### 3. Crawling, Sitemap und Weiterleitungen
- Sitemap mit allen öffentlichen statischen und dynamischen Kurs-/Standort-URLs synchronisieren; private und fehlerhafte Routen ausschließen.
- Bestehende Redirects erhalten und fehlerhafte beziehungsweise doppelte URL-Varianten bereinigen, ohne indexierte Adressen unnötig zu migrieren.
- robots.txt, Canonical-Host und interne Links auf die bestehende Projektdomain vereinheitlichen.
- Echte Fehlerseite mit `noindex`; keine versteckten Keyword-Listen oder SEO-Texte.

### 4. Performance und Conversion
- Hero-Bild priorisieren, Bilder responsiv und verzögert laden, feste Abmessungen gegen Layoutverschiebungen setzen und nicht benötigtes JavaScript reduzieren.
- Bestehende Beratung, Kursanfrage, Telefon- und WhatsApp-Kontakte klar verlinken, ohne Formulare oder Abläufe zu verändern.
- Einwilligungsbasierte Ereignisse für Anfragen und Kontakt-Klicks vorbereiten; keine Formularinhalte oder personenbezogenen Daten an Analytics übertragen.

### 5. Verwaltung, Messung und Abnahme
- Das vorhandene SEO-Monitoring um fehlende/ doppelte Metadaten und konkrete technische Prüfergebnisse ergänzen; ein vollständiges Redaktionssystem nur mit sicheren Rechten und bestehender Cloud-Verfügbarkeit.
- Vorhandenen Google-Search-Console-Zugang für echte Sichtbarkeitsdaten nutzen; keine erfundenen Messwerte.
- Zentrale Seiten auf Desktop und Mobil prüfen, interne Links und Weiterleitungen testen, TypeScript/Tests ausführen und Lighthouse erneut messen.
- Abschlussbericht mit geänderten Bereichen, neuen URLs, Messwerten und verbleibenden externen Aufgaben erstellen.

## Technische Leitplanken
- Öffentliches Design und bestehende Benutzerführung bleiben unverändert.
- Keine Sprachkursinhalte und keine Vorbereitung dieses Angebots.
- Keine Änderung produktiver Finanz-, Teilnehmer- oder Berechtigungslogik für die erste SEO-Phase.
- Keine Veröffentlichung unbestätigter Unternehmensangaben; externe Brancheneinträge erfordern separate Zugänge.
- Clientseitige Metadaten bleiben nur ein Teil der Lösung: die vorhandene Lovable-Auslieferung für Suchmaschinen wird zusammen mit sauberem statischem HTML und den Live-Prüfungen berücksichtigt; verbleibende Grenzen werden offen dokumentiert.
