/* Ready for AI: Fragen, Bewertungsmaßstab, Gewichte und Score.
   Diese Datei wird im Browser UND auf dem Server benutzt. Änderungen hier gelten überall.

   gewicht: Punkte, die eine Frage maximal zum Score beiträgt (Summe aller Gewichte = 100).
   hilfe:   Hinweis unter der Frage, ersetzt die Nachfragen im persönlichen Interview.
   stufen:  Maßstab für die KI. Sie ordnet jede Textantwort einer Stufe von 0 bis 4 zu.
            fakt: true heißt: Kennt die Person die Antwort nicht, wird die Frage als "offen" vermerkt
            und zählt nicht mit. Bei den übrigen Fragen ist "weiß nicht" selbst die Antwort (Stufe 0).
            Stufe 0 = 0 %, 1 = 25 %, 2 = 50 %, 3 = 75 %, 4 = 100 % der Punkte. */
(function (g) {
  const FRAGEN = [
    {
      id: "profil", gewicht: 0, thema: "Vorstellung des Unternehmens",
      frage: "Könnten Sie uns Ihr Unternehmen kurz vorstellen und erläutern, welche Aufgaben und Tätigkeiten im Mittelpunkt Ihrer Arbeit stehen? Wie viele Mitarbeitende beschäftigt Ihr Unternehmen derzeit und wie lange besteht es bereits?",
      hilfe: "Hilfreich: Branche, wichtigste Aufgaben, Zahl der Mitarbeitenden, Gründungsjahr"
    },
    {
      id: "digital", fakt: true, gewicht: 12, kurz: "Digitalisierung", thema: "Digitalisierung im Arbeitsalltag",
      frage: "Welche Rolle spielt die Digitalisierung aktuell in Ihrem Unternehmen, und welche digitalen Werkzeuge oder Programme nutzen Sie bereits im Arbeitsalltag?",
      hilfe: "Hilfreich: Programme nennen und was noch auf Papier läuft",
      stufen: [
        "Arbeit läuft überwiegend auf Papier und per Telefon",
        "E-Mail und Office sind im Einsatz, die meisten Abläufe laufen von Hand",
        "Einige wichtige Abläufe laufen über passende Programme, mehrere noch nicht",
        "Die meisten Abläufe laufen digital mit eigenen Fachprogrammen, nur einzelne Lücken",
        "Durchgehend digital, und die Programme sind miteinander verbunden"
      ]
    },
    {
      id: "ki", fakt: true, gewicht: 8, kurz: "KI-Einsatz", thema: "Bisheriger Einsatz von KI",
      frage: "Setzen Sie in Ihrem Unternehmen KI-Tools ein? Wenn ja, welche Tools verwenden Sie seit wann und für welche Aufgaben? Falls Sie bisher keine KI einsetzen, welche Gründe sprechen dagegen?",
      hilfe: "Hilfreich: Tools, Aufgaben, seit wann, offiziell oder auf eigene Faust",
      stufen: [
        "Keine Nutzung und kein Interesse",
        "Keine Nutzung, aber Einstieg wird überlegt oder geplant",
        "Einzelne nutzen KI auf eigene Faust, ohne Vorgabe des Unternehmens",
        "KI ist für mindestens eine Aufgabe offiziell eingeführt",
        "KI ist in mehreren Abläufen fest und geregelt im Einsatz"
      ]
    },
    {
      id: "daten", fakt: true, gewicht: 16, kurz: "Daten", thema: "Daten und Datenspeicherung",
      frage: "Welche Daten erfasst Ihr Unternehmen regelmäßig, beispielsweise zu Kunden, Verkäufen oder internen Abläufen, und wie werden diese gespeichert und organisiert (z. B. digital, in Excel oder auf Papier)?",
      hilfe: "Hilfreich: welche Daten, in welchem Programm, wie gepflegt",
      stufen: [
        "Daten kaum erfasst oder überwiegend auf Papier",
        "Digital, aber verstreut in Ordnern und Postfächern",
        "Geordnet in Tabellen oder nur teilweise in Fachsystemen",
        "Die wichtigsten Daten liegen in Fachsystemen wie CRM, Buchungssystem oder Warenwirtschaft",
        "Zentral oder systemübergreifend verbunden, einheitlich gepflegt und ausgewertet"
      ]
    },
    {
      id: "dsgvo", fakt: true, gewicht: 14, kurz: "Datenschutz", thema: "Zugriff und Datenschutz",
      frage: "Welche Mitarbeitenden dürfen auf diese Daten zugreifen, und wie stellen Sie sicher, dass Datenschutz und die Vorgaben der DSGVO eingehalten werden?",
      hilfe: "Hilfreich: Zugriffsrechte, zuständige Person (nur die Funktion), Schulungen, Unterlagen",
      stufen: [
        "Alle haben Zugriff und nichts ist geregelt",
        "Problem ist bewusst, aber es gibt kaum konkrete Regeln",
        "Zugriffsrechte sind geregelt, das Datenschutzkonzept fehlt oder ist noch in Arbeit",
        "Zugriffsrechte und Datenschutzkonzept sind vorhanden und im Einsatz",
        "Zusätzlich Zuständigkeit, Unterlagen und Schulungen, auch mit Blick auf KI-Tools"
      ]
    },
    {
      id: "prozesse", gewicht: 10, kurz: "Prozesse", thema: "Zeitaufwendige Arbeitsprozesse",
      frage: "Welche Aufgaben oder Arbeitsabläufe kosten in Ihrem Unternehmen besonders viel Zeit und könnten Ihrer Meinung nach durch den Einsatz von KI vereinfacht oder automatisiert werden?",
      hilfe: "Hilfreich: ein konkreter Ablauf, seine Schritte und die Stunden pro Woche",
      stufen: [
        "Kein Ablauf genannt",
        "Nur allgemeine Aussage, z. B. Büroarbeit",
        "Ablauf benannt, aber nicht beschrieben",
        "Mindestens ein Ablauf mit seinen Schritten beschrieben und für KI vorgesehen",
        "Zusätzlich ist der Zeitaufwand beziffert"
      ]
    },
    {
      id: "wissen", fakt: true, gewicht: 10, kurz: "KI-Wissen", thema: "Kenntnisse der Mitarbeitenden",
      frage: "Wie gut kennen sich Ihre Mitarbeitenden mit künstlicher Intelligenz aus?",
      hilfe: "Hilfreich: Wissensstand, Unterschiede im Team, bisherige Schulungen",
      stufen: [
        "Kaum Kenntnisse",
        "Einzelne kennen sich aus",
        "Grundwissen ist im Team verbreitet, aber ohne Schulung",
        "Teile des Teams sind geschult",
        "Das ganze Team ist geschult und kennt Grenzen und Risiken"
      ]
    },
    {
      id: "erfahrung", fakt: true, gewicht: 5, kurz: "Erfahrung", thema: "Erfahrungen der Mitarbeitenden",
      frage: "Welche Erfahrungen haben Sie bereits mit KI-Tools gesammelt?",
      hilfe: "Hilfreich: wofür genutzt, was lief gut, was nicht",
      stufen: [
        "Keine Erfahrung",
        "Erste einzelne Versuche",
        "Gelegentliche Nutzung für eine Aufgabe",
        "Praktische Nutzung für mehrere unterschiedliche Aufgaben",
        "Regelmäßige Nutzung mit benannten Ergebnissen oder Lehren daraus"
      ]
    },
    {
      id: "chancen", gewicht: 6, kurz: "Chancen", thema: "Chancen und zukünftige Einsatzbereiche",
      frage: "In welchen Unternehmensbereichen sehen Sie das größte Potenzial für den zukünftigen Einsatz von KI, und welchen konkreten Nutzen erwarten Sie davon?",
      hilfe: "Hilfreich: ein Bereich und woran Sie den Nutzen merken würden",
      stufen: [
        "Kein Potenzial genannt",
        "Nur allgemeine Erwartung ohne Bereich",
        "Bereich und Nutzen grob benannt",
        "Konkrete Anwendung mit konkretem Nutzen beschrieben",
        "Zusätzlich ein messbares Ziel"
      ]
    },
    {
      id: "risiken", gewicht: 5, kurz: "Risiken", thema: "Risiken und Herausforderungen",
      frage: "Welche Risiken und Herausforderungen sehen Sie für Ihr Unternehmen beim zukünftigen Einsatz von KI, beispielsweise im Hinblick auf Kosten, Arbeitsplätze oder Fehleranfälligkeit?",
      hilfe: "Hilfreich: Ihre größte Sorge und wie Sie damit umgehen",
      stufen: [
        "Keine Auseinandersetzung mit Risiken erkennbar",
        "Allgemeine Bedenken",
        "Konkrete Risiken benannt",
        "Konkrete Risiken und passende Gegenmaßnahmen benannt",
        "Gegenmaßnahmen oder Regeln sind bereits in Kraft"
      ]
    },
    {
      id: "strategie", fakt: true, gewicht: 10, kurz: "Strategie", thema: "Strategie, Budget und rechtliche Vorgaben",
      frage: "Verfügt Ihr Unternehmen über eine Strategie oder ein festes Budget für Digitalisierung und KI? Wer ist für diese Themen verantwortlich, und inwiefern berücksichtigen Sie rechtliche Vorgaben wie den EU AI Act?",
      hilfe: "Hilfreich: Strategie, Budget, Zuständigkeit (nur die Funktion), EU AI Act",
      stufen: [
        "Nichts davon vorhanden",
        "Einer der vier Punkte ist erfüllt: Strategie, Budget, Zuständigkeit, EU AI Act geprüft",
        "Zwei der vier Punkte sind erfüllt",
        "Drei der vier Punkte sind erfüllt",
        "Alle vier Punkte sind erfüllt"
      ]
    },
    {
      id: "voraussetzungen", gewicht: 4, kurz: "Voraussetzungen", thema: "Voraussetzungen für die Einführung von KI",
      frage: "Welche Voraussetzungen müssten erfüllt sein, damit Ihr Unternehmen KI künftig stärker einsetzen kann? Welche Rolle könnten dabei Schulungen für Mitarbeitende, externe Beratung oder Förderprogramme spielen?",
      hilfe: "Hilfreich: was fehlt, was davon schon in Arbeit ist",
      stufen: [
        "Keine Vorstellung, was nötig wäre",
        "Nur allgemeine Aussage",
        "Konkrete Voraussetzungen benannt",
        "Konkrete Voraussetzungen benannt und mindestens eine ist in Arbeit",
        "Die wesentlichen Voraussetzungen sind erfüllt"
      ]
    }
  ];

  const STUFEN = [
    { ab: 0, name: "Am Anfang", text: "Zuerst braucht es Grundlagen. Ein kleiner, klar begrenzter Einstieg ist trotzdem möglich." },
    { ab: 25, name: "Im Aufbau", text: "Erste Grundlagen sind da. Einige Lücken sollten geschlossen werden, bevor KI in wichtige Abläufe kommt." },
    { ab: 50, name: "Startklar", text: "Die Basis trägt ein erstes KI-Projekt. Die offenen Punkte lassen sich parallel angehen." },
    { ab: 75, name: "Weit voraus", text: "Das Unternehmen ist gut vorbereitet und kann KI gezielt ausbauen." }
  ];
  const ZEITEN = ["Sofort", "In den nächsten 3 Monaten", "Später"];

  const gueltig = (a) => typeof a === "string" && a.trim().length >= 2;

  const MINDESTENS = 60; // Sind weniger als 60 der 100 Gewichtspunkte beantwortet, gibt es keinen Score

  // bewertung: { frageId: { stufe: 0..4, offen, begruendung } }. Gleiche Stufen ergeben immer denselben Score.
  // Offene Fragen fallen heraus, der Rest wird auf 100 hochgerechnet.
  function berechne(bewertung) {
    const bereiche = FRAGEN.filter((f) => f.gewicht).map((f) => {
      const b = bewertung[f.id], offen = !!(f.fakt && b.offen);
      return { name: f.kurz, offen, anteil: offen ? 0 : b.stufe / 4, max: f.gewicht, begruendung: b.begruendung };
    });
    const bekannt = bereiche.filter((b) => !b.offen);
    const moeglich = bekannt.reduce((s, b) => s + b.max, 0);
    const offen = bereiche.filter((b) => b.offen).map((b) => b.name);
    if (moeglich < MINDESTENS)
      return { score: null, stufe: null, stufentext: "Für einen Score fehlen noch zu viele Angaben. Bitte klären Sie die offenen Bereiche und wiederholen Sie den Check.", offen, bereiche };
    const score = Math.round((bekannt.reduce((s, b) => s + b.anteil * b.max, 0) / moeglich) * 100);
    const stufe = STUFEN.filter((s) => score >= s.ab).pop();
    return { score, stufe: stufe.name, stufentext: stufe.text, offen, bereiche };
  }
  const offenText = (offen) => offen.length
    ? `Vorläufig: ${offen.length === 1 ? "Zum Bereich" : "Zu den Bereichen"} ${offen.join(", ")} lagen der befragten Person keine Informationen vor. ${offen.length === 1 ? "Er zählt" : "Sie zählen"} nicht mit und ${offen.length === 1 ? "sollte" : "sollten"} geklärt werden.`
    : "";
  g.ReadyForAI = { FRAGEN, STUFEN, ZEITEN, gueltig, berechne, offenText, MAX_TEXT: 1500 };
})(globalThis);
