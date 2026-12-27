/**
 * Texte der Startseite. Felder mit HTML werden mit set:html ausgegeben; dort nur
 * <code>, <kbd>, <b> und Entities verwenden, nie Eingaben von außen.
 */
import type { Lang } from './ui';

export const home = {
  en: {
    title: 'The terminal for Claude Code',
    description:
      'Stellwerk is an open-source terminal for Claude Code. Every tab shows whether Claude is working, done or waiting for you, along with branch, tokens and limits.',
    hero: {
      eyebrow: 'Open source · for Claude Code',
      sceneLabel:
        'Animated rail yard seen from above: trains run on many tracks, signals switch between green, yellow and red, the Stellwerk building stands in the corner.',
      h1: 'Four sessions, three projects.',
      h1Accent: 'One Stellwerk.',
      lead: 'Stellwerk is a terminal with vertical tabs. Each tab shows whether Claude is working, finished or waiting for your approval, plus the branch, context size and how much of your 5-hour limit is left.',
      ctaDownload: 'Download for Mac',
      ctaDownloadLinux: 'Download for Linux',
      ctaSource: 'Source on GitHub',
      ctaExcerpts: 'See it in action',
      facts: [
        'macOS (Apple Silicon) and Linux',
        'reads local files',
        'Electron · React · xterm.js',
      ],
    },
    idea: {
      eyebrow: 'The idea',
      h2: 'Every track gets a signal.',
      lead: 'With Claude Code, one task rarely runs alone. One session builds the checkout, the second writes webhooks, the third catches up on the API docs. In a regular terminal, all three tabs are called “claude”.',
      p1: 'So you click through them to find out who is waiting on you. A <b>Stellwerk</b> is the German word for a railway signal box, and it solves the same problem for trains: from one desk, the signaller sees every track and every signal. Stellwerk gives each tab such a signal and keeps together what belongs to one project.',
      p2: 'It also borrows the first rule of every signal box: two trains never share a track. When two sessions in a group edit the same uncommitted file, Stellwerk names the file and the session before one overwrites the other’s work.',
      signals: [
        {
          lamp: 'busy',
          title: 'Working',
          text: 'Claude is writing code, running tests or reading files.',
        },
        {
          lamp: 'wait',
          title: 'Waiting for you',
          text: 'An approval or a question is pending. The tab keeps its signal until you answer.',
        },
        {
          lamp: 'done',
          title: 'Done',
          text: 'The answer is in, the session is free for the next task.',
        },
        {
          lamp: 'conflict',
          title: 'Conflict',
          text: 'Two sessions in a group have changed the same uncommitted file.',
        },
      ],
    },
    features: {
      eyebrow: 'Excerpts',
      h2: 'What Stellwerk does today.',
      lead: 'Everything here works in the current build. The examples show sessions in Stellwerk itself and in commons-rest, our open-source library for Spring Boot.',
      items: {
        tabs: {
          h3: 'Claude at a glance',
          p: 'Each tab carries the session name, branch and context size. Group headers count how many sessions are working or waiting.',
        },
        agree: {
          h3: 'Sessions coordinate',
          p: 'Sessions in a group know about each other. Messages between them and the agreements they reach appear in the header above the terminal.',
        },
        limits: {
          h3: 'Limits in view',
          p: 'At the bottom of the sidebar: your 5-hour and weekly limit as bars with reset times, updated after every Claude reply. The bar turns yellow at 70 % and red at 90 %.',
        },
        notify: {
          h3: 'Notifications',
          p: 'A notification when Claude is done, another when it needs an approval. Clicking the toast takes you straight to the session.',
        },
        time: {
          h3: 'Time tracking',
          p: 'Claude sessions turn into work blocks on a weekly calendar, split into planning and implementation, with the ticket or branch as the topic.',
        },
        resume: {
          h3: 'Sessions survive restarts',
          p: 'When you quit, Stellwerk remembers each tab’s session and resumes it on the next launch. Closed sessions go into a drawer with search.',
        },
      },
      more: [
        {
          title: 'Colors and symbols',
          html: 'Every project gets one of 16 colors and a logo, emoji or initials. Both also appear in the bar below the terminal, right where you type. A collapsed project still shows who is working and who is waiting.',
        },
        {
          title: 'Dictation',
          html: '<kbd>⌘⇧D</kbd> and speak. The text goes into Claude’s prompt, and you decide when to send it.',
        },
        {
          title: 'An editor per project',
          html: '<kbd>⌘E</kbd> opens Monaco with completion and navigation for about 30 languages, test runs and a Java debugger.',
        },
        {
          title: 'Git view',
          html: '<kbd>⌘⇧G</kbd> shows history as a graph. Stage single hunks, stash, amend, and switch branches with uncommitted changes.',
        },
        {
          title: 'Run profiles',
          html: 'Start a project’s dev server from the sidebar. Stellwerk finds the address and shows the page with DevTools; errors from the page can go straight to Claude.',
        },
        {
          title: 'Projects on a server',
          html: 'Open a project over SSH, in a container or a dev container. Claude runs there and keeps working when you close the laptop; the tab reattaches afterwards. Beta, in the preview build.',
        },
        {
          title: 'Built-in browser',
          html: '<kbd>⌘</kbd>-click a link in the terminal and it opens next to it. Pin pages to a tab, sign in once for all tabs.',
        },
        {
          title: 'Updates itself',
          html: 'The app from GitHub loads new versions in the background and installs them when you quit. Choose stable or preview.',
        },
        {
          title: 'Beyond Claude',
          html: 'Also recognises Codex, Gemini CLI, Aider and opencode. Without an AI tool, you still get a fast WebGL terminal.',
        },
      ],
    },
    tools: {
      eyebrow: 'Right next to it',
      h2: 'Database, REST and sync included.',
      lead: 'Three jobs that usually mean opening another app. All three are off until you need them.',
      more: 'More in the docs',
      items: [
        {
          key: 'database',
          h3: 'Look into the database',
          p: 'The database plugin reads your Spring configuration, <code>.env</code> or <code>docker-compose</code> and suggests the matching connection: PostgreSQL, MySQL, MariaDB or SQLite. Browse tables, filter rows, run SQL with <kbd>⌘↩</kbd>, or draw an ER diagram of the schema. Changes to rows run in one transaction, after you have seen the SQL.',
          alt: 'Database view of the project webshop with the rows of the table orders',
          href: '/docs/plugins/#database',
        },
        {
          key: 'rest',
          h3: 'Try out the API',
          p: 'Requests live as <code>.bru</code> files in your project, the format of Bruno. They go through Git and review like any other code, and Claude can write them too. An OpenAPI description or a <code>curl</code> command becomes a request in one step, and checks show whether the answer is right.',
          alt: 'REST view of commons-rest: a GET request with parameters and its JSON answer, status 200, three of three checks passed',
          href: '/docs/plugins/#rest',
        },
        {
          key: 'sync',
          h3: 'Continue on the other Mac',
          badge: 'Beta',
          p: 'One code connects your Macs, without an account. Projects and settings are the same everywhere, and “Continue here” opens the tabs and Claude sessions you left on the other one. Everything is encrypted on your Mac before it leaves. You can use our service or run your own with Docker.',
          alt: 'Sync between devices: work is happening on “MacBook Pro”, with the button “Continue here”',
          href: '/docs/sync/',
        },
      ],
    },
    data: {
      eyebrow: 'Your data',
      h2: 'Stellwerk only reads along.',
      lead: 'Everything Stellwerk shows comes from files Claude Code already keeps on your machine. There is no account, and nothing is sent unless you turn on sync or agree to share anonymous usage numbers.',
      p: 'Claude’s files are undocumented and can change with any update. That is why all the reading happens in one place in the code and copes with missing fields. If you want to check what happens, it is all in the repository.',
      sources: [
        { label: 'Account, plan, limits', path: '~/.claude.json' },
        { label: 'Status and name of a session', path: '~/.claude/sessions/&lt;pid&gt;.json' },
        { label: 'Tokens, titles, messages, edits', path: '~/.claude/projects/*/&lt;id&gt;.jsonl' },
        { label: 'Time blocks', path: 'the same transcripts, Stellwerk tabs only' },
      ],
      note1:
        'Stellwerk writes two entries to <code>~/.claude/settings.json</code>: a status line, so limits are current after every reply, and a hook that tells sessions in a group about each other. An existing status line keeps running. You can switch both off in the menu.',
      note2:
        'Claude writes the titles and descriptions of time blocks itself (<code>claude -p --model haiku</code>, without tools and without a saved session). This runs on your Claude account like any other prompt, and you can switch it off as well.',
      note3:
        'The app from GitHub asks GitHub for new versions. Turn off <b>stellwerk › Download updates automatically</b> and it stops asking.',
    },
    oss: {
      eyebrow: 'Open source',
      h2: 'The code is open. Build with us.',
      lead: 'Stellwerk is built with Claude Code, for Claude Code. It is developed and tested on macOS with Apple Silicon. The Linux packages are new and have so far run on Ubuntu 24.04; Windows is prepared but not yet tested.',
      p: 'Missing a signal, or something doesn’t work on your Linux desktop? Open an issue or send a pull request.',
      ctaRepo: 'Open repository',
      ctaIssues: 'Issues',
      downloadHead: 'Download the app',
      downloadText:
        'The preview build comes from the <code>develop</code> branch and updates itself. On a Mac, open the DMG and drag Stellwerk to Applications; it is signed and notarized by Apple.',
      ctaDownload: 'Download DMG',
      linuxNote:
        'The AppImage needs no installation and updates itself: make it executable and start it (Ubuntu 24.04 needs <code>libfuse2t64</code>). Install the .deb with <code>sudo apt install ./stellwerk-develop-linux-x64.deb</code>; for an update, install the new one. Dictation is Mac only.',
      ctaReleases: 'All releases',
      shellHead: 'Or build it yourself',
      shellInstall: '# builds node-pty for Electron',
      shellDev: '# app with hot reload',
    },
    viz: {
      approval: '? approval',
      conflict: 'Conflict',
      alsoChangedBy: 'also changed by',
      agreement: 'Agreement:',
      agreementText: 'Docs leaves theme.css alone, Project icons takes the file.',
      ago1: '1 min ago',
      week: 'Week',
      asks: 'Docs for the sidebar asks',
      allow: 'Allow Bash(git diff --stat docs/)?',
      finished: 'Upgrade Spring Boot 4.2 is done',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      planning: 'Planning',
      implementation: 'Implementation',
      resume: '↻ Resume',
      ago2h: '2 h ago',
      yesterday: 'yesterday',
      resumeRows: ['Smart checkout', 'Error pages in dark mode'],
      done: '✓ done',
      otherSession: 'Docs for the sidebar',
    },
  },
  de: {
    title: 'Das Terminal für Claude Code',
    description:
      'Stellwerk ist ein Open-Source-Terminal für Claude Code. Jeder Tab zeigt, ob Claude arbeitet, fertig ist oder auf dich wartet, dazu Branch, Tokens und Limits.',
    hero: {
      eyebrow: 'Open Source · für Claude Code',
      sceneLabel:
        'Animierter Bahnhof von oben: Züge fahren auf vielen Gleisen, Signale schalten zwischen Grün, Gelb und Rot, in der Ecke steht das Stellwerk.',
      h1: 'Vier Sessions, drei Projekte.',
      h1Accent: 'Ein Stellwerk.',
      lead: 'Stellwerk ist ein Terminal mit vertikalen Tabs. Jeder Tab zeigt, ob Claude gerade arbeitet, fertig ist oder auf deine Freigabe wartet, dazu Branch, Kontextgröße und wie viel von deinem 5h-Limit übrig ist.',
      ctaDownload: 'Für Mac laden',
      ctaDownloadLinux: 'Für Linux laden',
      ctaSource: 'Quellcode auf GitHub',
      ctaExcerpts: 'Ausschnitte ansehen',
      facts: [
        'macOS (Apple Silicon) und Linux',
        'liest lokale Dateien',
        'Electron · React · xterm.js',
      ],
    },
    idea: {
      eyebrow: 'Die Idee',
      h2: 'Jedes Gleis bekommt ein Signal.',
      lead: 'Mit Claude Code läuft selten nur eine Sache. Eine Session baut den Checkout, die zweite schreibt Webhooks, die dritte bringt die API-Doku nach. Im normalen Terminal heißen alle drei Tabs „claude“.',
      p1: 'Also klickst du reihum, um zu sehen, wo jemand auf dich wartet. Ein Stellwerk löst dasselbe Problem für die Bahn: Von einem Platz aus sieht der Fahrdienstleiter jedes Gleis und jedes Signal. Stellwerk gibt jedem Tab so ein Signal und hält zusammen, was zu einem Projekt gehört.',
      p2: 'Dazu kommt die wichtigste Regel jedes Stellwerks: zwei Züge nie auf dasselbe Gleis. Ändern zwei Sessions einer Gruppe dieselbe Datei, die noch nicht committet ist, nennt Stellwerk Datei und Session, bevor sie sich gegenseitig die Arbeit überschreiben.',
      signals: [
        {
          lamp: 'busy',
          title: 'Arbeitet',
          text: 'Claude schreibt gerade Code, führt Tests aus oder liest Dateien.',
        },
        {
          lamp: 'wait',
          title: 'Wartet auf dich',
          text: 'Eine Freigabe oder Rückfrage steht an. Der Tab behält sein Signal, bis du antwortest.',
        },
        {
          lamp: 'done',
          title: 'Fertig',
          text: 'Die Antwort ist da, die Session ist frei für den nächsten Auftrag.',
        },
        {
          lamp: 'conflict',
          title: 'Konflikt',
          text: 'Zwei Sessions einer Gruppe haben dieselbe offene Datei geändert.',
        },
      ],
    },
    features: {
      eyebrow: 'Ausschnitte',
      h2: 'Was Stellwerk heute schon kann.',
      lead: 'Alles hier läuft im aktuellen Stand. Die Beispiele zeigen Sessions in Stellwerk selbst und in commons-rest, unserer Open-Source-Bibliothek für Spring Boot.',
      items: {
        tabs: {
          h3: 'Claude im Blick',
          p: 'Jeder Tab trägt Session-Name, Branch und Kontextgröße. Die Gruppenköpfe zählen mit, wie viele Sessions arbeiten oder warten.',
        },
        agree: {
          h3: 'Sessions stimmen sich ab',
          p: 'Sessions einer Gruppe wissen voneinander. Nachrichten zwischen ihnen und getroffene Absprachen stehen in der Kopfzeile über dem Terminal.',
        },
        limits: {
          h3: 'Limits auf einen Blick',
          p: 'Unten in der Seitenleiste: 5h- und Wochenlimit als Balken mit Reset-Zeit, nach jeder Claude-Antwort aktualisiert. Ab 70 % wird der Balken gelb, ab 90 % rot.',
        },
        notify: {
          h3: 'Benachrichtigungen',
          p: 'Eine Meldung, wenn Claude fertig ist, und eine, wenn es eine Freigabe braucht. Ein Klick auf den Toast springt direkt in die Session.',
        },
        time: {
          h3: 'Zeiterfassung',
          p: 'Aus den Claude-Sessions entstehen Arbeitsblöcke im Wochenkalender, getrennt nach Planung und Umsetzung, mit Ticket oder Branch als Thema.',
        },
        resume: {
          h3: 'Sessions überleben Neustarts',
          p: 'Beim Beenden merkt sich Stellwerk die Session jedes Tabs und setzt sie beim nächsten Start fort. Geschlossene Sessions liegen in einer Schublade mit Suche.',
        },
      },
      more: [
        {
          title: 'Farben und Symbole',
          html: 'Jedes Projekt bekommt eine von 16 Farben und ein Logo, Emoji oder Kürzel. Beides steht auch in der Leiste unter dem Terminal, genau dort, wo du tippst. Eingeklappt zeigt ein Projekt weiter, wer arbeitet und wer wartet.',
        },
        {
          title: 'Diktat',
          html: '<kbd>⌘⇧D</kbd> drücken und sprechen. Der Text landet in Claudes Eingabe, und du schickst ihn ab, wenn er passt.',
        },
        {
          title: 'Editor je Projekt',
          html: '<kbd>⌘E</kbd> öffnet Monaco mit Vervollständigung und Navigation für rund 30 Sprachen, Testläufen und einem Java-Debugger.',
        },
        {
          title: 'Git-Sicht',
          html: '<kbd>⌘⇧G</kbd> zeigt den Verlauf als Graph. Einzelne Blöcke stagen, Stash, Amend und Branch wechseln trotz offener Änderungen.',
        },
        {
          title: 'Startprofile',
          html: 'Den Dev-Server eines Projekts aus der Seitenleiste starten. Stellwerk findet die Adresse und zeigt die Seite mit DevTools; Fehler der Seite gehen auf Wunsch direkt an Claude.',
        },
        {
          title: 'Projekte auf einem Server',
          html: 'Öffne ein Projekt per SSH, im Container oder im Dev Container. Claude läuft dort und arbeitet weiter, wenn du den Laptop zuklappst; der Tab hängt sich danach wieder an. Beta, in der Vorabversion.',
        },
        {
          title: 'Eingebauter Browser',
          html: '<kbd>⌘</kbd>-Klick auf einen Link im Terminal öffnet ihn daneben. Seiten lassen sich am Tab anheften, angemeldet bist du einmal für alle Tabs.',
        },
        {
          title: 'Updates von selbst',
          html: 'Die App aus GitHub lädt neue Versionen im Hintergrund und spielt sie beim Beenden ein. Kanal Stabil oder Vorab.',
        },
        {
          title: 'Nicht nur Claude',
          html: 'Erkennt auch Codex, Gemini CLI, Aider und opencode. Ohne KI-Tool bleibt ein schnelles Terminal mit WebGL.',
        },
      ],
    },
    tools: {
      eyebrow: 'Gleich daneben',
      h2: 'Datenbank, REST und Sync sind dabei.',
      lead: 'Drei Aufgaben, für die du sonst eine weitere App öffnest. Alle drei sind aus, bis du sie brauchst.',
      more: 'Mehr in der Doku',
      items: [
        {
          key: 'database',
          h3: 'In die Datenbank schauen',
          p: 'Das Datenbank-Plugin liest deine Spring-Konfiguration, <code>.env</code> oder <code>docker-compose</code> und schlägt die passende Verbindung vor: PostgreSQL, MySQL, MariaDB oder SQLite. Du blätterst durch Tabellen, filterst Zeilen, führst SQL mit <kbd>⌘↩</kbd> aus oder lässt dir das Schema als ER-Diagramm zeichnen. Geänderte Zeilen laufen in einer Transaktion, nachdem du das SQL gesehen hast.',
          alt: 'Datenbank-Ansicht des Projekts webshop mit den Zeilen der Tabelle orders',
          href: '/de/docs/plugins/#datenbank',
        },
        {
          key: 'rest',
          h3: 'Die API ausprobieren',
          p: 'Anfragen liegen als <code>.bru</code>-Dateien in deinem Projekt, dem Format von Bruno. Sie gehen wie jeder andere Code durch Git und Review, und auch Claude kann sie schreiben. Aus einer OpenAPI-Beschreibung oder einem <code>curl</code>-Befehl wird in einem Schritt eine Anfrage, und Prüfungen zeigen, ob die Antwort stimmt.',
          alt: 'REST-Ansicht von commons-rest: eine GET-Anfrage mit Parametern und ihre JSON-Antwort, Status 200, drei von drei Prüfungen bestanden',
          href: '/de/docs/plugins/#rest',
        },
        {
          key: 'sync',
          h3: 'Am anderen Mac weitermachen',
          badge: 'Beta',
          p: 'Ein Code verbindet deine Macs, ganz ohne Konto. Projekte und Einstellungen sind überall gleich, und „Hier weitermachen“ öffnet die Tabs und Claude-Sessions, die du am anderen Rechner offen hattest. Alles wird auf deinem Mac verschlüsselt, bevor es ihn verlässt. Du nutzt unseren Dienst oder betreibst mit Docker deinen eigenen.',
          alt: 'Sync zwischen Geräten: Gerade wird auf „MacBook Pro“ gearbeitet, mit dem Knopf „Hier weitermachen“',
          href: '/de/docs/sync/',
        },
      ],
    },
    data: {
      eyebrow: 'Deine Daten',
      h2: 'Stellwerk liest nur mit.',
      lead: 'Alles, was Stellwerk anzeigt, stammt aus den Dateien, die Claude Code ohnehin auf deinem Rechner ablegt. Ein Konto gibt es nicht, und gesendet wird nur etwas, wenn du den Sync einschaltest oder anonymen Nutzungszahlen zustimmst.',
      p: 'Claudes Dateien sind nicht dokumentiert und können sich mit jedem Update ändern. Deshalb steckt das Lesen an genau einer Stelle im Code und verträgt fehlende Felder. Wer nachsehen will, was passiert: Es ist alles im Repository.',
      sources: [
        { label: 'Konto, Plan, Limits', path: '~/.claude.json' },
        { label: 'Status und Name einer Session', path: '~/.claude/sessions/&lt;pid&gt;.json' },
        {
          label: 'Tokens, Titel, Nachrichten, Edits',
          path: '~/.claude/projects/*/&lt;id&gt;.jsonl',
        },
        { label: 'Zeitblöcke', path: 'dieselben Transcripts, nur aus Stellwerk-Tabs' },
      ],
      note1:
        'Zwei Einträge schreibt Stellwerk in <code>~/.claude/settings.json</code>: eine Statusline, damit die Limits nach jeder Antwort aktuell sind, und einen Hook, der Sessions einer Gruppe voneinander erzählt. Eine vorhandene Statusline läuft weiter. Beides lässt sich im Menü abschalten.',
      note2:
        'Titel und Beschreibung der Zeitblöcke schreibt Claude selbst (<code>claude -p --model haiku</code>, ohne Tools und ohne gespeicherte Session). Das läuft über dein Claude-Konto wie jeder andere Prompt und lässt sich ebenfalls abschalten.',
      note3:
        'Die App aus GitHub fragt dort nach neuen Versionen. Mit <b>stellwerk › Updates automatisch laden</b> schaltest du das ab.',
    },
    oss: {
      eyebrow: 'Open Source',
      h2: 'Der Code liegt offen. Bau mit.',
      lead: 'Stellwerk ist gebaut mit Claude Code, für Claude Code. Entwickelt und getestet wird es auf macOS mit Apple Silicon. Die Linux-Pakete sind neu und liefen bisher unter Ubuntu 24.04; Windows ist vorbereitet, aber noch ungetestet.',
      p: 'Dir fehlt ein Signal, oder unter deinem Linux klappt etwas nicht? Schreib ein Issue oder schick einen Pull Request.',
      ctaRepo: 'Repository öffnen',
      ctaIssues: 'Issues',
      downloadHead: 'App laden',
      downloadText:
        'Die Vorabversion kommt aus dem Zweig <code>develop</code> und hält sich selbst aktuell. Auf dem Mac die DMG öffnen und Stellwerk in den Programme-Ordner ziehen; sie ist signiert und von Apple notarisiert.',
      ctaDownload: 'DMG laden',
      linuxNote:
        'Das AppImage braucht keine Installation und aktualisiert sich selbst: ausführbar machen und starten (Ubuntu 24.04 braucht <code>libfuse2t64</code>). Die .deb installierst du mit <code>sudo apt install ./stellwerk-develop-linux-x64.deb</code>; für ein Update die neue installieren. Das Diktat gibt es nur auf dem Mac.',
      ctaReleases: 'Alle Releases',
      shellHead: 'Oder selbst bauen',
      shellInstall: '# baut node-pty für Electron',
      shellDev: '# App mit Hot Reload',
    },
    viz: {
      approval: '? Freigabe',
      conflict: 'Konflikt',
      alsoChangedBy: 'auch geändert von',
      agreement: 'Absprache:',
      agreementText: 'Doku fasst theme.css nicht an, Symbole am Projekt übernimmt die Datei.',
      ago1: 'vor 1 min',
      week: 'Woche',
      asks: 'Doku zur Seitenleiste fragt nach',
      allow: 'Bash(git diff --stat docs/) freigeben?',
      finished: 'Update auf Spring Boot 4.2 ist fertig',
      days: ['Mo', 'Di', 'Mi', 'Do', 'Fr'],
      planning: 'Planung',
      implementation: 'Umsetzung',
      resume: '↻ Wiederaufnehmen',
      ago2h: 'vor 2 h',
      yesterday: 'gestern',
      resumeRows: ['Smart Checkout', 'Fehlerseiten im Dunkelmodus'],
      done: '✓ fertig',
      otherSession: 'Doku zur Seitenleiste',
    },
  },
} satisfies Record<Lang, unknown>;
