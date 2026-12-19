// Grundinhalt der Website «More of me».
// Einzige Faktenquelle: wissen/Andrew_Fakten.md im Projektordner, dazu der Karriere-Kompass [Q02].
// Die Kürzel [Qnn] verweisen auf das Quellenregister.
// Regeln: nur belegte Fakten, Zeiträume aus den Zeugnissen, Gruppenarbeiten als Teamleistung ohne Einzelrolle,
// Schweizer Rechtschreibung (ss). Richtung: Ikigai aus dem Kompass (Brand Experience & Partnerships), nicht «HR».
// Hard Skills, Soft Skills und Denkweise stehen bei jeder Station und jedem Projekt, nicht in einem eigenen Baustein.
// Ein Firmenprofil kann jeden Text hier über `overrides` ersetzen.

const andrew = {
  person: {
    vorname: 'Andrew',
    name: 'Andrew Märchy',
    // Bewusst ohne E-Mail und Telefon (Jana, 19.12.2026)
  },

  hero: {
    label: 'More of me',
    rollen: ['Business Psychology, HSLU', 'Leutnant und Zugführer', 'City Leader bei noii', 'Entwickler der App Rhythm'], // [Q03][Q05][Q09][Q19]
    nutzen:
      'Ich verbinde Menschenverständnis mit Umsetzung: Business Psychology an der HSLU mit Schnitt 5.0, Events mit bis zu 400 Gästen und ein geführter Zug mit 40 Soldaten.', // [Q03][Q16][Q05][Q09]
    verfuegbar: 'Ab Februar 2027 zu 100 % verfügbar', // [Q01][Q04]
    weiter: 'Dem roten Faden folgen',
    fuer: '', // im Firmenprofil automatisch «für <Firma>»
  },

  profil: {
    kopf: { nav: 'Kompass', titel: ['Was mich', 'antreibt'] },
    kernsatz: 'Modelle und Zahlen zeigen, was passiert. Die Psychologie erklärt, warum.', // [Q01][Q03]
    nordstern:
      'Ich möchte verstehen, was Menschen und Marken verbindet, daraus starke Erlebnisse und Partnerschaften entwickeln und damit wirtschaftlichen Erfolg schaffen.', // [Q02]
    // Ikigai aus dem Karriere-Kompass [Q02]
    ikigai: [
      { feld: 'Was mich begeistert', kurz: 'Begeisterung', text: 'Sport, Events, Musik, Lifestyle, Luxus, Automotive, Marken und Menschen' },
      { feld: 'Was ich gut kann', kurz: 'Können', text: 'Organisieren, kommunizieren, führen, vernetzen, präsentieren und unter Druck ruhig bleiben' },
      { feld: 'Was die Welt braucht', kurz: 'Was die Welt braucht', text: 'Authentische Markenerlebnisse, starke Partnerschaften, emotionale Kundenbeziehungen und gute Führung' },
      { feld: 'Wo ich Wert schaffe', kurz: 'Wert', text: 'Brand Experience, Partnerships, Marketing, Business Development und Projektleitung' },
    ],
    sweetSpot: 'Brand Experience & Strategic Partnerships',
    staerke:
      'Ich bin weder der reine Eventmanager noch der klassische Analyst. Meine Stärke liegt in der Kombination aus Menschenverständnis, Umsetzung, kommerziellem Denken und Führung.', // [Q02]
    weg: ['Brand Experience', 'Strategic Partnerships', 'Leadership'], // [Q02]
    text: [
      'Ich studiere Business Psychology an der Hochschule Luzern, mit Major Markt- und Konsumentenpsychologie. Abschluss im Juli 2027, aktueller Schnitt 5.0.', // [Q03][Q16]
      'Was mich dabei interessiert, ist nicht die Theorie allein, sondern was sie mit Menschen und Marken macht: an einem Event mit 400 Gästen, am Empfang eines Autohauses oder in einer Kampagne für Swisstransplant.', // [Q05][Q18][Q13]
    ],
  },

  erfahrung: {
    kopf: { nav: 'Erfahrung', titel: ['Wo ich', 'gelernt habe'] },
    // Zeiträume aus den Zeugnissen (Abschnitt 5 der Fakten). Reihenfolge: neueste zuerst, bei Überschneidung nach Nähe zum Kompass.
    stationen: [
      {
        id: 'noii',
        zeitraum: 'Nov 2024 – Mär 2026',
        firma: 'noii land AG, Zürich',
        rolle: 'City Leader, Offline-Dating-Events',
        kontext: 'noii bringt Menschen offline zusammen, an Events in Zürich und Umgebung. Ich war vor Ort verantwortlich, nebenberuflich neben Studium und Job.', // [Q05]
        zahl: { wert: 400, label: 'Gäste an den grössten Events, die ich geleitet habe' }, // [Q02][Q03]
        punkte: [
          'Events operativ geleitet, vom Set-up bis zum Check-in',
          'Die Event Crew gebrieft und geführt',
          'Das Konzept vor den Gästen moderiert und erklärt',
          'Ansprechperson für Gäste, Crew und Locations',
          'Feedback der Gäste erhoben',
        ], // [Q05]
        hard: ['Event-Operations', 'Moderation', 'Feedback-Erhebung'],
        soft: ['Führung im Einsatz', 'Auftreten vor Publikum', 'Belastbarkeit'],
        zitat: { text: 'führte die Event Crew sicher, kompetent und kooperativ', von: 'Zeugnis noii' }, // [Q05]
        denkweise: 'Ein Abend wirkt leicht, wenn die Vorbereitung es nicht war.', // [Q04]
      },
      {
        id: 'mercer',
        zeitraum: 'Apr 2025 – Apr 2026',
        firma: 'Mercer Schweiz AG, Zürich',
        rolle: 'Working Student, 40 %',
        kontext: 'Mercer gehört zu Marsh, einem internationalen Beratungskonzern. Ich arbeitete im HR-Operations-Team und lernte, wie ein Konzern intern kommuniziert.', // [Q11]
        zahl: { wert: 5, label: 'Gesellschaften, betreut zusammen mit dem Shared Service Center in Warschau' }, // [Q11]
        punkte: [
          'Mit internen Stakeholdern bis auf CEO-Ebene kommuniziert',
          'Ein internes Event evaluiert',
          'Mit dem Team in Warschau über Länder hinweg zusammengearbeitet',
          'Arbeitszeugnisse vorbereitet, Verträge und Vertragsänderungen versandt',
          'Personaldossiers gepflegt, in Workday',
        ], // [Q11][Q02][Q03]
        hard: ['Workday', 'Prozesse im Konzern', 'Event-Evaluation'],
        soft: ['Kommunikation auf allen Hierarchiestufen', 'Diskretion', 'Verlässlichkeit'],
        zitat: { text: 'conduct towards his line managers, colleagues and clients was always exemplary and loyal', von: 'Zeugnis Mercer' }, // [Q11]
        denkweise: 'Den Ton treffen, ob ich mit einem Team in Warschau schreibe oder mit der Geschäftsleitung spreche.',
      },
      {
        id: 'amag',
        zeitraum: 'Okt 2024 – Feb 2025',
        firma: 'AMAG Dübendorf (über Academic Work)',
        rolle: 'Rezeptionist, 20 %',
        kontext: 'Am Empfang eines Autohauses entsteht der erste Eindruck der Marke. Dort war ich die erste Ansprechperson für Kundinnen und Kunden.', // [Q18]
        zahl: null,
        punkte: [
          'Kundschaft empfangen, Anliegen eingeschätzt und an Sales oder Aftersales weitergeleitet',
          'Bei hoher Frequenz Aufträge vorbereitet, Fahrzeuge angenommen und zurückgegeben',
          'Kaffeebars und Kundenzone betreut',
          'Service-Leads unterstützt, teils Werkstattaufträge fakturiert, in SAP',
        ], // [Q18][Q03]
        hard: ['SAP', 'Kundenprozesse im Autohandel'],
        soft: ['Erster Eindruck', 'Schnelle Auffassungsgabe', 'Flexibilität'],
        zitat: { text: 'Seine Leistungen übertrafen unsere Erwartungen.', von: 'Zeugnis Academic Work' }, // [Q18]
        denkweise: 'Brand Experience beginnt nicht in der Kampagne, sondern im ersten Gespräch.',
      },
      {
        id: 'batmaid',
        zeitraum: 'Feb – Jul 2024',
        firma: 'Batmaid (Batgroup SA), Zürich',
        rolle: 'Customer Experience Assistant, Praktikum',
        kontext: 'Batmaid vermittelt Reinigungskräfte. Ich betreute Kundinnen und Kunden in der ganzen Deutschschweiz.', // [Q06]
        zahl: { wert: 6, label: 'Monate Customer Experience für die ganze Deutschschweiz' }, // [Q06]
        punkte: [
          'Neukunden gewonnen und verlorene Kundschaft zurückgewonnen',
          'Beschwerden gelöst',
          'Datenbank und CRM verwaltet',
          'Kommunikationsprozesse und das Verkaufsmanagement verbessert',
          'Aufgaben im HR übernommen',
        ], // [Q06]
        hard: ['CRM', 'Kundenlebenszyklus', 'Prozessoptimierung'],
        soft: ['Psychologisches Geschick', 'Ruhe', 'Organisation'],
        zitat: { text: 'ruhige, äusserst organisierte und kommunikativ exzellente Arbeitsweise', von: 'Zeugnis Batmaid' }, // [Q06]
        denkweise: 'Eine Beschwerde ist die beste Gelegenheit, eine Kundin zu halten.',
      },
      {
        id: 'axis',
        zeitraum: 'Sep – Dez 2023',
        firma: 'AXIS Aviation Switzerland AG, Flughafen Zürich',
        rolle: 'Praktikant Marketing und Operations, 100 %',
        kontext: 'AXIS betreut Business Jets. Hier sah ich, wie Marketing in einem Premium-Umfeld funktioniert.', // [Q07]
        zahl: null,
        punkte: [
          'Präsentationen und Factsheets zu Business Jets erstellt',
          'Das Marketing unterstützt',
          'Interne Events mitorganisiert',
          'Das Flugzeugmanagement und die Administration unterstützt',
        ], // [Q07]
        hard: ['Präsentationen', 'Factsheets', 'Event-Support'],
        soft: ['Verantwortungsbewusstsein', 'Überblick unter Druck'],
        zitat: { text: 'behielt auch in stressigen Situationen stets den Überblick mit seiner ruhigen Art', von: 'Zeugnis AXIS Aviation' }, // [Q07]
        denkweise: 'Premium heisst: Jedes Detail ist Teil der Marke.',
      },
      {
        id: 'securitas',
        zeitraum: 'Mär – Dez 2023',
        firma: 'Securitas AG, Zürich',
        rolle: 'Mitarbeiter Sicherheitsdienst öffentlicher Verkehr',
        kontext: 'Unterwegs in Zügen und Bahnhöfen, wo Situationen schnell kippen können.', // [Q08]
        zahl: { wert: 4, label: 'Lehrgänge: Einsatz, Publikum, Sicherheit, Aufsichtsdienst ÖV' }, // [Q08]
        punkte: ['Auf Patrouillen Konflikte deeskaliert', 'Mit Blaulichtorganisationen zusammengearbeitet'], // [Q08]
        hard: ['Deeskalation', 'Einsatzabläufe'],
        soft: ['Klare Kommunikation', 'Ruhe in dynamischen Situationen'],
        zitat: { text: 'Wir waren mit seinen Leistungen sehr zufrieden.', von: 'Zeugnis Securitas' }, // [Q08]
        denkweise: 'Ruhig und klar bleiben, gerade wenn es angespannt wird.',
      },
      {
        id: 'armee',
        zeitraum: 'seit 2021',
        firma: 'Schweizer Armee',
        rolle: 'Leutnant, Zugführer und stv. Kommandant',
        kontext: 'Rund 500 Diensttage. Im praktischen Dienst führte ich einen Zug von 40 Soldaten unterschiedlicher Herkunft, mit 7 Gruppenführern und Verantwortung rund um die Uhr.', // [Q09][Q03]
        zahl: { wert: 40, label: 'Soldaten im Zug, geführt über 7 Gruppenführer' }, // [Q09]
        punkte: [
          'Den Zug ausgebildet: Grund-, Einsatz- und Verbandsausbildung',
          'Den Einheitskommandanten vertreten',
          'Notunterkunft und Wachtdispositiv eingerichtet',
          'Fahrzeuge und Material im Parkdienst verantwortet',
        ], // [Q09]
        hard: ['Planung und Organisation', 'Ausbildung', 'Führung über zwei Stufen'],
        soft: ['Verantwortung', 'Entscheiden unter Druck', 'Konfliktmanagement'],
        zitat: null,
        denkweise: 'Führen heisst, Menschen unterschiedlicher Herkunft auf ein Ziel auszurichten.',
      },
    ],
    ausblenden: [],
  },

  projekte: {
    kopf: { nav: 'Projekte', titel: ['Woran ich', 'arbeite'] },
    liste: [
      {
        id: 'merbag',
        bilder: [{ src: 'media/projekte/merbag-prisma.webp', alt: 'Brand Identity Prism mit sechs Facetten, eigene Darstellung aus der Vorstudie', text: 'Das Raster der Arbeit: das Brand Identity Prism, eigene Darstellung aus der Vorstudie.' }],
        art: 'Bachelorarbeit · bis Jun 2027',
        titel: 'A Brand Behind a Brand',
        untertitel: 'Wie Kundinnen und Kunden einen Schweizer Autohändler neben seinem Hersteller wahrnehmen',
        text: 'Meine Bachelorarbeit. Den Praxispartner Merbag habe ich selbst gewonnen.', // [Q01]
        fall: [
          ['Frage', 'Ordnen Kundinnen und Kunden ihre Erfahrungen dem Namen Merbag zu, und passt ihr Bild zum angestrebten Markenbild?'],
          ['Vorgehen', 'Quantitative Befragung von Kundinnen und Kunden, ausgewertet entlang der Facetten des Brand Identity Prism von Kapferer.'],
          ['Ergebnis', 'Vorstudie im Dezember 2026 abgegeben. Ziel bis Juni 2027: ein Facettenprofil und höchstens fünf Handlungsfelder.'],
        ], // [Q14]
        details: [
          'Merbag tritt seit Februar 2022 als eigene Marke auf.',
          'Zur Händlermarke neben einer einzigen Prestige-Herstellermarke fand die Vorstudie keine Studie, also eine echte Forschungslücke.',
          'Geplant sind mindestens 136 auswertbare Fragebögen, angestrebt rund 500.',
        ], // [Q14]
        hard: ['Markenforschung', 'Fragebogendesign', 'Statistik'],
        soft: ['Eigeninitiative', 'Partner gewinnen'],
        denkweise: 'Eine Marke ist das, was im Kopf der Kundschaft ankommt, nicht das, was im Leitbild steht.',
      },
      {
        id: 'lifesaver',
        bilder: [{ src: 'media/projekte/lifesaver-titel.webp', alt: 'Titelfolie LIFE SAVER: Organspende? Frag die FOGS.', text: 'Titelfolie des Pitchdecks für Swisstransplant.' }, { src: 'media/projekte/lifesaver-reel.webp', alt: 'Storyboard Reel R2 «Weisst du, wen du rufst?» in vier Bildern', text: 'Storyboard für Reel R2: vier Bilder, 15 Sekunden.' }],
        art: 'Werbepsychologie · Teamprojekt',
        titel: 'LIFE SAVER',
        untertitel: 'Ein Werbepitch für Swisstransplant',
        text: 'Im Team «InformationLab» entwickelt. Pitch im Januar 2027.', // [Q13]
        fall: [
          ['Frage', 'Wie gewinnt Swisstransplant junge Fachpersonen in Spitälern? 2025 wurde bei 382 von 1’116 möglichen Spenderinnen und Spendern die Spende nicht geprüft.'],
          ['Vorgehen', 'Zielgruppe und Hürden analysiert. Die Einsicht: Es fehlt nicht an Wissen, sondern an der Sicherheit, die Fachpersonen anrufen zu dürfen.'],
          ['Ergebnis', 'Claim «Organspende? Frag die FOGS.», eine einzige Handlung (den Life-Saver-Kontakt speichern) und ein Pilot in 2–3 Spitälern.'],
        ], // [Q13]
        details: [
          'Ziel: die Evaluationsrate von 66 % auf mindestens 80 % heben.',
          'Kanäle: Reels, Screens, Telefon-Kleber, Messenger-Seeding, Medfluencer und ein Gastvortrag.',
          'Die Kampagne stützt sich auf 7 Wirkprinzipien der Werbepsychologie.',
        ], // [Q13]
        hard: ['Insight-Arbeit', 'Kampagnenkonzept', 'Kanalplanung'],
        soft: ['Teamarbeit', 'Pitchen'],
        denkweise: 'Erst die echte Hürde finden, dann eine einzige, einfache Handlung verlangen.',
      },
      {
        id: 'sincerity',
        bilder: [{ src: 'media/projekte/sincerity-interaktion.webp', alt: 'Interaktionsdiagramm: Arbeitgebermarke und Produktmarke wirken zusammen', text: 'Das Hauptergebnis aus dem Poster: Beide Marken wirken, zusammen stärker.' }],
        art: 'Statistik · Online-Experiment im Team',
        titel: 'Brand Sincerity',
        untertitel: 'Steigt die Bewerbungsabsicht, wenn Produkt- und Arbeitgebermarke gleich aufrichtig wirken?',
        text: 'Teamprojekt im Modul Statistik.', // [Q12]
        fall: [
          ['Frage', 'Wirken Produktmarke und Arbeitgebermarke zusammen auf die Bewerbungsabsicht?'],
          ['Vorgehen', 'Online-Experiment mit 8 Varianten einer fiktiven Firma, N = 133.'],
          ['Ergebnis', 'Die aufrichtige Arbeitgebermarke wirkt sehr stark, gute Produkte verstärken den Effekt. Das Modell erklärt 79 % der Varianz.'],
        ], // [Q12]
        details: [
          'Design 2 × 2 × 2: Aufrichtigkeit der Produkte und des Arbeitgebers, Branche als Kontrolle.',
          'Effekt Arbeitgeber ηp² = .77, Produkt ηp² = .28, Interaktion signifikant (p = .007).',
          'Fazit für die Praxis: Marketing und HR sollten ihre Marken abstimmen.',
        ], // [Q12]
        hard: ['Experimentdesign', 'ANOVA', 'SoSci Survey'],
        soft: ['Analytisches Denken', 'Teamarbeit'],
        denkweise: 'Eine Marke wirkt nach innen und nach aussen, also muss sie aus einem Guss sein.',
      },
      {
        id: 'rhythm',
        bilder: [{ src: 'media/projekte/rhythm-alltag.webp', alt: 'Drei Screens der App Rhythm: Heute, Kalender und Treffen-Vorschlag', text: 'Rhythm im Alltag: die Startseite, der Kalender und ein Vorschlag für ein Treffen.' }],
        art: 'Eigenes Projekt · seit Nov 2026',
        titel: 'Rhythm',
        untertitel: '«Deine Ziele und deine Menschen, in deinem Rhythmus.»',
        text: 'Eine iPhone-App für Freundschaften, private Ziele und Termine, die ich mit Claude programmiere.', // [Q19][Q03]
        fall: [
          ['Frage', 'Wie hilft eine App, Freundschaften und Ziele zu pflegen, ohne Druck und ohne schlechtes Gewissen?'],
          ['Vorgehen', 'Jede Funktion psychologisch begründet und in Swift umgesetzt, ohne Server, ohne Konto. Die Daten bleiben auf dem iPhone.'],
          ['Ergebnis', 'In Phase 2 mit Tagesplan und Vorschlagszeiten, getestet mit 3 Personen.'],
        ], // [Q19][Q03]
        details: [
          'Pro Person ein eigener Kontakt-Rhythmus, die Farbe geht von Grün bis Orange, nie Rot. Die App zählt nichts.',
          'Höchstens 5 Erinnerungen pro Tag. Werden sie oft weggewischt, wird die App leiser und sagt das offen.',
          'Ziele mit WOOP und einem Plan in drei Schritten. Die «Mini»-Version für müde Tage zählt auch.',
          'Die App schreibt nie Nachrichten für dich: «Die Worte bleiben deine.»',
        ], // [Q19]
        hard: ['Swift und SwiftUI', 'Verhaltensdesign', 'Arbeiten mit KI'],
        soft: ['Neugier', 'Durchhaltewille'],
        denkweise: 'Neue Tools lerne ich, indem ich sie benutze.', // [Q04]
      },
      {
        id: 'medienwetter',
        bilder: [{ src: 'media/projekte/medienwetter-ablauf.webp', alt: 'Drei Handy-Screens: erkennen, empfehlen, bestätigen', text: 'Der Ablauf in der App aus Sicht einer Nutzerin.' }],
        art: 'Medienpsychologie · Teamprojekt',
        titel: 'Medienwetter',
        untertitel: 'Ein App-Konzept gegen Doomscrolling',
        text: 'Teamprojekt im Modul Medienpsychologie, zu fünft.', // [Q15]
        fall: [
          ['Frage', 'Wie lässt sich Doomscrolling bei 18- bis 30-Jährigen unterbrechen?'],
          ['Vorgehen', 'App-Konzept auf Basis von Instant Gratification und Mood Management: Es erkennt den Impuls und schlägt eine Pause oder einen Medienwechsel vor.'],
          ['Ergebnis', 'Konzept mit 7 Funktionen und ein Studiendesign über 6 Wochen mit 56 Personen pro Gruppe.'],
        ], // [Q15]
        details: ['Die Stimmung erscheint als «Wetter» in fünf Wetterlagen.', 'Die Stichprobe wurde mit G*Power berechnet.'], // [Q15]
        hard: ['Medienpsychologie', 'Studiendesign'],
        soft: ['Teamarbeit', 'Kreativität'],
        denkweise: 'Gutes Design arbeitet mit dem Impuls, nicht gegen ihn.',
      },
    ],
    auswahl: ['merbag', 'lifesaver', 'sincerity', 'rhythm', 'medienwetter'],
    fussnote:
      '33 Gruppenprojekte im Studium, darunter auch ein Konzepttest für Gourmetlino und eine Customer Journey für einen Uhrenhändler. Teamarbeiten sind als gemeinsame Leistung beschrieben.', // [Q01][Q02][Q03]
  },

  ausbildung: {
    kopf: { nav: 'Ausbildung', titel: ['Was ich', 'studiere'] },
    stationen: [
      {
        zeitraum: 'Sep 2024 – Jul 2027',
        titel: 'BSc Business Psychology, Hochschule Luzern',
        text: 'Major Markt- und Konsumentenpsychologie, Minor HR- und Organisationspsychologie. Schnitt 5.0, alle Module im ersten Versuch.',
      }, // [Q03][Q16]
      {
        zeitraum: '2022 – 2023',
        titel: 'Psychologie und Wirtschaft, Universität Zürich',
        text: 'Danach Wechsel an die HSLU, weil ich angewandt arbeiten will.',
      }, // [Q01][Q03]
      {
        zeitraum: '2022',
        titel: 'SVF-ASFC Führungsmodule',
        text: 'Teamführung, Konfliktmanagement, Selbstmanagement, Kommunikation mündlich und schriftlich.',
      }, // [Q10]
      {
        zeitraum: 'Matura',
        titel: 'Zweisprachige Matura DE/EN, Freies Gymnasium Zürich',
        text: 'Maturaarbeit: ein Roman, Note 5.5.',
      }, // [Q01][Q03]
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
    kopf: { nav: 'Stimmen', titel: ['Was andere', 'sagen'] },
    // Wörtlich aus den Zeugnissen, Abschnitt 8 der Fakten
    liste: [
      { zitat: 'Seine Leistungen übertrafen unsere Erwartungen.', von: 'Academic Work, Einsatz bei AMAG' },
      { zitat: 'unersetzlicher Mitarbeiter', von: 'Batmaid' },
      { zitat: 'sehr hohe Belastbarkeit und Einsatzbereitschaft', von: 'noii' },
      { zitat: 'demonstrated resilience in stressful situations', von: 'Mercer' },
      { zitat: 'ausgeprägtes Verantwortungsbewusstsein sowie Leistungsbereitschaft', von: 'AXIS Aviation' },
    ],
  },

  skills: {
    kopf: { nav: 'Werkzeuge', titel: ['Womit ich', 'arbeite'] },
    werkzeuge: {
      titel: 'Werkzeuge',
      liste: ['SPSS', 'Qualtrics', 'SoSci Survey', 'Excel', 'PowerPoint', 'Google Workspace', 'Miro', 'SAP', 'Workday', 'CRM', 'CapCut', 'Swift', 'KI-Tools'],
    }, // [Q03][Q19]
    sprachen: 'Deutsch und Englisch (Muttersprache), Französisch (Konversation)', // [Q03]
    zitat: { text: 'Neue Tools lerne ich, indem ich sie benutze.', von: 'Andrew' }, // [Q04]
  },

  mehr: {
    kopf: { nav: 'Mensch', titel: ['Mehr', 'von mir'] },
    zitat: 'Wie halb Zürich habe ich während Covid mit Kochen angefangen. Anders als halb Zürich habe ich nie aufgehört.', // [Q04]
    interessen: ['Kochen', 'Wandern', 'Laufen', 'Motorrad', 'Formel 1', 'Strong Viking 2027'], // [Q01][Q03]
    inspiration: 'Ich folge Rory Sutherland und höre den Podcast «The Nudge».', // [Q01]
  },

  kontakt: {
    kopf: { nav: 'Kontakt', titel: ['Lassen Sie uns', 'reden'] },
    fragenTitel: 'Was Sie sich vielleicht fragen',
    fragen: [
      ['Ab wann und wie viel?', 'Nach den Prüfungen im Januar ab Februar 2027 zu 100 %. Im Februar gibt es eine Blockwoche, die Bachelorarbeit schreibe ich abends und am Wochenende.'], // [Q01][Q04]
      ['Warum von der Uni an die HSLU?', 'Weil ich angewandt arbeiten will: mit echten Partnern wie Merbag oder Swisstransplant statt nur mit Theorie.'], // [Q01][Q13][Q14]
      ['Wie arbeitet Andrew im Team?', '33 Gruppenprojekte im Studium. Academic Work schreibt im Zeugnis von einer «eigenständigen, aufgeschlossenen und teamfähigen Arbeitsweise».'], // [Q01][Q18]
    ],
    frage: 'Wo würde ein psychologischer Blick in Ihrem Team am meisten bewirken?',
    text: 'Ich freue mich auf ein Gespräch.',
  },

  fussband: 'Modelle zeigen, was passiert. Ein Gespräch zeigt, wer dahinter steht.',
};

export default andrew;
