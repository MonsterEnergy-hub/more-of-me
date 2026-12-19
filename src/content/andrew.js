// Grundinhalt der Website «More of me».
// Einzige Faktenquelle: wissen/Andrew_Fakten.md im Projektordner. Die Kürzel [Qnn] verweisen dorthin.
// Regeln: nur belegte Fakten, Daten aus den Zeugnissen, Gruppenarbeiten als Teamleistung ohne Einzelrolle,
// Schweizer Rechtschreibung (ss). Ein Firmenprofil kann jeden Text hier über `overrides` ersetzen.

const andrew = {
  person: {
    vorname: 'Andrew',
    name: 'Andrew Märchy',
    // Bewusst ohne E-Mail und Telefon (Jana, 19.12.2026)
    ort: 'Zürich', // [Q01] Heimatort; Wohnort bei Bedarf im Profil ersetzen
  },

  hero: {
    label: 'More of me',
    titel: 'More of me.',
    intro: 'Andrew Märchy',
    rollen: [
      'Business Psychology, HSLU',
      'Leutnant und Zugführer',
      'City Leader bei noii',
      'Entwickler der App Rhythm',
    ], // [Q03][Q05][Q09][Q19]
    unterzeile: 'Mehr als ein Lebenslauf: was ich mache, wie ich denke und was andere über meine Arbeit sagen.',
    fuer: '', // im Firmenprofil: z. B. «für Mercedes-Benz»
  },

  profil: {
    nummerTitel: ['Profil', 'Kompass'],
    kernsatz: 'Modelle und Zahlen zeigen, was passiert. Die Psychologie erklärt, warum.', // [Q01][Q03]
    leitbild:
      'Ich entwickle Markenpartnerschaften und Erlebnisse, die Menschen bewegen und gleichzeitig wirtschaftlichen Mehrwert schaffen.', // [Q02]
    text: [
      'Ich studiere Business Psychology an der Hochschule Luzern, mit Major Markt- und Konsumentenpsychologie und Minor HR- und Organisationspsychologie. Abschluss im Juli 2027, aktueller Schnitt 5.0.', // [Q03][Q16]
      'Neben dem Studium habe ich Events mit bis zu 400 Gästen geleitet und im HR eines internationalen Beratungsunternehmens gearbeitet.', // [Q05][Q02][Q11]
      'Im Sicherheitsdienst des öffentlichen Verkehrs habe ich gelernt, Konflikte zu deeskalieren, und als Leutnant einen Zug mit 40 Soldaten geführt. Beides hat mir gezeigt, wie viel Kommunikation ausmacht, wenn eine Situation schnell kippen kann.', // [Q08][Q09]
    ],
    fokus: 'Brand Experience und Strategic Partnerships, dazu Konsumentenpsychologie und Verhaltensökonomie.', // [Q02][Q01]
  },

  erfahrung: {
    nummerTitel: ['Erfahrung', 'Stationen'],
    // Zeiträume aus den Zeugnissen (Abschnitt 5 der Fakten). `zahl` ist die eine fette Zahl pro Station.
    stationen: [
      {
        id: 'mercer',
        zeitraum: 'Apr 2025 – Apr 2026',
        firma: 'Mercer Schweiz AG, Zürich',
        rolle: 'HR Operations Working Student, 40 %',
        zahl: { wert: 5, label: 'Marsh-Gesellschaften, betreut mit dem HR Shared Service Center in Warschau' },
        punkte: [
          'Arbeitszeugnisse vorbereitet, Verträge und Vertragsänderungen versandt',
          'Personaldossiers gepflegt und das HR-Postfach betreut',
          'Mit Stakeholdern bis auf CEO-Ebene gearbeitet, in Workday',
        ],
        quellen: 'Q11, Q03',
      },
      {
        id: 'noii',
        zeitraum: 'Nov 2024 – Mär 2026',
        firma: 'noii land AG, Zürich',
        rolle: 'City Leader, Offline-Dating-Events',
        zahl: { wert: 400, label: 'Gäste pro Event, bei Anlässen von 50 bis 400 Personen' },
        punkte: [
          'Events in Zürich und Umgebung operativ geleitet',
          'Die Event Crew gebrieft und geführt, Set-up und Check-in organisiert',
          'Konzept moderiert und Feedback der Gäste erhoben',
        ],
        quellen: 'Q05, Q03',
      },
      {
        id: 'amag',
        zeitraum: 'Okt 2024 – Feb 2025',
        firma: 'AMAG Dübendorf (über Academic Work)',
        rolle: 'Rezeptionist, 20 %',
        zahl: null,
        punkte: [
          'Kundschaft empfangen und an Sales oder Aftersales weitergeleitet',
          'Bei hoher Frequenz Fahrzeugannahme und -rückgabe übernommen',
          'Service-Leads unterstützt, teils Werkstattaufträge fakturiert, in SAP',
        ],
        quellen: 'Q18, Q03',
      },
      {
        id: 'batmaid',
        zeitraum: 'Feb – Jul 2024',
        firma: 'Batmaid (Batgroup SA), Zürich',
        rolle: 'Customer Experience Assistant, Praktikum',
        zahl: { wert: 6, label: 'Monate Customer Experience für die ganze Deutschschweiz' },
        punkte: [
          'Datenbank und CRM verwaltet, Kommunikationsprozesse verbessert',
          'Neukunden gewonnen und Kundschaft zurückgewonnen',
          'Beschwerden gelöst, laut Zeugnis «mit psychologischem Geschick»',
        ],
        quellen: 'Q06',
      },
      {
        id: 'axis',
        zeitraum: 'Sep – Dez 2023',
        firma: 'AXIS Aviation Switzerland AG, Flughafen Zürich',
        rolle: 'Praktikant, 100 %',
        zahl: null,
        punkte: [
          'Marketing und Flugzeugmanagement unterstützt',
          'Präsentationen und Factsheets zu Business Jets erstellt',
          'Interne Events mitorganisiert',
        ],
        quellen: 'Q07',
      },
      {
        id: 'securitas',
        zeitraum: 'Mär – Dez 2023',
        firma: 'Securitas AG, Zürich',
        rolle: 'Mitarbeiter Sicherheitsdienst öffentlicher Verkehr',
        zahl: { wert: 4, label: 'Lehrgänge: Einsatz, Publikum, Sicherheit, Aufsichtsdienst ÖV' },
        punkte: [
          'Auf Patrouillen in Zügen und Bahnhöfen Konflikte deeskaliert',
          'Mit Blaulichtorganisationen zusammengearbeitet',
          'Laut Zeugnis: «Wir waren mit seinen Leistungen sehr zufrieden.»',
        ],
        fazit: 'Was ich mitnehme: ruhig und klar kommunizieren, gerade wenn eine Situation angespannt ist.',
        quellen: 'Q08',
      },
      {
        id: 'armee',
        zeitraum: 'seit 2021',
        firma: 'Schweizer Armee',
        rolle: 'Leutnant, Zugführer und stv. Kommandant',
        zahl: { wert: 40, label: 'Soldaten im Zug, geführt über 7 Gruppenführer' },
        punkte: [
          'Rund 500 Diensttage geleistet',
          'Verantwortung rund um die Uhr, Stellvertretung des Einheitskommandanten',
          'Ausbildung des Zuges geplant und durchgeführt',
        ],
        fazit: 'Was ich mitnehme: Menschen unterschiedlicher Herkunft führen und Verantwortung übernehmen, rund um die Uhr.',
        quellen: 'Q09, Q03',
      },
    ],
    // Securitas wird gezeigt, mit Fokus auf Kommunikation in dynamischen Situationen (Jana, 19.12.2026)
    ausblenden: [],
  },

  projekte: {
    nummerTitel: ['Projekte', 'Cases'],
    liste: [
      {
        id: 'merbag',
        art: 'Bachelorarbeit · bis Jun 2027',
        titel: 'A Brand Behind a Brand',
        untertitel: 'Wie Kundinnen und Kunden einen Schweizer Autohändler neben seinem Hersteller wahrnehmen',
        text: 'Meine Bachelorarbeit mit Merbag, den Praxispartner habe ich selbst gewonnen. Die Frage: Ordnen Kundinnen und Kunden ihre Erfahrungen dem Namen Merbag zu, und wie passt ihr Bild zum angestrebten Markenbild? Grundlage ist das Brand Identity Prism von Kapferer, die Methode eine quantitative Befragung.',
        fakten: ['Vorstudie abgegeben im Dezember 2026', 'Ziel: Facettenprofil und konkrete Handlungsfelder'],
        team: false,
        quellen: 'Q01, Q14',
      },
      {
        id: 'lifesaver',
        art: 'Werbepsychologie · Teamprojekt',
        titel: 'LIFE SAVER',
        untertitel: 'Ein Werbepitch für Swisstransplant',
        text: 'Im Team haben wir eine Kampagne entwickelt, die junge Fachpersonen in Spitälern erreicht. Die Einsicht dahinter: Es fehlt nicht an Wissen, sondern an der Sicherheit, die Fachpersonen für Organspende anrufen zu dürfen. Daraus wurde ein Claim und eine einzige Handlung.',
        fakten: ['Claim: «Organspende? Frag die FOGS.»', 'Eine Handlung: den Life-Saver-Kontakt speichern', 'Pilot in 2–3 Spitälern vorgeschlagen'],
        team: true,
        quellen: 'Q13',
      },
      {
        id: 'sincerity',
        art: 'Statistik · Online-Experiment im Team',
        titel: 'Brand Sincerity',
        untertitel: 'Steigt die Bewerbungsabsicht, wenn Produkt- und Arbeitgebermarke gleich aufrichtig wirken?',
        text: 'Im Team haben wir ein Experiment mit acht Varianten einer fiktiven Firma aufgesetzt und mit 133 Personen durchgeführt. Ergebnis: Eine aufrichtige Arbeitgebermarke wirkt sehr stark, gute Produkte verstärken diesen Effekt zusätzlich.',
        fakten: ['2 × 2 × 2 Design, N = 133', 'Modell erklärt 79 % der Varianz', 'Fazit: Marketing und HR sollten ihre Marken abstimmen'],
        team: true,
        quellen: 'Q12',
      },
      {
        id: 'rhythm',
        art: 'Eigenes Projekt · seit Nov 2026',
        titel: 'Rhythm',
        untertitel: '«Deine Ziele und deine Menschen, in deinem Rhythmus.»',
        text: 'Eine iPhone-App für Freundschaften, private Ziele und Termine, die ich mit Claude programmiere. Jede Funktion ist psychologisch begründet: Die App zählt nichts, macht keinen Druck und schreibt nie Nachrichten für dich. Die Daten bleiben auf dem iPhone.',
        fakten: ['Swift und SwiftUI, ohne Server und ohne Konto', 'Höchstens 5 Erinnerungen pro Tag, die leiser werden', 'Getestet mit 3 Personen'],
        team: false,
        quellen: 'Q19, Q03',
      },
      {
        id: 'medienwetter',
        art: 'Medienpsychologie · Teamprojekt',
        titel: 'Medienwetter',
        untertitel: 'Ein App-Konzept gegen Doomscrolling',
        text: 'Im Team haben wir ein App-Konzept für 18- bis 30-Jährige entwickelt: Es erkennt den Impuls zum Weiterscrollen und schlägt eine Pause oder einen Medienwechsel vor. Die Stimmung erscheint als Wetter.',
        fakten: ['Theorien: Instant Gratification und Mood Management', 'Studiendesign 2 × 2 über 6 Wochen'],
        team: true,
        quellen: 'Q15',
      },
      {
        id: 'gourmetlino',
        art: 'Konzepttest · Studienprojekt',
        titel: 'Gourmetlino',
        untertitel: 'Zwei Food-Konzepte im Test',
        text: 'Im Team haben wir Trends und Wettbewerb analysiert, zwei Food-Konzepte per Umfrage getestet, mit SPSS ausgewertet und Empfehlungen inklusive Kommunikation abgeleitet.',
        fakten: ['Umfrage und Auswertung in SPSS'],
        team: true,
        quellen: 'Q03',
      },
      {
        id: 'uhren',
        art: 'Customer Journey · Studienprojekt',
        titel: 'E-Commerce-Journey',
        untertitel: 'Für einen Uhrenhändler',
        text: 'Im Team haben wir Interviews geführt, eine Persona und eine Soll-Journey entwickelt und daraus einen Prototyp gebaut.',
        fakten: ['Note 5.0'],
        team: true,
        quellen: 'Q03',
      },
    ],
    // Reihenfolge und Auswahl: im Firmenprofil über `projekte.auswahl` steuerbar
    auswahl: ['merbag', 'lifesaver', 'sincerity', 'rhythm', 'medienwetter'],
    fussnote: '33 Gruppenprojekte im Studium. Teamarbeiten sind als gemeinsame Leistung beschrieben.', // [Q01][Q02]
  },

  ausbildung: {
    nummerTitel: ['Ausbildung', 'Grundlagen'],
    stationen: [
      {
        zeitraum: 'Sep 2024 – Jul 2027',
        titel: 'BSc Business Psychology, Hochschule Luzern',
        text: 'Major Markt- und Konsumentenpsychologie, Minor HR- und Organisationspsychologie. Schnitt 5.0, alle Module im ersten Versuch.',
        quellen: 'Q03, Q16',
      },
      {
        zeitraum: '2022 – 2023',
        titel: 'Psychologie und Wirtschaft, Universität Zürich',
        text: 'Danach Wechsel an die HSLU, weil ich angewandt arbeiten will.',
        quellen: 'Q01, Q03',
      },
      {
        zeitraum: '2022',
        titel: 'SVF-ASFC Führungsmodule',
        text: 'Teamführung, Konfliktmanagement, Selbstmanagement, Kommunikation mündlich und schriftlich.',
        quellen: 'Q10',
      },
      {
        zeitraum: 'Matura',
        titel: 'Zweisprachige Matura DE/EN, Freies Gymnasium Zürich',
        text: 'Maturaarbeit: ein Roman, Note 5.5.',
        quellen: 'Q01, Q03',
      },
    ],
    module: [
      { name: 'Sozialpsychologie I', note: '6.0' },
      { name: 'Entscheidungspsychologie', note: '5.5' },
      { name: 'Unternehmensentwicklung', note: '5.5' },
      { name: 'Risikowahrnehmung', note: '5.5' },
      { name: 'Statistische Methoden der empirischen Forschung', note: '5.25' },
      { name: 'Customer Experience', note: '5.0' },
      { name: 'Kommunikationspsychologie', note: '5.0' },
      { name: 'Strategie und Unternehmensethik', note: '5.0' },
    ], // [Q16]
  },

  stimmen: {
    nummerTitel: ['Stimmen', 'aus Zeugnissen'],
    // Wörtlich aus den Zeugnissen, Abschnitt 8 der Fakten
    liste: [
      { zitat: 'Seine Leistungen übertrafen unsere Erwartungen.', von: 'Academic Work, Einsatz bei AMAG' },
      { zitat: 'ruhige, äusserst organisierte und kommunikativ exzellente Arbeitsweise', von: 'Batmaid' },
      { zitat: 'führte die Event Crew sicher, kompetent und kooperativ', von: 'noii' },
      { zitat: 'demonstrated resilience in stressful situations', von: 'Mercer' },
      { zitat: 'behielt auch in stressigen Situationen stets den Überblick mit seiner ruhigen Art', von: 'AXIS Aviation' },
    ],
  },

  skills: {
    nummerTitel: ['Skills', 'Werkzeuge'],
    menschen: {
      titel: 'Menschen verstehen',
      punkte: [
        'Konsumenten- und Entscheidungspsychologie',
        'Marktforschung: Umfragen, Experimente, Interviews',
        'Kommunikation in dynamischen Situationen: Deeskalation im ÖV, Führung im Militär',
        'Führung und Konfliktmanagement (SVF-Module)',
        'Präsentation und Kommunikation',
        'Events planen und vor Ort leiten',
      ], // [Q03][Q09][Q10][Q05]
    },
    werkzeuge: {
      titel: 'Werkzeuge',
      liste: ['SPSS', 'Qualtrics', 'SoSci Survey', 'Excel', 'PowerPoint', 'Google Workspace', 'Miro', 'SAP', 'Workday', 'CRM', 'CapCut', 'KI-Tools'], // [Q03]
    },
    sprachen: 'Deutsch und Englisch (Muttersprache), Französisch (Konversation)', // [Q03]
    zitat: { text: 'Neue Tools lerne ich, indem ich sie benutze.', von: 'Andrew' }, // [Q04]
  },

  mehr: {
    nummerTitel: ['Mehr', 'von mir'],
    zitat: 'Wie halb Zürich habe ich während Covid mit Kochen angefangen. Anders als halb Zürich habe ich nie aufgehört.', // [Q04]
    interessen: ['Kochen', 'Wandern', 'Laufen', 'Motorrad', 'Formel 1', 'Strong Viking 2027'], // [Q01][Q03]
    inspiration: 'Ich folge Rory Sutherland und höre den Podcast «The Nudge».', // [Q01]
  },

  kontakt: {
    nummerTitel: ['Kontakt', 'Gespräch'],
    frage: 'Wo würde ein psychologischer Blick in Ihrem Team am meisten bewirken?',
    text: 'Ich freue mich auf ein Gespräch. Nach den Prüfungen im Januar bin ich ab Februar 2027 zu 100 % verfügbar.', // [Q01][Q04]
  },

  fussband: 'Modelle zeigen, was passiert. Ein Gespräch zeigt, wer dahinter steht.',
};

export default andrew;
