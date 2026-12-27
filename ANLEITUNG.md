# Ready for AI online stellen

## 1. API-Key
1. Auf platform.claude.com den alten Key löschen (er war auf einem Screenshot sichtbar) und einen neuen erstellen.
2. Dort auch ein monatliches Ausgabenlimit setzen.
3. Den Key nie in eine Datei oder einen Chat kopieren.

## 2. GitHub
Neues privates Repository anlegen und den gesamten Inhalt dieses Ordners hochladen, mit allen Unterordnern.

## 3. Hosting: eine Variante wählen
**Netlify:** Add new project, GitHub-Repository auswählen. Es ist kein Build-Befehl nötig.
**Vercel:** Add New, Project, Repository importieren. Framework: "Other", kein Build-Befehl.

Bei beiden: Umgebungsvariable `ANTHROPIC_API_KEY` mit dem neuen Key anlegen und danach neu deployen.

## 4. Testen
Einen Durchlauf machen. Erscheint "Die Auswertung hat nicht geklappt", stimmt etwas mit dem Key oder dem Guthaben nicht. Die Ursache steht im Funktions-Log des Hosters.

## 5. Vor dem QR-Code
- `rechtliches.html`: rosa Felder ausfüllen und prüfen lassen.
- QR-Code erst mit der endgültigen Adresse drucken.

## Anpassen
- Fragen, Bewertungsstufen, Gewichte: `fragen.js` (Summe der Gewichte muss 100 bleiben)
- Farben: `index.html`, Block `:root`; für das PDF in der Funktion `bauePdf`
- Ton und Inhalt der KI-Auswertung: `api/auswerten.js`, Text `SYSTEM`
