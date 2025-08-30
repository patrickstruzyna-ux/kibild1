# Projektanforderungen

- Plattform: Web (Vite + React + TypeScript) und Android (Capacitor 6)
- Node.js erforderlich; lokale Entwicklung via `npm run dev`
- Bildgenerierung über Pollinations API (GET-Bild-URL), Parameter: prompt, width, height, nologo
- Spracherkennung: @capacitor-community/speech-recognition (nativ/Web-Fallback: kein Support-Hinweis)
- Dateisystem/Sharing: @capacitor/filesystem und @capacitor/share (nur nativ für Bild-Datei-Teilen, Web teilt URL)
- Lokale Persistenz: localStorage (Bilderliste, Theme)
- UI/UX: Dark/Light Theme, responsive, Vollbildansicht, Galerie mit Swipe, Stil-/Auflösungs-Auswahl
- Android: Keystore/Signierung, ProGuard, Resource Shrinking, Berechtigungen (Mikrofon, Speicher), Lokalisierung (de/en), Gradle 8.2.x

# Beschreibung/Funktionalität

- Prompt-Eingabe per Text oder Sprache; Sprache transkribiert in Prompt
- Generieren-Flow: Für gewählte Stile wird je ein Bild via Pollinations-URL geladen; Fortschritt (Index/Total) und Spinner angezeigt
- Auflösungsauswahl: Presets (RESOLUTIONS) bestimmen width/height
- Stilauswahl: Mehrere STYLES; jeder Stil erweitert den Prompt mittels suffix
- Bildspeicherung: Bei erfolgreichem Laden wird Bildobjekt {id, prompt, url, timestamp} erstellt und in State + localStorage persistiert
- Hauptbildanzeige: Jüngstes Bild oben; Auswahl „Als Hauptbild“ verschiebt Bild an Position 0
- Galerie: Overlay-Seite mit Swipe-Navigation, Teilen-Menü (Bild teilen nativ oder URL teilen), Vollbild-Modal
- Vollbild: Separates Modal mit aktueller Auswahl
- Teilen: Nativ speichert Bild temporär in Directory.Cache und teilt Datei; Web teilt nur URL
- Theme: Persistentes Dark/Light; Klassen dynamisch pro Theme

# Status/Todos

Erledigt
- Kern-UI (Header, Eingabe, MicrophoneButton, Spinner, Style/ResolutionSelector, Galerie, Vollbild)
- State-/Persistenz-Logik (Bilder/Theme in localStorage)
- Fortschrittsanzeige beim Generieren mehrerer Stile
- Teilen-Funktion (nativ Datei, Web URL)
- Android-Projekt eingerichtet (Gradle, Manifest, Assets, Ressourcen, Signier-Setup-Dokumentation)
- Store-Unterlagen/Checklisten (privacy-policy.md, store-listing.md, PLAY_STORE_READY.md, resources/icon-generator.html)

Offen/Unklar
- Fehlermanagement/Retry-Strategie für fehlgeschlagene Bild-Loads
- Netzwerkausfälle/Timeouts bei Pollinations (aktuell Image-onerror)
- UI: Leere/volle Zustände, Barrierefreiheit, Tastatursteuerung
- Tests (Unit/E2E) fehlen
- Linting/Typecheck-Skripte nicht definiert (nur build/dev)
- CI/CD Pipeline fehlt
- Offline-Strategie/Caching der Bilddaten (Service Worker?)
- Speicherverwaltung (Aufräumen alter Bilder, Größenlimits)
- Internationalisierung (Strings hartkodiert, nur de vorhanden)

# Was noch zu tun ist

Technik
- Fehler-/Retry-Logik für Bildgenerierung; Exponential Backoff, Abbruch bei zu vielen Fehlern
- Timeouts/AbortController beim Fetch der Bild-URL (für nativ und Web); Loader bis onload/onerror
- Tests einführen: Vitest/RTL oder Jest + React Testing Library; Basis-Tests für App-Flow und Galerie-Navigation
- Lint/Typecheck-Skripte: "lint" (ESLint), "typecheck" (tsc --noEmit), Prettier-Konfiguration
- CI (GitHub Actions): Build, typecheck, lint, ggf. Android-Gradle-Cache; Release-Job für AAB (manuell getriggert)
- I18n: en/de Umschaltbarkeit; Extraktion der Texte
- PWA: Service Worker, Add to Home Screen, Bild-Caching-Strategie
- Speicherlimits: Max Anzahl Bilder, FIFO-Purge, Speichergrößen-Anzeige
- Sicherheit/Privacy: Keine API-Keys clientseitig, klare Hinweise zur Datenverarbeitung

Android/Release
- Keystore final erstellen/verwahren; key.properties korrekt pflegen (ohne im Repo zu committen)
- Release-Build automatisieren: scripts/build-release.sh testen; Gradle wrapper unter Windows/Linux prüfen
- Store-Grafiken finalisieren (Icons, Screenshots, Feature Graphic); QA-Check der Checkliste
- Gerätespezifische Tests (Leistung, verschiedene Auflösungen/Android-Versionen)

UX/Features
- Prompt-Vorlagen und Verlauf; Favoriten
- Stil-Kombinationen mit Gewichtung, Live-Vorschau der Stil-Suffixe
- Teilen: Kopieren-Link, QR, Direkt-Sharing in Social Apps (Intent Chooser-Optimierung)
- Vollbild: Zoom/Pan, EXIF/Metadaten (falls lokal gespeichert)
- Galerie: Suche/Filter, Stapelaktionen (löschen/teilen)

# Fortschritt in Prozent

- Implementierung Kernfunktionen: 85%
- Qualität (Tests, Lint, Typecheck): 20%
- Android Release-Vorbereitung: 70%
- Store-Assets/Texte: 60%
- CI/CD & PWA/I18n: 10%

Gesamteinschätzung: 65%