/*
=============================================================================
파일명: de.ts
경로: apps/src/i18n/de.ts
목적: 공식 사이트의 독일어 문구를 관리함
작성자: AI전략팀
작성일: 2026-12-25
수정일: 2026-12-27
=============================================================================
*/
import type { Messages } from './ko';

export const de: Messages = {
  nav: {
    breadcrumb: 'Brotkrumennavigation',
    home: 'Startseite',
    brand: 'Artiordex',
    title: 'Artiordex | KI für Daten und Arbeitsabläufe',
    skip: 'Zum Inhalt springen',
    main: 'Hauptnavigation',
    language: 'Sprache wählen',
    contact: 'Kontakt',
    close: 'Menü schließen',
    open: 'Menü öffnen',
    all: 'Alle Seiten',
    submenu: (label: string) => `Untermenü für ${label}`,
  },
  areas: {
    data: {
      title: 'Datenerfassung und -verwaltung',
      description:
        'Sammeln Sie Webseiten und Anhänge nach Quelle. Vereinheitlichen Sie Spaltennamen und Formate und verknüpfen Sie Projekte mit den zuständigen Organisationen.',
      example:
        'Fassen Sie Förderprogramme verschiedener Stellen in einer Tabelle zusammen und öffnen Sie die jeweilige Ausschreibung direkt über den Link.',
    },
    quality: {
      title: 'Datenqualität',
      description:
        'Gleichen Sie extrahierte Tabellen und Zahlen mit dem Original ab. Über öffentliche APIs und interne Tools sehen Sie Abweichungen und die zugehörigen Fundstellen.',
      example:
        'Weichen die Fristen in der Ausschreibung und im Anhang voneinander ab, können Sie die betreffende Seite und Tabellenzeile direkt prüfen.',
    },
    automation: {
      title: 'KI-Automatisierung',
      description:
        'Erstellen Sie aus geprüften Quellen Entwürfe und Zeitleisten für Videos. Gliedern Sie wiederkehrende Aufgaben in Schritte und dokumentieren Sie Prüfungen und Freigaben.',
      example:
        'Übernehmen Sie die Antragsvoraussetzungen in den Geschäftsplan und leiten Sie unzureichend belegte Budgetposten zur Prüfung weiter.',
    },
  },
  pages: {
    solutions: 'Lösungen',
    solutionsIntro: 'Finden Sie für jeden Arbeitsschritt die passende KI-Software von Artiordex.',
    catalog: 'Alle Lösungen',
    useCase: 'Praxisbeispiel',
    business: 'Bereiche',
    businessIntro: 'Wir erfassen und prüfen Informationen für den Arbeitsalltag.',
    technology: 'Technologie',
    technologyIntro:
      'Erfahren Sie, wie Belege vom Original bis zum fertigen Dokument nachvollziehbar bleiben.',
    analysis: 'Dokumentenanalyse',
    verification: 'Datenprüfung',
    agents: 'KI-Agenten',
    company: 'Über uns',
    companyIntro: 'Wir entwickeln KI-Software für Dokumente und Daten in Unternehmen.',
    overview: 'Überblick',
    principles: 'Grundsätze',
    identity: 'Unsere Marke',
    news: 'Aktuelles',
    newsIntro: 'Neuigkeiten und Geschichten rund um Artiordex.',
    updates: 'Unternehmensnews',
    guides: 'Anleitungen',
    contactIntro:
      'Sprechen Sie mit uns über den Einsatz unserer Software oder eine technische Zusammenarbeit.',
    email: 'E-Mail-Kontakt',
    faq: 'FAQ',
  },
  home: {
    explore: 'Direkt zu den Produkten',
    news: 'Neues von Artiordex',
    allNews: 'Alle Beiträge',
  },
  hero: {
    collect: {
      label: 'Daten',
      title: 'Viele Quellen,',
      accent: 'ein Entwurf',
      detail:
        'Artiordex bündelt Informationen aus dem Web und Ihren Dokumenten in einem KI-Entwurf mit Quellenangaben.',
      action: 'Produkte',
    },
    automate: {
      label: 'Abläufe',
      title: 'Die KI prüft.',
      accent: 'Sie entscheiden.',
      detail:
        'Die KI vergleicht Dokumente und markiert Unterschiede. Ihr Team konzentriert sich auf die Entscheidungen.',
      action: 'Automatisieren',
    },
    connect: {
      label: 'Tools',
      title: 'Ihre Tools,',
      accent: 'gut vernetzt',
      detail: 'Verbinden Sie die Tools für Recherche, Prüfung und Texterstellung so, wie Ihr Team arbeitet.',
      action: 'Technologie',
    },
    name: 'Artiordex im Überblick',
    carousel: 'Karussell',
    example: 'Beispiel',
    choose: 'Folie wählen',
    previous: 'Vorherige Folie',
    play: 'Wiedergabe starten',
    pause: 'Wiedergabe anhalten',
    next: 'Nächste Folie',
  },
  products: {
    featured: 'Produktauswahl',
    filter: 'Nach Einsatzbereich filtern',
    all: 'Alle',
    inquiry: (name: string) => `Anfrage zu ${name}`,
    close: 'Details schließen',
    input: 'Eingaben',
    output: 'Ergebnis',
    example: 'Beispiel',
    contact: 'Anfragen',
    kpick: {
      category: 'Webrecherche',
      description:
        'Erfassen Sie Ausschreibungen und Berichte aus dem Web. Text und Anhänge werden mit der ursprünglichen URL gespeichert, damit Sie die Quelle wiederfinden.',
      input: 'Öffentliche URLs und Suchkriterien',
      output: 'Seitentext, Anhänge und Quell-URLs',
      example: 'Speichern Sie eine Ausschreibung zusammen mit dem Antragsformular.',
    },
    kdq: {
      category: 'Datenprüfung',
      description:
        'Vergleichen Sie extrahierte Werte und Tabellenstrukturen mit dem Original. Zu jedem markierten Eintrag finden Sie die passende Seite und Zeile.',
      input: 'Originale, extrahierte Tabellen und Texte',
      output: 'Prüfergebnisse mit Fundstellen',
      example:
        'Markieren Sie Abweichungen zwischen den Fristen in der Ausschreibung und der beigefügten Tabelle.',
    },
    kdoc: {
      category: 'Texterstellung und Prüfung',
      description:
        'Erstellen Sie einen Entwurf aus geprüften Quellen in Ihrer Vorlage. Prüfen Sie die Belege für jeden Absatz und überarbeiten Sie offene Stellen.',
      input: 'Vorlagen, Quellen und Prüfpunkte',
      output: 'Bearbeitbarer Entwurf mit Quellenangaben',
      example:
        'Belegen Sie im Geschäftsplan die Antragsvoraussetzungen und markieren Sie offene Budgetfragen.',
    },
    kdata: {
      category: 'Datenaufbereitung',
      description:
        'Prüfen Sie Spaltennamen und Datenformate mehrerer Dateien und vereinheitlichen Sie diese vor der Analyse.',
      output: 'Bereinigte Daten und Prüfbericht',
      example: 'Vereinheitlichen Sie Spaltennamen und Datumsformate in Monatsberichten.',
    },
    kgraph: {
      category: 'Öffentliche Daten erkunden',
      description:
        'Erkunden Sie Zusammenhänge zwischen Behörden, Förderprogrammen und öffentlichen Daten. Finden Sie über ein Thema weitere Quellen zum selben Projekt.',
      input: 'Datenkataloge, Behörden und Programme',
      output: 'Verknüpfungen zwischen Stellen, Themen und Daten',
      example: 'Finden Sie Statistiken, die von der zuständigen Förderstelle veröffentlicht wurden.',
    },
    kmcp: {
      category: 'APIs und Tools verbinden',
      description:
        'Verbinden Sie öffentliche APIs mit lokalen Tools. Legen Sie pro Projekt fest, welche Tools verfügbar sind, und prüfen Sie die Antworten.',
      input: 'Öffentliche APIs und MCP-Tools',
      output: 'Aufrufverlauf und Antworten',
      example:
        'Rufen Sie eine für das Projekt freigegebene Schnittstelle für öffentliche Daten auf und prüfen Sie die Antwort.',
    },
    kflow: {
      category: 'Workflows und KI-Agenten',
      description:
        'Teilen Sie wiederkehrende Arbeiten in Schritte auf und weisen Sie diese KI-Agenten und Personen zu. Halten Sie Ergebnisse, Prüfungen und Freigaben fest.',
      input: 'Arbeitsschritte, Zuständigkeiten und Prüfkriterien',
      output: 'Ablauf und Prüfergebnisse je Schritt',
      example:
        'Lassen Sie den Entwurf nach der Recherche unabhängig prüfen, bevor Sie ihn zur Freigabe einreichen.',
    },
    kmotion: {
      category: 'Videoproduktion und Schnitt',
      description:
        'Unterteilen Sie das Skript in Szenen und ordnen Sie passendes Bildmaterial zu. Dauer und Reihenfolge lassen sich im Videoprojekt bearbeiten.',
      input: 'Skript, Bildmaterial und Storyboard',
      output: 'Bearbeitbare Videozeitleiste',
      example: 'Ordnen Sie Bildschirmaufnahmen passend zum Skript einer Produktvorstellung an.',
    },
  },
  workflow: {
    eligible: 'Berechtigt',
    age: 'Firmen bis 3 Jahre',
    page: 'Aufruf, S. 3',
    period: 'Frist',
    dates: '1. bis 31. Mai',
    row: 'Anhang, Z. 2',
    budget: 'Budget',
    pending: 'Vorgaben klären',
    review: 'Prüfen',
    notice: 'Gründungsförderung',
    attached: 'Ausschreibung und Anhänge',
    pdf: 'Förderaufruf',
    sheet: 'Fristen und Unterlagen',
    form: 'Vorlage für den Geschäftsplan',
    results: 'Antragsprüfung',
    verified: '2 bestätigt · 1 offen',
    draft: 'Geschäftsplanentwurf',
    overview: 'Überblick und Voraussetzungen',
    applicants: 'Unternehmen, die höchstens drei Jahre alt sind',
    timing: ' können vom 1. bis 31. Mai einen Antrag stellen.',
    checkBudget: 'Vor dem Ausfüllen die Budgetvorgaben prüfen',
    collect: 'Sammeln',
    collectDetails: 'Speichern Sie Ausschreibung, Zeitplan und Vorlage zusammen mit der Quell-URL.',
    verify: 'Prüfen',
    verifyDetails:
      'Prüfen Sie Berechtigung und Fristen am Original. Markieren Sie die Budgetvorgaben als offen.',
    write: 'Entwerfen',
    writeDetails:
      'Versehen Sie beide geprüften Angaben mit Quellen und halten Sie fest, was vor der Budgetplanung zu klären ist.',
    titleStart: 'Vom Förderaufruf',
    titleEnd: 'zum Geschäftsplan',
    steps: 'Arbeitsschritte',
    sample: 'Fiktives Beispiel',
  },
  company: {
    areas: 'Einsatzbereiche',
    more: 'Mehr erfahren',
    related: 'Passende Lösungen',
    source: 'Quellen sichern',
    sourceText:
      'Wir speichern die ursprüngliche URL mit jeder Datei und vermerken für jeden Wert die genaue Fundstelle.',
    compare: 'Abweichungen zeigen',
    compareText: 'Weichen Werte voneinander ab, zeigen wir die fragliche Angabe neben dem Original.',
    control: 'Menschen entscheiden',
    controlText:
      'Die KI erstellt den Entwurf. Menschen prüfen die Belege und geben ihre Anmerkungen und Freigaben weiter.',
    title: 'Von der Quelle bis zum fertigen Dokument',
    mission:
      'Artiordex entwickelt KI-Tools, die Teams bei der Recherche, der Prüfung von Zahlen und dem Verfassen von Dokumenten unterstützen.',
    purpose:
      'Auch eine einzelne Zahl hat eine Quelle. Wer einen Entwurf übernimmt, kann nachvollziehen, woher die Zahl stammt und wie sie geprüft wurde.',
    business: 'Unsere Einsatzbereiche',
    owl: 'Unser Eulensymbol vereint blaues Gefieder, einen weißen Flügel und zwei markante Augen.',
    brand: 'Zum Markenbeitrag',
  },
  technology: {
    analysis:
      'Wir erkennen Zeilen, Spalten und die Reihenfolge der Absätze. Jeder extrahierte Wert bleibt mit seiner Seite und Position verknüpft.',
    analysisExample:
      'Für jede Antragsvoraussetzung wird die Textstelle in der Ausschreibung oder die Zeile im Anhang festgehalten.',
    verification:
      'Wir vergleichen Werte und Formate über mehrere Dokumente hinweg. So beginnt die Prüfung direkt bei den Abweichungen.',
    verificationExample:
      'Ist das Budget in einem Dokument in Won und im anderen in Tausend Won angegeben, sehen Sie beide Angaben nebeneinander.',
    agents:
      'Überlassen Sie Recherche und Entwurf den KI-Agenten. Die Prüfung und Freigabe bleiben beim zuständigen Team.',
    agentsExample: 'Einträge im Geschäftsplan ohne Quellenangabe gehen zur Prüfung an die zuständige Person.',
    stop: 'Animation anhalten',
    play: 'Animation starten',
    example: 'Zum Praxisbeispiel',
  },
  news: {
    siteTitle: 'Neue Website mit Lösungen nach Einsatzbereich',
    siteIntro:
      'Unsere Website zeigt drei Einsatzbereiche von Artiordex. Dazu gehören die Erfassung und Verwaltung von Daten, die Prüfung der Datenqualität und die Automatisierung mit KI.',
    siteDetails:
      'Wählen Sie unter „Lösungen“ einen Bereich. Bei jedem Produkt finden Sie Eingaben, Ergebnisse und ein konkretes Beispiel.',
    solutions: 'Lösungen ansehen',
    owlTitle: 'Die Eule von Artiordex stellt sich vor',
    owlIntro:
      'Die Eule ist das Symbol unserer Website. Sie finden sie links oben auf der Seite und im Tab Ihres Browsers.',
    owlDetails:
      'Das Gefieder wechselt von Dunkelblau zu Hellblau. Die Augen und der Flügel sind weiß. Die weiße Füllung hebt den Flügel auch auf dunklem Hintergrund hervor.',
    identity: 'Zur Marke',
    update: 'Nachricht',
    guide: 'Anleitung',
    back: 'Alle Nachrichten',
  },
  grant: {
    title: 'In drei Schritten vom Förderaufruf zum ersten Entwurf',
    first:
      'Ausgangspunkt ist ein fiktives Förderprogramm für junge Unternehmen. Speichern Sie mit Kpick den Aufruf, den Zeitplan und die Vorlage für den Geschäftsplan samt Quell-URL.',
    second:
      'Prüfen Sie mit KDQ auf Seite drei die Antragsberechtigung und in der zweiten Zeile des Anhangs die Frist. Lassen Sie die Budgetfrage offen, bis die Vorgaben vorliegen.',
    third:
      'Übertragen Sie die geprüften Voraussetzungen mit Kdoc in den Geschäftsplan. Über die nummerierten Verweise gelangen Sie zu den Belegen.',
    action: 'Beispiel ausprobieren',
  },
  contact: {
    title: 'Was möchten Sie automatisieren?',
    description:
      'Erzählen Sie uns von den wiederkehrenden Aufgaben Ihres Teams. Gemeinsam finden wir einen guten Einstieg.',
    action: 'Kontakt aufnehmen',
    choose: 'Welches Produkt passt zu uns?',
    chooseAnswer:
      'Nennen Sie uns die Dateiformate, die wiederkehrende Aufgabe und das gewünschte Ergebnis. Vielleicht möchten Sie aus PDF-Ausschreibungen die Voraussetzungen in eine Tabelle übernehmen.',
    files: 'Muss ich die Originaldateien mitschicken?',
    filesAnswer:
      'Für die erste Anfrage reichen Dateiformate und eine kurze Aufgabenbeschreibung. Bitte senden Sie keine vertraulichen Unterlagen oder personenbezogenen Daten.',
    together: 'Wie arbeiten die Lösungen zusammen?',
    togetherAnswer:
      'Das Beispiel unter „Lösungen“ zeigt, wie Sie mit Kpick Ausschreibungen erfassen, mit KDQ Angaben prüfen und mit Kdoc einen Entwurf erstellen.',
    instructions: 'Bitte nennen Sie Ihre Organisation, die Aufgabe und das gewünschte Ergebnis.',
    copy: 'E-Mail-Adresse kopieren',
    copied: 'Adresse kopiert',
    copyManually: 'Bitte die Adresse oben markieren und kopieren',
    faq: 'Häufige Fragen',
    example: 'Beispiel ansehen',
  },
  footer: {
    links: 'Fußnavigation',
    quick: 'Schnellzugriff',
    top: 'Nach oben',
    rights: 'Alle Rechte vorbehalten.',
  },
  meta: {
    description:
      'Artiordex entwickelt KI-Software für Webrecherche, Datenprüfung und die Erstellung von Dokumenten.',
  },
  insights: {
    title: 'Einblicke',
    description: 'Praxisbeispiele für die Datenprüfung und einfachere Arbeitsabläufe.',
    all: 'Alle Einblicke',
    checks: 'Datenprüfung',
    workflows: 'Automatisierung',
  },
  units: {
    title: 'Ein Budget, zwei Zahlen?',
    first:
      'Im Ausschreibungstext stehen 3.000.000 Won, in der Tabelle nur 3.000. Prüfen Sie vor einer Änderung die Einheit über der Tabelle.',
    second:
      'Ist die Einheit „Tausend Won“, stimmen die Beträge überein. Multiplizieren Sie 3.000 in einer eigenen Spalte mit 1.000. Bewahren Sie Originalwert und Einheit für die Nachprüfung auf.',
    third:
      'Fehlt die Einheit, lassen Sie die Umrechnung offen. Notieren Sie Seite und Zeile und markieren Sie den Betrag zur Prüfung.',
  },
  handoff: {
    title: 'Wann sollte ein Mensch den KI-Entwurf prüfen?',
    first:
      'Ihr Team erhält jede Woche eine Liste neuer Förderaufrufe. Erfassen Sie Titel, Links und Fristen automatisch und planen Sie vor dem Versand eine Prüfung ein.',
    second:
      'Weichen die Fristen voneinander ab, zeigen Sie beide Daten mit ihren Quellen an. Wer prüft, kann nach einer Berichtigung suchen und die Wahl des Datums kurz begründen.',
    third:
      'Sammeln Sie ungeklärte Fälle in einer Wiedervorlage. Beginnen Sie nächste Woche dort, damit Ihr Team die übrigen Aufrufe nicht erneut lesen muss.',
  },
  film: {
    kinetic: ['Komplexes', 'vereinfachen.', 'Unklarheiten', 'klären.', 'Ideen', 'umsetzen.', 'Wir erkennen Lücken', 'in der Gesellschaft.', 'Mit Technik verändern wir den Alltag.'],
    title: 'Artiordex Markenfilm',
    chapters: 'Szene auswählen',
    captions: [
      'Überall gibt es\nInformationen.',
      'Wir verbinden\nverstreute Daten.',
      'Für verlässliche\nInformationen.',
      'Komplexe Abläufe\neinfach gemacht.',
      'Technologien verbinden\nund Neues ermöglichen.',
      'Daten verbinden.\nArbeit neu gestalten.',
    ],
    play: 'Markenfilm abspielen',
    pause: 'Markenfilm pausieren',
    replay: 'Markenfilm erneut abspielen',
    expand: 'Vollbild öffnen',
    collapse: 'Vollbild schließen',
    owlTitle: 'Animation des Artiordex-Eulensymbols',
    owlChapters: [
      'Erwachen',
      'Die Flügel öffnen',
      'Flug durch Daten',
      'Informationen verbinden',
      'Zum Symbol zurückkehren',
      'Erneut erwachen',
    ],
    dustTitle: 'Das Artiordex-Eulensymbol in Bewegung',
    dustChapters: [
      'Logo',
      'Partikel lösen sich',
      'Partikelwellen',
      'Spiralflug',
      'Zur Eule sammeln',
      'Logo kehrt zurück',
    ],
    liveTitle: 'Von Daten zur Strategie | Artiordex',
    liveCaptions: [
      'Daten aus Quellen\nbündeln',
      'Mit KI verstehen\nBelege finden',
      'Berichte\nautomatisch erstellen',
      'Strategien gemeinsam\ngestalten',
      'Artiordex',
    ],
    decisionTitle: 'Von Daten zu Entscheidungen | Artiordex',
    decisionCaptions: [
      'Informationen\nzusammenführen',
      'Muster in Daten\nerkennen',
      'Möglichkeiten\nabwägen',
      'Strategien gemeinsam\nentwickeln',
      'Artiordex',
    ],
    decisionSteps: ['Markt prüfen', 'Pilotprojekt', 'Skalieren'],
  },
};
