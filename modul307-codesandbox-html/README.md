
# Modul 307 – CodeSandbox Starter

Dieser Starter ist **CodeSandbox-freundlich** (keine nativen Module), erfüllt die Lernziele von Modul 307 und zeigt:
- Formularerfassung
- Client- und serverseitige Validierung
- DOM-Interaktion (einfaches clientseitiges Feedback)
- Test-Spezifikation / Protokoll (Vorlage in README unten)

## 🚀 Schnellstart lokal
1. Node.js LTS installieren
2. Projekt entpacken und in den Ordner wechseln
3. Abhängigkeiten installieren
   ```bash
   npm install
   ```
4. Daten initialisieren (optional)
   ```bash
   npm run data:reset
   ```
5. Starten
   ```bash
   npm start
   ```
6. Browser: http://localhost:3000

## 🧪 In CodeSandbox verwenden
1. Gehe auf https://codesandbox.io
2. **Create Sandbox** → **Import from ZIP** → diese ZIP hochladen
   - Alternativ: neuen **Node**-Sandbox erstellen und die Dateien per Drag & Drop reinziehen
3. Warte, bis die Dependencies installiert sind
4. Der Server startet mit `npm start` automatisch (Port kommt von CodeSandbox)
5. Öffne die Vorschau-URL (Reiter "Server" oder "Preview")

## 📂 Struktur
```
modul307-codesandbox-starter/
├─ app.js                 # Express-Server + View-Engine
├─ store.js               # JSON-basierter Datenspeicher (kein SQLite nötig)
├─ .env                   # PORT=3000 (lokal)
├─ routes/
│  ├─ index.js
│  └─ form.js
├─ views/
│  ├─ layouts/main.hbs
│  ├─ index.hbs
│  ├─ form.hbs
│  └─ result.hbs
├─ public/
│  ├─ main.css
│  └─ main.js
├─ data/                  # JSON-Daten (wird automatisch angelegt)
├─ scripts/
│  └─ reset-data.js
└─ package.json
```

## 🧠 Zuordnung zu Modul 307 (Auszug)
- HZ 1: Projektauftrag verstehen → Startseite, Struktur
- HZ 2: Layout/Ergonomie → Labels, Reihenfolge, Infos gruppieren
- HZ 3: Formularelemente & Validierung → Client + Server
- HZ 4: Programmierung (client/server), saubere Struktur
- HZ 5: Testspezifikation + Protokoll

## 📝 Testspezifikation (Beispiel-Vorlage)
| Testfall | Schritte | Erwartet | Ist | Pass/Fail | Bemerkung |
|---|---|---|---|---|---|
| Pflichtfelder | Felder leer lassen, senden | Fehlermeldungen |  |  |  |
| E-Mail Format | `abc` eingeben | Fehlermeldung |  |  |  |
| Nachricht Länge | < 10 Zeichen | Fehlermeldung |  |  |  |
| Erfolgsfall | valide Daten | Danke-Seite, Zählung +1 |  |  |  |

Viel Erfolg! :)
