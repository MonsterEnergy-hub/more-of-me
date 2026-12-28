// Grundinhalt der Website «More of me».
// Einzige Faktenquelle: wissen/Andrew_Fakten.md im Projektordner, dazu der Karriere-Kompass [Q02].
// Die Kürzel [Qnn] verweisen auf das Quellenregister.
// Regeln: nur belegte Fakten, Zeiträume aus den Zeugnissen, Gruppenarbeiten als Teamleistung ohne Einzelrolle,
// Schweizer Rechtschreibung (ss). Richtung: Ikigai aus dem Kompass (Brand Experience & Partnerships), nicht «HR».
// Hard Skills, Soft Skills und Takeaway (`denkweise`, muss zu Aufgaben und Skills passen) stehen bei jeder Station und jedem Projekt, nicht in einem eigenen Baustein.
// Ein Firmenprofil kann jeden Text hier über `overrides` ersetzen.

const andrew = {
  person: {
    vorname: 'Andrew',
    name: 'Andrew Märchy',
    // Bewusst ohne E-Mail und Telefon (Jana, 19.12.2026)
  },

  hero: {
    label: 'More of me',
    rollen: ['Business Psychology, HSLU', 'Leutnant und Zugführer', 'City Leader bei Noii', 'Entwickler der App Rhythm'], // [Q03][Q05][Q09][Q19]
    nutzen:
      'Ich verbinde Menschenverständnis mit Umsetzung: Business Psychology an der HSLU mit Schnitt 5.0, Events mit bis zu 100 Gästen und ein geführter Zug mit 40 Soldaten.', // [Q03][Q16][Q05][Q09]
    verfuegbar: 'Ab Februar/März 2027 zu 100 % verfügbar', // Jana 24.12.2026
    weiter: 'Dem roten Faden folgen',
    fuer: '', // im Firmenprofil automatisch «für <Firma>»
  },

  // Übersichtskarte (profil.ansicht = 'karte'): Beschreibung pro Baustein, `kurz` für das Handy
  kacheln: {
    // Ton: vom Interesse der Leserin oder des Lesers aus (Carnegie), mit einem Aufhänger fürs Gespräch statt
    // einer blossen Rubrik (Lowndes). Jeder Text löst ein, was der Bereich wirklich zeigt.
    titel: 'Was interessiert Sie?',
    einladung: 'Kachel antippen und hineinzoomen',
    einladungKurz: 'Kachel antippen',
    texte: {
      profil: 'Verstehen, was Menschen bewegt. Und etwas daraus machen.', // [Q41]
      erfahrung: 'Im Konzern wie vor 100 Gästen: Operations, Kundschaft und Führung.', // [Q05][Q09][Q11][Q18]
      projekte: 'Fünf Fragen zu Menschen und Marken. Und was daraus entstanden ist.', // [Q12]–[Q15][Q19]
      stimmen: 'Fragen Sie nicht mich. Fragen Sie die, die mit mir gearbeitet haben.',
      ausbildung: 'Psychologie für die Wirtschaft. Abschluss im Juli 2027.', // [Q03]
      skills: 'Womit aus Daten Antworten werden, in drei Sprachen.', // [Q03][Q19]
      mehr: 'Kochen, Berge, Motorrad: worüber wir beim Kaffee reden könnten.', // [Q01]
      kontakt: 'Was Sie sich vielleicht fragen, schon beantwortet.',
    },
    // Handy und niedrige Bildschirme: eine Zeile, damit das Motiv gross bleibt
    kurz: {
      profil: 'Was mich antreibt',
      erfahrung: 'Konzern, Events, Armee', // [Q05][Q09][Q11]
      projekte: 'Fünf Fragen, fünf Ideen',
      stimmen: 'Andere über mich',
      ausbildung: 'Business Psychology', // [Q03]
      skills: 'Aus Daten Antworten',
      mehr: 'Stoff für den Kaffee',
      kontakt: 'Ihre Fragen an mich',
    },
    // Was gross in der Kachel steht. Kompass, Erfahrung und Stimmen holen Text direkt aus ihrem Bereich.
    motive: {
      // Ausschnitte der Projektbilder: das erste gross, die anderen daneben. Reihenfolge von Jana, 28.12.2026
      projekte: [
        { bild: 'media/kacheln/fogs.webp', grund: '#14172b' }, // [Q13]
        { bild: 'media/kacheln/rhythm.webp', fuellen: true }, // [Q19]
        { bild: 'media/kacheln/experiment.webp', grund: '#fff' }, // [Q12]
      ],
      stimmen: 1, // Nummer in stimmen.liste, ab 0
      ausbildung: ['5.0', 'Schnitt an der HSLU'], // [Q16]
      skills: ['SPSS', 'Qualtrics', 'Excel', 'Miro', 'SAP', 'Swift'], // [Q03][Q19]
      mehr: ['media/mensch/see.webp', 'media/mensch/motorrad.webp', 'media/mensch/kochen.webp'],
      kontakt: ['Feb/März 2027', 'zu 100 % verfügbar'], // Jana 24.12.2026
    },
  },

  profil: {
    kopf: { nav: 'Kompass', titel: ['Was mich', 'antreibt'] },
    kernsatz: 'Modelle und Zahlen zeigen, was passiert. Die Psychologie erklärt, warum.', // [Q01][Q03]
    nordstern:
      'Ich möchte verstehen, was Menschen und Marken verbindet, daraus starke Erlebnisse und Partnerschaften entwickeln und damit wirtschaftlichen Erfolg schaffen.', // [Q02]
    // Ikigai aus der Auswertung vom 28.12.2026 [Q41]. Lohn, Familie und Schwächen gehören nicht auf die Seite.
    ikigai: [
      { feld: 'Was mich begeistert', kurz: 'Begeisterung', text: 'Verstehen, was Menschen bewegt, und daraus etwas Erlebbares machen: mit Marken, an Events, beim Sport und im Abenteuer.' },
      { feld: 'Was ich gut kann', kurz: 'Können', text: 'Menschen verstehen, die Perspektive wechseln, kritisch prüfen und auf allen Hierarchiestufen kommunizieren. Auch unter Zeitdruck.' },
      { feld: 'Was die Welt braucht', kurz: 'Was die Welt braucht', text: 'Authentische Markenerlebnisse, echte Begegnungen, gute Führung und Lösungen, die den Menschen unter dem Strich nützen.' },
      { feld: 'Wo ich Wert schaffe', kurz: 'Wert', text: 'Marken- und Kampagnenkonzepte, Consumer Insights, Customer Experience und Events. Erprobt an Events mit bis zu 100 Gästen, im Pitch für Swisstransplant und in der Markenstudie mit Merbag.' }, // [Q05][Q13][Q14]
    ],
    sweetSpot: 'Brand Strategy & Experience',
    staerke: '', // gestrichen (Jana 19.12.2026)
    weg: ['Brand Strategy', 'Brand Experience', 'Leadership'], // Jana 24.12.2026
    text: [
      'Ich studiere Business Psychology an der Hochschule Luzern, mit Major Markt- und Konsumentenpsychologie. Abschluss im Juli 2027, aktueller Schnitt 5.0.', // [Q03][Q16]
      'Was mich dabei interessiert, ist nicht die Theorie allein, sondern was sie mit Menschen und Marken macht: an einem Event mit 100 Gästen, am Empfang eines Autohauses oder in einer Kampagne für Swisstransplant.', // [Q05][Q18][Q13]
    ],
    frage: 'Was macht aus einem Produkt oder einer Dienstleistung eine echte Marke?', // Jana 19.12.2026
  },

  erfahrung: {
    kopf: { nav: 'Erfahrung', titel: ['Wo ich', 'gelernt habe'] },
    // Wie die Stationen zum Ikigai [Q41] und zu «Me in 3 words» passen (Jana 28.12.2026: auch Büro und Operations zeigen).
    // `wort` steht zusätzlich bei jeder Station.
    ikigai: {
      titel: 'So passt das zu meinem Ikigai',
      liste: [
        { wort: 'Verstehen', wo: 'AMAG, Batmaid', kurz: 'Kundschaft', text: 'Zuhören, Anliegen einschätzen, Beschwerden lösen: am Empfang und in der Customer Experience.', stationen: ['amag', 'batmaid', 'securitas'] }, // [Q18][Q06]
        { wort: 'Verbinden', wo: 'Mercer, AXIS', kurz: 'Office und Operations', text: 'Abläufe im Konzern am Laufen halten, vom Team in Warschau bis zur Geschäftsleitung.', stationen: ['mercer', 'axis'] }, // [Q11][Q07]
        { wort: 'Bewegen', wo: 'Noii, Armee', kurz: 'Events und Führung', text: 'Vor bis zu 100 Gästen moderieren und einen Zug mit 40 Soldaten führen.', stationen: ['noii', 'armee'] }, // [Q05][Q09]
      ],
    },
    // Zeiträume aus den Zeugnissen (Abschnitt 5 der Fakten). Reihenfolge: neueste zuerst, bei Überschneidung nach Nähe zum Kompass.
    stationen: [
      {
        id: 'noii',
        zeitraum: 'Nov 2024 – Mär 2026',
        firma: 'Noii Land AG, Zürich',
        rolle: 'City Leader, Offline-Dating-Events',
        kontext: 'Noii bringt Menschen offline zusammen, an Events in Zürich und Umgebung. Ich war vor Ort verantwortlich, nebenberuflich neben Studium und Job.', // [Q05]
        zahl: { wert: 100, label: 'Gäste an den grössten Events, die ich geleitet habe' }, // Korrektur Jana 21.12.2026
        punkte: [
          'Events operativ geleitet, vom Set-up bis zum Check-in',
          'Die Event Crew gebrieft und geführt',
          'Das Konzept vor den Gästen moderiert und erklärt',
          'Ansprechperson für Gäste, Crew und Locations',
          'Feedback der Gäste erhoben',
        ], // [Q05]
        hard: ['Event-Operations', 'Crew-Koordination', 'Moderation'],
        soft: ['Führung im Einsatz', 'Auftreten vor Publikum', 'Belastbarkeit'],
        zitat: { text: 'führte die Event Crew sicher, kompetent und kooperativ', von: 'Zeugnis Noii' }, // [Q05]
        denkweise: 'Ein Abend wirkt für die Gäste leicht, wenn Set-up und Briefing vorher sitzen.', // [Q04]
      },
      {
        id: 'mercer',
        zeitraum: 'Apr 2025 – Apr 2026',
        firma: 'Mercer Schweiz AG, Zürich',
        rolle: 'HR Operations Working Student, 40 %',
        kontext: 'Mercer gehört zu Marsh, einem internationalen Beratungskonzern. Ich arbeitete im HR-Operations-Team und lernte, wie ein Konzern intern kommuniziert.', // [Q11]
        zahl: { wert: 5, label: 'Marsh-Gesellschaften, deren Personal ich mit dem Team in Warschau betreute' }, // [Q11]
        punkte: [
          'Mit internen Stakeholdern bis auf CEO-Ebene kommuniziert',
          'Ein internes Event evaluiert',
          'Mit dem Team in Warschau über Länder hinweg zusammengearbeitet',
          'Arbeitszeugnisse vorbereitet, Verträge und Vertragsänderungen versandt',
          'Personaldossiers gepflegt, in Workday',
        ], // [Q11][Q02][Q03]
        hard: ['Workday', 'Vertrags- und Dokumentenprozesse', 'Zusammenarbeit über Länder'],
        soft: ['Kommunikation auf allen Hierarchiestufen', 'Diskretion', 'Resilienz'],
        zitat: { text: 'conduct towards his line managers, colleagues and clients was always exemplary and loyal', von: 'Zeugnis Mercer' }, // [Q11]
        denkweise: 'Im Konzern zählt beides: der richtige Ton auf jeder Stufe und Unterlagen, auf die man sich verlassen kann.',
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
        hard: ['SAP', 'Kundenprozesse im Autohandel', 'Anliegen einschätzen und weiterleiten'],
        soft: ['Erster Eindruck', 'Schnelle Auffassungsgabe', 'Flexibilität'],
        zitat: { text: 'Seine Leistungen übertrafen unsere Erwartungen.', von: 'Zeugnis Academic Work' }, // [Q18]
        denkweise: 'Brand Experience beginnt am Empfang: zuhören, das Anliegen verstehen, an die richtige Stelle bringen.',
      },
      {
        id: 'batmaid',
        zeitraum: 'Feb – Jul 2024',
        firma: 'Batmaid (Batgroup SA), Zürich',
        rolle: 'Customer Experience Assistant, Praktikum, 100 %', // Pensum: Jana 19.12.2026
        kontext: 'Batmaid vermittelt Reinigungskräfte. Ich betreute Kundinnen und Kunden in der ganzen Deutschschweiz.', // [Q06]
        zahl: { wert: 6, label: 'Monate Customer Experience für die ganze Deutschschweiz' }, // [Q06]
        punkte: [
          'Neukunden gewonnen und verlorene Kundschaft zurückgewonnen',
          'Beschwerden gelöst',
          'Datenbank und CRM verwaltet',
          'Kommunikationsprozesse und das Verkaufsmanagement verbessert',
        ], // [Q06]
        hard: ['CRM', 'Neukunden- und Rückgewinnung', 'Prozessoptimierung'],
        soft: ['Psychologisches Geschick', 'Ruhe', 'Organisation'],
        zitat: { text: 'ruhige, äusserst organisierte und kommunikativ exzellente Arbeitsweise', von: 'Zeugnis Batmaid' }, // [Q06]
        denkweise: 'Gut gelöst, hält eine Beschwerde die Kundin und zeigt, welcher Ablauf besser werden muss.',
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
        hard: ['Präsentationen und Factsheets', 'Marketing im Premium-Umfeld', 'Event-Support'],
        soft: ['Verantwortungsbewusstsein', 'Überblick unter Druck', 'Teamorientierung'],
        zitat: { text: 'behielt auch in stressigen Situationen stets den Überblick mit seiner ruhigen Art', von: 'Zeugnis AXIS Aviation' }, // [Q07]
        denkweise: 'Premium zeigt sich im Detail, vom Factsheet bis zum internen Event.',
      },
      {
        id: 'securitas',
        zeitraum: 'Mär – Dez 2023',
        firma: 'Securitas AG, Zürich',
        rolle: 'Mitarbeiter Sicherheitsdienst öffentlicher Verkehr, 20 %', // Pensum: Jana 19.12.2026
        kontext: 'Unterwegs in Zügen und Bahnhöfen, wo Situationen schnell kippen können.', // [Q08]
        zahl: { wert: 4, label: 'Lehrgänge: Einsatz, Publikum, Sicherheit, Aufsichtsdienst ÖV' }, // [Q08]
        punkte: ['Auf Patrouillen Konflikte deeskaliert', 'Mit Blaulichtorganisationen zusammengearbeitet'], // [Q08]
        hard: ['Deeskalation', 'Einsätze mit Blaulichtorganisationen', 'Vier Sicherheitslehrgänge'],
        soft: ['Klare Kommunikation', 'Ruhe in dynamischen Situationen', 'Gewissenhaftigkeit'],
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
        bilder: [{ src: 'media/projekte/merbag-prisma.webp', masse: [895, 675], alt: 'Brand Identity Prism mit sechs Facetten, eigene Darstellung aus der Vorstudie', text: 'Das Raster der Arbeit: das Brand Identity Prism, eigene Darstellung aus der Vorstudie.' }],
        art: 'Bachelorarbeit · bis Jun 2027',
        titel: 'A Brand Behind a Brand',
        untertitel: 'Wie Kundinnen und Kunden einen Schweizer Autohändler neben seinem Hersteller wahrnehmen',
        text: 'Meine Bachelorarbeit. Den Praxispartner Merbag habe ich selbst gewonnen.', // [Q01]
        fall: [
          ['Ziel', 'Herausfinden, ob Kundinnen und Kunden ihre Erfahrungen dem Namen Merbag zuordnen und ob ihr Bild zum angestrebten Markenbild passt. Merbag tritt seit Februar 2022 als eigene Marke auf und will in Europa wachsen.'],
          ['Vorgehen', 'Quantitative Befragung von Kundinnen und Kunden aus dem CRM, ausgewertet entlang der sechs Facetten des Brand Identity Prism von Kapferer. Geplant sind mindestens 136 auswertbare Fragebögen, angestrebt rund 500.'],
          ['Ergebnis', 'Die Vorstudie ist seit Dezember 2026 abgegeben. Sie zeigt eine echte Forschungslücke: Zu einer Händlermarke neben einer einzigen Prestige-Herstellermarke gibt es bisher keine Studie.'],
          ['Praxisnutzen', 'Bis Juni 2027 entsteht ein Facettenprofil mit höchstens fünf Handlungsfeldern. Merbag sieht damit, wo Selbstbild und Kundenbild auseinandergehen, und kann die eigene Marke gezielt schärfen.'],
        ], // [Q14]
        details: [],
        hard: ['Markenforschung', 'Fragebogendesign', 'Statistik'],
        soft: ['Eigeninitiative', 'Partner gewinnen', 'Ausdauer'],
        denkweise: 'Eine Marke ist das, was im Kopf der Kundschaft ankommt, nicht das, was im Leitbild steht.',
      },
      {
        id: 'lifesaver',
        bilder: [{ src: 'media/projekte/lifesaver-claim.webp', masse: [887, 497], alt: 'Claim der Kampagne: Organspende? Frag die FOGS.', text: 'Der Claim der Kampagne für Swisstransplant.' }, { src: 'media/projekte/lifesaver-wirkprinzipien.webp', masse: [885, 502], alt: 'Folie: Sieben Wirkprinzipien, jedes in einem konkreten Baustein', text: 'Sieben Wirkprinzipien der Werbepsychologie, jedes in einem Baustein.' }],
        art: 'Werbepsychologie · Teamprojekt',
        titel: 'LIFE SAVER',
        untertitel: 'Ein Werbepitch für Swisstransplant',
        text: 'Im Team «InformationLab» entwickelt. Pitch im Januar 2027.', // [Q13]
        fall: [
          ['Ziel', 'Junge Fachpersonen in Spitälern gewinnen. 2025 wurde bei 382 von 1’116 möglichen Spenderinnen und Spendern die Spende nicht geprüft. Die Evaluationsrate soll von 66 % auf mindestens 80 % steigen.'],
          ['Vorgehen', 'Zielgruppe und Hürden im Team analysiert. Die Einsicht: Es fehlt nicht an Wissen, sondern an der Sicherheit, die Fachpersonen anrufen zu dürfen. Darauf baut eine Kampagne entlang von 7 Wirkprinzipien der Werbepsychologie.'],
          ['Ergebnis', 'Der Claim «Organspende? Frag die FOGS.» und eine einzige Handlung: den Life-Saver-Kontakt speichern. Dazu Reels, Screens, Telefon-Kleber, Messenger-Seeding, Medfluencer und ein Gastvortrag, in drei Paketen von CHF 33’180 bis 52’640.'],
          ['Praxisnutzen', 'Swisstransplant kann die Kampagne zuerst als Pilot in 2–3 Spitälern testen und danach ausrollen. Der Pitch findet im Januar 2027 statt.'],
        ], // [Q13]
        details: [],
        hard: ['Insight-Arbeit', 'Kampagnenkonzept', 'Kanalplanung'],
        soft: ['Teamarbeit', 'Pitchen', 'Empathie für die Zielgruppe'],
        denkweise: 'Erst die echte Hürde finden, dann eine einzige, einfache Handlung verlangen.',
      },
      {
        id: 'sincerity',
        bilder: [{ src: 'media/projekte/sincerity-interaktion.webp', masse: [726, 344], alt: 'Interaktionsdiagramm: Arbeitgebermarke und Produktmarke wirken zusammen', text: 'Das Hauptergebnis aus dem Poster: Beide Marken wirken, zusammen stärker.' }],
        art: 'Statistik · Online-Experiment im Team',
        titel: 'Brand Sincerity',
        untertitel: 'Steigt die Bewerbungsabsicht, wenn Produkt- und Arbeitgebermarke gleich aufrichtig wirken?',
        text: 'Teamprojekt im Modul Statistik.', // [Q12]
        fall: [
          ['Ziel', 'Prüfen, ob die Bewerbungsabsicht steigt, wenn Produktmarke und Arbeitgebermarke gleich aufrichtig wirken.'],
          ['Vorgehen', 'Online-Experiment im Team mit einer fiktiven Firma und ihrem Traineeprogramm. Design 2 × 2 × 2: Aufrichtigkeit der Produkte und des Arbeitgebers, Branche als Kontrolle, also 8 Varianten. Erhoben mit SoSci Survey (N = 133), ausgewertet mit zweifaktorieller ANOVA.'],
          ['Ergebnis', 'Die aufrichtige Arbeitgebermarke wirkt sehr stark (ηp² = .77), die Produktmarke mittel (ηp² = .28). Zusammen wirken sie stärker als einzeln (Interaktion p = .007). Das Modell erklärt 79 % der Varianz.'],
          ['Praxisnutzen', 'Marketing und HR sollten ihre Marken abstimmen. Wer gute Produkte hat, gewinnt mit einer glaubwürdigen Arbeitgebermarke zusätzlich Bewerbende.'],
        ], // [Q12]
        details: [],
        hard: ['Experimentdesign', 'ANOVA', 'SoSci Survey'],
        soft: ['Analytisches Denken', 'Teamarbeit', 'Sorgfalt'],
        denkweise: 'Produkt- und Arbeitgebermarke wirken zusammen stärker, also gehören sie aufeinander abgestimmt.',
      },
      {
        id: 'rhythm',
        bilder: [{ src: 'media/projekte/rhythm-alltag.webp', masse: [1400, 1121], alt: 'Drei Screens der App Rhythm: Heute, Kalender und Treffen-Vorschlag', text: 'Rhythm im Alltag: die Startseite, der Kalender und ein Vorschlag für ein Treffen.' }],
        art: 'Eigenes Projekt · seit Nov 2026',
        titel: 'Rhythm',
        untertitel: '«Deine Ziele und deine Menschen, in deinem Rhythmus.»',
        text: 'Mein privates Projekt zu zwei Fragen: Wie nehmen Menschen etwas wahr, und wie entscheiden sie? Daraus entsteht eine iPhone-App für Freundschaften, Ziele und Termine, die ich mit KI (Claude) programmiere.', // [Q19][Q03]
        fall: [
          ['Ziel', 'Wissen über Wahrnehmung und Entscheidungen in etwas Brauchbares übersetzen: eine App, die hilft, Freundschaften und private Ziele zu pflegen, ohne Druck und ohne schlechtes Gewissen.'],
          ['Vorgehen', 'Jede Funktion ist psychologisch begründet. Wahrnehmung: Die Farbe geht von Grün bis Orange, nie Rot. Entscheidung: Die App schlägt höchstens zwei Treffen pro Woche in freien Zeiten vor, entscheiden und schreiben tut man selbst («Die Worte bleiben deine»). Ziele laufen über WOOP und einen Plan in drei Schritten. Umgesetzt mit KI in Swift, ohne Server und ohne Konto.'],
          ['Ergebnis', 'Die App ist in Phase 2 mit Tagesplan und Vorschlagszeiten im Kalender und wurde mit 3 Testpersonen geprüft.'],
          ['Praxisnutzen', 'Rhythm zeigt, wie Verhaltensdesign ohne Druck funktioniert: höchstens 5 Erinnerungen pro Tag, und wenn sie oft weggewischt werden, wird die App leiser und sagt das offen. Die Daten bleiben auf dem iPhone.'],
        ], // [Q19][Q03]
        details: [],
        hard: ['Arbeiten mit KI', 'Swift und SwiftUI', 'Verhaltensdesign'],
        soft: ['Neugier', 'Durchhaltewille', 'Nutzerfokus'],
        denkweise: 'Wahrnehmung und Entscheidungen beschäftigen mich auch privat. Mit KI baue ich daraus selbst eine App.', // Jana 28.12.2026
      },
      {
        id: 'medienwetter',
        bilder: [{ src: 'media/projekte/medienwetter-ablauf.webp', masse: [1040, 585], alt: 'Drei Handy-Screens: erkennen, empfehlen, bestätigen', text: 'Der Ablauf in der App aus Sicht einer Nutzerin.' }],
        art: 'Medienpsychologie · Teamprojekt',
        titel: 'Medienwetter',
        untertitel: 'Ein App-Konzept gegen Doomscrolling',
        text: 'Teamprojekt im Modul Medienpsychologie, zu fünft.', // [Q15]
        fall: [
          ['Ziel', 'Doomscrolling bei 18- bis 30-Jährigen unterbrechen, ohne Verbote.'],
          ['Vorgehen', 'Im Team ein App-Konzept auf Basis von Instant Gratification und Mood Management entwickelt. Die App erkennt den Impuls, zeigt die Stimmung als «Wetter» in fünf Wetterlagen und schlägt eine Pause oder einen Medienwechsel vor.'],
          ['Ergebnis', 'Ein Konzept mit 7 Funktionen und ein Studiendesign über 6 Wochen: personalisiert gegen nicht personalisiert, mit 56 Personen pro Gruppe, berechnet mit G*Power.'],
          ['Praxisnutzen', 'Die Studie prüft, ob personalisierte Empfehlungen besser helfen. Das Prinzip passt zu jeder App, die mit dem Impuls arbeiten will statt dagegen.'],
        ], // [Q15]
        details: [],
        hard: ['Medienpsychologie', 'Konzeption', 'Studiendesign'],
        soft: ['Teamarbeit', 'Kreativität', 'Perspektivenwechsel'],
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
      { zitat: 'sehr hohe Belastbarkeit und Einsatzbereitschaft', von: 'Noii' },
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
    sprachen: ['Deutsch, Muttersprache', 'Englisch, Muttersprache', 'Französisch, Konversation'], // [Q03]
    zitat: { text: 'Neue Tools lerne ich, indem ich sie benutze.', von: 'Andrew' }, // [Q04]
  },

  mehr: {
    kopf: { nav: 'Mensch', titel: ['Mehr', 'von mir'] },
    zitat: 'Wie halb Zürich, habe ich während Covid mit Kochen angefangen. Anders als halb Zürich, habe ich nie aufgehört.', // [Q04]
    interessen: ['Kochen', 'Wandern', 'Laufen', 'Motorrad', 'Bouldern', 'Formel 1', 'Strong Viking 2027'], // [Q01][Q03]
    inspiration: 'Ich folge Rory Sutherland und höre den Podcast «The Nudge».', // [Q01]
    // Fotos und Videos von Jana (19.12.2026). Videos ohne Ton, damit keine fremde Musik mitläuft.
    galerie: [
      { typ: 'video', src: 'media/mensch/gross-aubrig.mp4', poster: 'media/mensch/gross-aubrig-poster.jpg', text: 'Gross Aubrig: Anfahrt, Aufstieg in der Nacht und danach' },
      { typ: 'bild', src: 'media/mensch/motorrad.webp', masse: [750, 1000], text: 'Mit dem Motorrad über die Pässe' },
      { typ: 'bild', src: 'media/mensch/befehl.webp', masse: [360, 520], text: 'Armee: Befehlsausgabe im Gelände' },
      { typ: 'bild', src: 'media/mensch/wasserfall.webp', masse: [750, 1000], text: 'Draussen, bei jedem Wetter' },
      { typ: 'bild', src: 'media/mensch/helikopter.webp', masse: [480, 640], text: 'Armee: Übung mit dem Helikopter' },
      { typ: 'video', src: 'media/mensch/walenstadt.mp4', poster: 'media/mensch/walenstadt-poster.jpg', text: 'Wandern mit Freunden ab Walenstadt' },
      { typ: 'bild', src: 'media/mensch/schlucht.webp', masse: [750, 1000], text: 'Abseits der markierten Wege' },
      { typ: 'bild', src: 'media/mensch/bouldern.webp', masse: [296, 520], text: 'Bouldern' },
      { typ: 'bild', src: 'media/mensch/see.webp', masse: [936, 1000], text: 'Sommer am Bergsee' },
      { typ: 'bild', src: 'media/mensch/kochen.webp', masse: [750, 1000], text: 'Kochen mit Freunden' },
      { typ: 'video', src: 'media/mensch/training.mp4', poster: 'media/mensch/training-poster.jpg', text: 'Training an der frischen Luft' },
      { typ: 'bild', src: 'media/mensch/helm.webp', masse: [667, 1000], text: 'Bereit für die nächste Fahrt' },
    ],
  },

  kontakt: {
    kopf: { nav: 'Kontakt', titel: ['Lassen Sie uns', 'reden'] },
    fragenTitel: 'Was Sie sich vielleicht fragen',
    fragen: [
      ['Ab wann und wie viel?', 'Ab Februar/März 2027 zu 100 %. Im Februar gibt es eine Blockwoche, die Bachelorarbeit schreibe ich abends und am Wochenende.'], // Jana 24.12.2026
      ['Warum von der Uni an die HSLU?', 'Weil ich angewandt arbeiten will: mit echten Partnern wie Merbag oder Swisstransplant statt nur mit Theorie.'], // [Q01][Q13][Q14]
      ['Wie arbeitet Andrew im Team?', '33 Gruppenprojekte im Studium. Academic Work schreibt im Zeugnis von einer «eigenständigen, aufgeschlossenen und teamfähigen Arbeitsweise».'], // [Q01][Q18]
    ],
    frage: 'Wo würde ein psychologischer Blick in Ihrem Team am meisten bewirken?',
    text: 'Ich freue mich auf ein Gespräch. Meine Kontaktdaten finden Sie in der Bewerbung.',
    // Peak-End: Das Ende bündelt die Höhepunkte und gibt den Faden an die Leserin oder den Leser weiter
    schluss: {
      label: 'Das Ende vom roten Faden',
      satz: 'Hier endet mein Faden. Die nächste Station könnte Ihr Team sein.',
      hoehepunkte: [
        ['100', 'Gäste an Events geleitet'], // Korrektur Jana 21.12.2026
        ['40', 'Soldaten als Zugführer geführt'], // [Q09]
        ['5.0', 'Notenschnitt an der HSLU'], // [Q16]
      ],
    },
  },

  fussband: 'Modelle zeigen, was passiert. Ein Gespräch zeigt, wer dahinter steht.',
};

export default andrew;
