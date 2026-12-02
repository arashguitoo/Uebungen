/* =========================================================
   LIVE-UNTERRICHT · „Arbeit im Wandel: digitale Zeiterfassung“ (B2 Beruf, 90 Min.)
   Wortschatz · um…zu / damit · ohne…zu / ohne dass · (an)statt…zu · Nominalausdrücke & Funktionsverbgefüge ·
   Lesetext im Prüfungsformat · Schreiben (E-Mail) · Sprechen (gemeinsam planen) · Quiz mit Automatik
   ========================================================= */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
const K = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
const TEXT = {
  titel: "Mitteilung: Einführung der digitalen Zeiterfassung",
  kopf: "Logistik Nord GmbH · Von: Geschäftsführung und Personalabteilung · An: alle Beschäftigten",
  absaetze: [
    "Liebe Kolleginnen und Kollegen, ab dem 1. Februar wird in allen Abteilungen unseres Unternehmens die Arbeitszeit digital erfasst. Die bisherigen Stundenzettel aus Papier entfallen damit. Mit der Umstellung kommen wir einer gesetzlichen Verpflichtung nach: Arbeitgeber müssen die Arbeitszeit ihrer Beschäftigten vollständig dokumentieren.",
    "Zur Erfassung nutzen Sie entweder das Terminal am Eingang oder die App auf Ihrem Diensthandy. Um Ihre Arbeitszeit zu starten, halten Sie Ihren Mitarbeiterausweis an das Terminal. Auch Pausen müssen erfasst werden – eine zusätzliche Genehmigung ist dafür nicht nötig. Beschäftigte im Außendienst buchen ihre Zeiten ausschließlich über die App.",
    "Damit der Start reibungslos gelingt, bietet die Personalabteilung im Januar Schulungen an. Die Teilnahme ist für alle Beschäftigten verpflichtend und gilt als Arbeitszeit. Die Termine finden Sie im Intranet; die Anmeldung erfolgt über Ihre Vorgesetzte bzw. Ihren Vorgesetzten. Wer an keinem Termin teilnehmen kann, erhält eine Einzeleinweisung.",
    "Zahlreiche Beschäftigte haben hinsichtlich des Datenschutzes Bedenken geäußert. Wir möchten Ihnen versichern: Die erfassten Daten werden ausschließlich zur Abrechnung der Arbeitszeit verwendet und nicht zur Leistungskontrolle. Der Betriebsrat hat der Einführung zugestimmt und mit der Geschäftsführung eine entsprechende Betriebsvereinbarung abgeschlossen.",
    "Überstunden werden künftig automatisch Ihrem Arbeitszeitkonto gutgeschrieben. Statt sie wie bisher auszahlen zu lassen, können Sie diese in Absprache mit Ihrer Abteilung durch Freizeit ausgleichen. Bei Fragen wenden Sie sich bitte an Frau Demir aus der Personalabteilung (Durchwahl 214)."
  ]
};
const textHtml = `<p class="klein">${TEXT.kopf}</p>` + TEXT.absaetze.map((t, i) => `<p style="margin:8px 0"><b>[${i + 1}]</b> ${t}</p>`).join("");

window.UNTERRICHT_PLAENE.beruf90 = {
  id: "beruf90", titel: "Arbeit im Wandel: digitale Zeiterfassung (B2 Beruf)", minuten: 120, online: true,
  text: "Berufswortschatz · um…zu / damit · ohne…zu / ohne dass · statt…zu · Nominalausdrücke · Lesen im Prüfungsformat · E-Mail schreiben · gemeinsam planen · Forumsbeitrag schreiben · Quiz",
  bloecke: [
  /* ---------------------------------------------------------------- */
  { id: "wort", icon: "📚", titel: "Einstieg & Wortschatz", minuten: 12,
    tafel: [
      { titel: "Arbeit im Wandel", html: `<p>Viele Betriebe stellen auf <b>digitale Abläufe</b> um: Zeiterfassung, Urlaubsanträge, Schulungen per App.</p>
        <div class="bsp">Wie wird bei Ihnen (oder in Ihrem letzten Job) die Arbeitszeit erfasst? · Was ist gut, was ist schwierig an digitalen Systemen?</div>
        <h3>Heute</h3><div class="chips"><span>📚 Wortschatz</span><span>🎯 um…zu · ohne…zu · statt…zu</span><span>🏛️ Nominalausdrücke</span><span>📄 Lesen (Prüfung)</span><span>✍️ E-Mail (Prüfung)</span><span>🗣️ Gemeinsam planen (Prüfung)</span><span>⚡ Quiz</span></div>` },
      { titel: "Wichtige Wörter", html: `<table><tr><th>Wort</th><th>Bedeutung</th></tr>
        <tr><td><b>die Arbeitszeit erfassen</b> · die Erfassung</td><td>aufschreiben/registrieren, wie lange man arbeitet</td></tr>
        <tr><td><b>die Umstellung</b> · umstellen auf</td><td>Wechsel zu einem neuen System</td></tr>
        <tr><td><b>verpflichtend</b> · die Verpflichtung</td><td>Pflicht – man muss es machen</td></tr>
        <tr><td><b>die Schulung</b> · die Einweisung</td><td>Kurs / Erklärung, wie etwas funktioniert</td></tr>
        <tr><td><b>der Außendienst</b></td><td>Arbeit außerhalb des Betriebs, z. B. bei Kunden</td></tr>
        <tr><td><b>das Arbeitszeitkonto</b> · gutschreiben</td><td>Konto für Plus- und Minusstunden · auf das Konto buchen</td></tr>
        <tr><td><b>ausgleichen</b> · der Ausgleich</td><td>Überstunden durch Freizeit „zurückbekommen“</td></tr>
        <tr><td><b>Bedenken äußern</b></td><td>sagen, dass man Zweifel oder Sorgen hat</td></tr>
        <tr><td><b>die Durchwahl</b></td><td>direkte Telefonnummer einer Person in der Firma</td></tr></table>` }
    ],
    aufgaben: [
      { id: "w1", typ: "sprechen", titel: "Blitzrunde: Arbeit und Technik", minuten: 4,
        anleitung: "Ich ziehe einen Namen. Mikro an – zwei Sätze.",
        saetze: ["Wie wurde in Ihrem letzten Job die Arbeitszeit erfasst?", "Welche App oder welches Programm benutzen Sie bei der Arbeit oder im Kurs?", "Was finden Sie an digitalen Systemen praktisch – und was nicht?", "Haben Sie schon einmal an einer Schulung im Betrieb teilgenommen? Wie war das?", "Machen Sie lieber Überstunden für Geld oder für Freizeit? Warum?"] },
      { id: "w2", typ: "wahl", titel: "Was bedeutet das?", minuten: 6,
        anleitung: "Wähle die passende Bedeutung.",
        items: [
          { f: "die Arbeitszeit erfassen", o: ["die Arbeitszeit registrieren", "die Arbeitszeit verkürzen", "die Arbeitszeit bezahlen"] },
          { f: "Die Teilnahme ist verpflichtend.", o: ["Alle müssen teilnehmen.", "Man kann teilnehmen, wenn man möchte.", "Die Teilnahme kostet Geld."] },
          { f: "der Außendienst", o: ["Arbeit unterwegs, z. B. bei Kunden", "Arbeit im Garten der Firma", "Arbeit im Ausland"] },
          { f: "Überstunden durch Freizeit ausgleichen", o: ["für Überstunden später frei nehmen", "Überstunden in der Freizeit machen", "Überstunden auszahlen lassen"] },
          { f: "Bedenken äußern", o: ["Zweifel oder Sorgen aussprechen", "etwas genau beobachten", "sich bei jemandem bedanken"] },
          { f: "die Umstellung auf ein neues System", o: ["der Wechsel zu einem neuen System", "die Reparatur eines Systems", "der Kauf eines Computers"] },
          { f: "Die Stunden werden dem Konto gutgeschrieben.", o: ["Die Stunden werden auf dem Konto gebucht.", "Die Stunden werden gelöscht.", "Die Stunden werden kontrolliert."] },
          { f: "die Durchwahl", o: ["die direkte Telefonnummer einer Person", "die Wahl des Betriebsrats", "der Weg durch das Gebäude"] },
          { f: "reibungslos", o: ["ohne Probleme", "mit viel Arbeit", "sehr langsam"] },
          { f: "ausschließlich", o: ["nur", "meistens", "auf keinen Fall"] }
        ] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "umzu", icon: "🎯", titel: "um…zu · damit · ohne…zu · statt…zu", minuten: 15,
    tafel: [
      { titel: "Ziel – fehlende Handlung – Alternative", html: `<table><tr><th></th><th>gleiches Subjekt → Infinitiv</th><th>anderes Subjekt → Nebensatz</th></tr>
        <tr><td><b>Ziel</b><br><span class="klein">Wozu?</span></td><td>Ich halte den Ausweis ans Terminal, <b class="rot">um</b> die Zeit <b class="rot">zu</b> starten.</td><td>Die Firma bietet Schulungen an, <b class="rot">damit</b> der Start gelingt.</td></tr>
        <tr><td><b>fehlt</b><br><span class="klein">Was passiert nicht?</span></td><td>Er arbeitet acht Stunden, <b class="rot">ohne</b> eine Pause <b class="rot">zu</b> machen.</td><td>Das System wurde umgestellt, <b class="rot">ohne dass</b> wir informiert wurden.</td></tr>
        <tr><td><b>Alternative</b><br><span class="klein">Was stattdessen?</span></td><td><b class="rot">Statt</b> Überstunden auszahlen <b class="rot">zu</b> lassen, nimmt sie frei.</td><td><b class="rot">Statt dass</b> die Firma Leute einstellt, machen alle Überstunden.</td></tr></table>
        <div class="hinweis">Gleiches Subjekt? → <b>um/ohne/statt … zu</b> (kein Subjekt im Infinitivsatz!). Anderes Subjekt → <b>damit / ohne dass / statt dass</b>.<br>Trennbare Verben: aus<b>zu</b>füllen, an<b>zu</b>melden · Modalverben nie mit „um … zu“: <s>um zu können</s></div>` },
      { titel: "Achtung: typische Fehler", html: `<ul>
        <li><s>Ich lerne Deutsch, um ich eine Arbeit finde.</s> → Ich lerne Deutsch, <b>um</b> eine Arbeit <b>zu finden</b>. / …, <b>damit</b> ich eine Arbeit finde.</li>
        <li><s>Ich spreche langsam, um alle mich verstehen.</s> → …, <b>damit</b> alle mich verstehen. (anderes Subjekt!)</li>
        <li><s>Er ging, ohne sich verabschieden.</s> → …, ohne sich <b>zu</b> verabschieden.</li>
        <li><b>„zu“ steht direkt vor dem Infinitiv:</b> um die Zeit zu erfassen · ohne den Antrag auszufüllen</li></ul>
        <div class="bsp">Nominal (Text!): <b>Zur Erfassung</b> nutzen Sie … = <b>Um</b> die Zeit <b>zu erfassen</b>, nutzen Sie …</div>` }
    ],
    aufgaben: [
      { id: "u1", typ: "wahl", titel: "Der passende Anschluss", minuten: 6,
        anleitung: "Gleiches Subjekt → um/ohne/statt … zu. Anderes Subjekt → damit / ohne dass / statt dass.",
        items: [
          { f: "Ich mache eine Weiterbildung, ___ bessere Chancen zu haben.", o: ["um", "damit", "ohne", "statt dass"] },
          { f: "Die Chefin erklärt das neue System, ___ alle es verstehen.", o: ["damit", "um", "ohne", "statt"] },
          { f: "Er hat die Bestellung abgeschickt, ___ sie vorher zu prüfen.", o: ["ohne", "um", "damit", "ohne dass"] },
          { f: "Das System wurde umgestellt, ___ der Betriebsrat informiert wurde.", o: ["ohne dass", "ohne", "um", "statt"] },
          { f: "___ Überstunden auszahlen zu lassen, nimmt sie lieber frei.", o: ["Statt", "Um", "Damit", "Ohne dass"] },
          { f: "Wir schulen alle Beschäftigten, ___ keine Fehler passieren.", o: ["damit", "um", "ohne", "statt"] },
          { f: "Man darf das Lager nicht betreten, ___ Schutzkleidung zu tragen.", o: ["ohne", "um", "damit", "ohne dass"] },
          { f: "Ich halte den Ausweis an das Terminal, ___ die Arbeitszeit zu starten.", o: ["um", "damit", "ohne", "statt dass"] },
          { f: "Ich lerne Deutsch, um eine Ausbildung ___.", o: ["zu machen", "machen", "mache", "zu mache"] },
          { f: "Vergiss nicht, dich für die Schulung ___!", o: ["anzumelden", "zu anmelden", "anmelden", "angemeldet"] }
        ] },
      { id: "u2", typ: "bauen", titel: "Sätze bauen", minuten: 6,
        anleitung: "Bau den Satz. Beide Reihenfolgen (Hauptsatz zuerst oder Nebensatz zuerst) sind richtig.",
        hinweis: "Infinitivsatz: um/ohne/statt … zu + Infinitiv am Ende. Nebensatz: damit/ohne dass … Verb am Ende.",
        items: [
          { w: ["ich", "lerne", "Deutsch,", "um", "eine", "Ausbildung", "zu", "machen"], a: ["ich lerne deutsch um eine ausbildung zu machen", "um eine ausbildung zu machen lerne ich deutsch"], p: "." },
          { w: ["er", "ging", "nach", "Hause,", "ohne", "sich", "abzumelden"], a: ["er ging nach hause ohne sich abzumelden", "ohne sich abzumelden ging er nach hause"], p: "." },
          { w: ["wir", "sollten", "besser", "planen,", "statt", "Überstunden", "zu", "machen"], a: ["wir sollten besser planen statt überstunden zu machen", "statt überstunden zu machen sollten wir besser planen"], p: "." },
          { w: ["die", "Chefin", "erklärt", "alles,", "damit", "niemand", "Fehler", "macht"], a: ["die chefin erklärt alles damit niemand fehler macht", "damit niemand fehler macht erklärt die chefin alles"], p: "." },
          { w: ["wir", "haben", "das", "Problem", "gelöst,", "ohne", "dass", "der", "Kunde", "es", "bemerkt", "hat"], a: ["wir haben das problem gelöst ohne dass der kunde es bemerkt hat", "ohne dass der kunde es bemerkt hat haben wir das problem gelöst"], p: "." }
        ] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "nominal", icon: "🏛️", titel: "Nominalausdrücke im Beruf", minuten: 15,
    tafel: [
      { titel: "Funktionsverbgefüge", html: `<p>Im Beruf und in Prüfungstexten: <b>Nomen + „leeres“ Verb</b> statt eines einfachen Verbs.</p>
        <table><tr><th>Nominalausdruck</th><th>= einfaches Verb</th></tr>
        <tr><td>Bedenken <b>äußern</b></td><td>bezweifeln, Sorgen haben</td></tr>
        <tr><td>einer Verpflichtung <b>nachkommen</b></td><td>eine Pflicht erfüllen</td></tr>
        <tr><td>in Kraft <b>treten</b></td><td>gültig werden</td></tr>
        <tr><td>zum Abschluss <b>bringen</b></td><td>beenden</td></tr>
        <tr><td>in Frage <b>kommen</b></td><td>möglich sein</td></tr>
        <tr><td>zur Sprache <b>bringen</b></td><td>ansprechen</td></tr>
        <tr><td>Maßnahmen <b>ergreifen</b></td><td>handeln, etwas tun</td></tr>
        <tr><td>Kontakt <b>aufnehmen</b></td><td>sich melden</td></tr>
        <tr><td>einen Beitrag <b>leisten</b></td><td>beitragen</td></tr>
        <tr><td>Bescheid <b>geben</b></td><td>informieren</td></tr></table>` },
      { titel: "Präpositionen + Nomen", html: `<table><tr><th>nominal</th><th>verbal</th></tr>
        <tr><td><b>Zur Erfassung</b> nutzen Sie die App.</td><td><b>Um</b> die Zeit <b>zu erfassen</b>, …</td></tr>
        <tr><td><b>Bei Fragen</b> wenden Sie sich an …</td><td><b>Wenn</b> Sie Fragen haben, …</td></tr>
        <tr><td><b>Nach Abschluss</b> der Schulung …</td><td><b>Nachdem</b> die Schulung abgeschlossen ist, …</td></tr>
        <tr><td><b>Hinsichtlich</b> des Datenschutzes …</td><td><b>Was</b> den Datenschutz <b>betrifft</b>, …</td></tr>
        <tr><td><b>In Absprache mit</b> der Abteilung …</td><td><b>Wenn</b> man es mit der Abteilung <b>abgesprochen hat</b>, …</td></tr>
        <tr><td><b>Im Rahmen</b> der Umstellung …</td><td><b>Während</b> / weil umgestellt wird, …</td></tr>
        <tr><td><b>Aufgrund</b> neuer Gesetze …</td><td><b>Weil</b> es neue Gesetze gibt, …</td></tr></table>` }
    ],
    aufgaben: [
      { id: "n1", typ: "wahl", titel: "Welches Verb gehört dazu?", minuten: 5,
        anleitung: "Wähle das passende Verb für den Nominalausdruck.",
        items: [
          { f: "Viele Beschäftigte haben Bedenken ___.", o: ["geäußert", "gestellt", "getroffen", "gebracht"] },
          { f: "Wir kommen damit einer gesetzlichen Verpflichtung ___.", o: ["nach", "vor", "an", "zu"] },
          { f: "Das neue Gesetz ist am 1. Januar in Kraft ___.", o: ["getreten", "gekommen", "gestellt", "genommen"] },
          { f: "Wir müssen das Projekt bis Freitag zum Abschluss ___.", o: ["bringen", "stellen", "treten", "geben"] },
          { f: "Für die Stelle ___ nur Bewerber mit Führerschein in Frage.", o: ["kommen", "stellen", "bringen", "treffen"] },
          { f: "Ich möchte das Problem in der Besprechung zur Sprache ___.", o: ["bringen", "kommen", "nehmen", "machen"] },
          { f: "Die Firma muss sofort Maßnahmen ___.", o: ["ergreifen", "greifen", "treten", "stellen"] },
          { f: "Bitte ___ Sie Kontakt mit Frau Demir auf.", o: ["nehmen", "geben", "machen", "bringen"] },
          { f: "Jeder kann einen Beitrag zum Umweltschutz ___.", o: ["leisten", "geben", "stellen", "treffen"] },
          { f: "Bitte ___ Sie mir bis Montag Bescheid.", o: ["geben", "sagen", "machen", "bringen"] }
        ] },
      { id: "n2", typ: "wahl", titel: "Nominal ↔ verbal", minuten: 5,
        anleitung: "Welcher Satz hat dieselbe Bedeutung?",
        items: [
          { f: "Zur Erfassung nutzen Sie die App.", o: ["Um die Zeit zu erfassen, nutzen Sie die App.", "Nachdem Sie die Zeit erfasst haben, nutzen Sie die App.", "Obwohl Sie die Zeit erfassen, nutzen Sie die App."] },
          { f: "Bei Fragen wenden Sie sich an Frau Demir.", o: ["Wenn Sie Fragen haben, wenden Sie sich an Frau Demir.", "Weil Sie Fragen hatten, wenden Sie sich an Frau Demir.", "Damit Sie Fragen haben, wenden Sie sich an Frau Demir."] },
          { f: "Nach Abschluss der Schulung erhalten Sie ein Zertifikat.", o: ["Nachdem die Schulung abgeschlossen ist, erhalten Sie ein Zertifikat.", "Bevor die Schulung beginnt, erhalten Sie ein Zertifikat.", "Während der Schulung erhalten Sie ein Zertifikat."] },
          { f: "Hinsichtlich des Datenschutzes gibt es Bedenken.", o: ["Was den Datenschutz betrifft, gibt es Bedenken.", "Trotz des Datenschutzes gibt es Bedenken.", "Ohne Datenschutz gibt es Bedenken."] },
          { f: "In Absprache mit der Abteilung können Sie frei nehmen.", o: ["Wenn Sie es mit der Abteilung abgesprochen haben, können Sie frei nehmen.", "Ohne die Abteilung zu fragen, können Sie frei nehmen.", "Statt mit der Abteilung zu sprechen, können Sie frei nehmen."] },
          { f: "Aufgrund neuer Gesetze ändert sich die Zeiterfassung.", o: ["Weil es neue Gesetze gibt, ändert sich die Zeiterfassung.", "Obwohl es neue Gesetze gibt, ändert sich die Zeiterfassung.", "Damit es neue Gesetze gibt, ändert sich die Zeiterfassung."] },
          { f: "Um Fehler zu vermeiden, gibt es Schulungen.", o: ["Zur Vermeidung von Fehlern gibt es Schulungen.", "Trotz der Vermeidung von Fehlern gibt es Schulungen.", "Nach der Vermeidung der Fehler gibt es Schulungen."] },
          { f: "Ohne dass man sich vorher anmeldet, ist keine Teilnahme möglich.", o: ["Ohne vorherige Anmeldung ist keine Teilnahme möglich.", "Mit vorheriger Anmeldung ist keine Teilnahme möglich.", "Wegen der Anmeldung ist keine Teilnahme möglich."] }
        ] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "lesen", icon: "📄", titel: "Lesen im Prüfungsformat", minuten: 20,
    tafel: [
      { titel: "Prüfungstipps Lesen", html: `<ol class="schritte"><li>Zuerst die <b>Aufgabe</b> lesen und Schlüsselwörter markieren.</li><li>Den Text <b>überfliegen</b>: Worum geht es in jedem Absatz?</li><li>Die passende <b>Textstelle</b> suchen – die Lösung steht oft mit <b>anderen Wörtern</b> da (Umschreibung!).</li><li>Achtung bei <b>Lockwörtern</b>: gleiches Wort, andere Aussage.</li><li>Jede Antwort im Text <b>belegen</b>: „Absatz 3, Satz 2“.</li></ol>
        <p class="klein">Den Text gibt es auf dem Handy und gleich hier an der Tafel.</p>` },
      { titel: "📄 Mitteilung: digitale Zeiterfassung", html: textHtml }
    ],
    aufgaben: [
      { id: "l1", typ: "wahl", titel: "Lesen: a, b oder c?", minuten: 10, lesetext: TEXT,
        anleitung: "Lies den Text (oben aufklappbar). Welche Antwort passt? Suche die Stelle im Text.",
        items: [
          { f: "Warum wird die digitale Zeiterfassung eingeführt?", o: ["Das Gesetz verlangt eine vollständige Dokumentation.", "Die Stundenzettel gingen oft verloren.", "Die Beschäftigten haben es sich gewünscht."], tipp: "Absatz 1: „gesetzliche Verpflichtung“" },
          { f: "Wie erfassen Beschäftigte im Außendienst ihre Zeiten?", o: ["nur über die App", "am Terminal am Eingang", "weiter mit dem Stundenzettel"], tipp: "Absatz 2, letzter Satz: „ausschließlich“ = nur" },
          { f: "Was gilt für Pausen?", o: ["Sie werden erfasst, eine Genehmigung ist nicht nötig.", "Sie müssen vorher genehmigt werden.", "Sie werden nicht erfasst."], tipp: "Absatz 2" },
          { f: "Die Schulungen …", o: ["sind Pflicht und zählen als Arbeitszeit.", "sind freiwillig und finden nach Feierabend statt.", "werden vom Betriebsrat organisiert."], tipp: "Absatz 3: „verpflichtend“, „gilt als Arbeitszeit“" },
          { f: "Wer an keinem Schulungstermin teilnehmen kann, …", o: ["bekommt eine Einzeleinweisung.", "muss die Schulung selbst bezahlen.", "darf das System nicht benutzen."] },
          { f: "Wofür werden die erfassten Daten verwendet?", o: ["nur für die Abrechnung der Arbeitszeit", "auch zur Kontrolle der Leistung", "für die Planung von Schulungen"], tipp: "Absatz 4: „ausschließlich zur Abrechnung … nicht zur Leistungskontrolle“" },
          { f: "Was können Beschäftigte mit Überstunden machen?", o: ["Sie können sie nach Absprache mit Freizeit ausgleichen.", "Sie müssen sie immer auszahlen lassen.", "Sie verfallen am Monatsende."], tipp: "Absatz 5: „Statt sie auszahlen zu lassen …“" }
        ] },
      { id: "l2", typ: "wahl", titel: "Lesen: richtig oder falsch?", minuten: 5, lesetext: TEXT,
        anleitung: "Richtig oder falsch? Belege deine Antwort mit dem Text.",
        items: [
          { f: "Die Stundenzettel aus Papier werden weiter benutzt.", o: ["falsch", "richtig"], tipp: "„Die bisherigen Stundenzettel … entfallen.“" },
          { f: "Für die Schulung meldet man sich über die Vorgesetzten an.", o: ["richtig", "falsch"] },
          { f: "Der Betriebsrat war gegen die digitale Zeiterfassung.", o: ["falsch", "richtig"], tipp: "„Der Betriebsrat hat der Einführung zugestimmt.“" },
          { f: "Überstunden werden automatisch auf dem Arbeitszeitkonto gebucht.", o: ["richtig", "falsch"], tipp: "„gutgeschrieben“ = gebucht" },
          { f: "Die Schulungstermine bekommt man per Post.", o: ["falsch", "richtig"], tipp: "„Die Termine finden Sie im Intranet.“" },
          { f: "Bei Fragen ist Frau Demir aus der Personalabteilung zuständig.", o: ["richtig", "falsch"] }
        ] },
      { id: "l3", typ: "sprechen", titel: "Blitzrunde: Ihre Meinung", minuten: 4,
        anleitung: "Ich ziehe einen Namen. Mikro an – Meinung mit Begründung (weil / da / deshalb).",
        saetze: ["Finden Sie die digitale Zeiterfassung gut? Warum (nicht)?", "Verstehen Sie die Bedenken wegen des Datenschutzes?", "Überstunden: lieber Geld oder Freizeit?", "Sollten Schulungen immer Arbeitszeit sein?"] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "schreiben", icon: "✍️", titel: "Prüfung Schreiben: E-Mail an die Personalabteilung", minuten: 12,
    tafel: [
      { titel: "✍️ Die Aufgabe (wie in der Prüfung)", html: `<div class="box-blau"><b>Situation:</b> Sie können an keinem Schulungstermin im Januar teilnehmen. Schreiben Sie an <b>Frau Demir</b> (Personalabteilung).</div>
        <ul><li>Grund nennen</li><li>um eine <b>Einzeleinweisung</b> bitten</li><li>einen Termin vorschlagen</li><li>eine Frage zur App stellen</li></ul>
        <h3>Aufbau einer formellen E-Mail</h3><table>
        <tr><td><b>Betreff</b></td><td>Schulung digitale Zeiterfassung – Bitte um Einzeleinweisung</td></tr>
        <tr><td><b>Anrede</b></td><td>Sehr geehrte Frau Demir,</td></tr>
        <tr><td><b>Anlass</b></td><td>ich beziehe mich auf die Mitteilung zur digitalen Zeiterfassung.</td></tr>
        <tr><td><b>Anliegen + Grund</b></td><td>Leider kann ich an keinem Termin teilnehmen, da ich im Januar …</td></tr>
        <tr><td><b>Bitte / Vorschlag</b></td><td>Wäre es möglich, … ? · Ich würde Ihnen … vorschlagen.</td></tr>
        <tr><td><b>Frage</b></td><td>Außerdem hätte ich eine Frage zu …</td></tr>
        <tr><td><b>Schluss + Gruß</b></td><td>Vielen Dank im Voraus. · Mit freundlichen Grüßen</td></tr></table>` }
    ],
    aufgaben: [
      { id: "s1", typ: "wahl", titel: "Was passt in eine formelle E-Mail?", minuten: 5,
        anleitung: "Wähle die passendste Formulierung für eine E-Mail an die Personalabteilung.",
        items: [
          { f: "Anrede", o: ["Sehr geehrte Frau Demir,", "Hallo Frau Demir!!", "Liebe Frau Demir,", "Hi,"] },
          { f: "Anlass nennen", o: ["Ich beziehe mich auf Ihre Mitteilung vom 15. Dezember.", "Ich habe da was gelesen.", "Also, wegen der Sache mit der Zeit …", "Ihre Mitteilung war echt nervig."] },
          { f: "Grund nennen", o: ["Leider kann ich an keinem Termin teilnehmen, da ich im Januar im Außendienst bin.", "Ich habe keine Lust auf die Schulung.", "Die Termine passen mir halt nicht.", "Ich komme nicht."] },
          { f: "Höflich bitten", o: ["Wäre es möglich, eine Einzeleinweisung zu bekommen?", "Geben Sie mir eine Einzeleinweisung!", "Ich will eine Einzeleinweisung.", "Einzeleinweisung, bitte schnell."] },
          { f: "Vorschlag machen", o: ["Ich könnte am 5. Februar um 9 Uhr zu Ihnen kommen.", "Sie kommen am 5. Februar zu mir.", "Machen wir irgendwann.", "Wann Sie wollen, egal."] },
          { f: "Schluss", o: ["Vielen Dank im Voraus für Ihre Unterstützung.", "Danke, tschüss!", "Antworten Sie bald!", "Das war's."] },
          { f: "Gruß", o: ["Mit freundlichen Grüßen", "Liebe Grüße und Küsse", "Bis dann!", "Ciao"] },
          { f: "Betreff", o: ["Bitte um Einzeleinweisung – digitale Zeiterfassung", "Hallo!!!", "Frage", "WICHTIG!!!"] }
        ] },
      { id: "s2", typ: "sortieren", titel: "Welcher Teil der E-Mail?", minuten: 5,
        anleitung: "Ordne die Sätze dem richtigen Teil der E-Mail zu.",
        hinweis: "Einleitung: Anlass/Bezug. Hauptteil: Grund, Bitte, Vorschlag, Frage. Schluss: Dank, Ausblick, Gruß.",
        koerbe: [{ k: "e", t: "Einleitung" }, { k: "h", t: "Hauptteil" }, { k: "s", t: "Schluss" }],
        items: [
          { t: "Ich beziehe mich auf Ihre Mitteilung zur digitalen Zeiterfassung.", k: "e" },
          { t: "Ich wende mich an Sie, weil ich eine Frage zur Schulung habe.", k: "e" },
          { t: "Leider bin ich im Januar im Außendienst.", k: "h" },
          { t: "Wäre es möglich, eine Einzeleinweisung zu bekommen?", k: "h" },
          { t: "Außerdem möchte ich wissen, ob die App auch offline funktioniert.", k: "h" },
          { t: "Vielen Dank im Voraus für Ihre Unterstützung.", k: "s" },
          { t: "Ich freue mich auf Ihre Antwort.", k: "s" },
          { t: "Mit freundlichen Grüßen", k: "s" }
        ] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "sprechen", icon: "🗣️", titel: "Prüfung Sprechen: gemeinsam planen", minuten: 10,
    tafel: [
      { titel: "🗣️ Gemeinsam etwas planen (Prüfungsteil)", html: `<p>Zu zweit im <b>Breakout-Raum</b>. Ihr plant zusammen. Wichtig in der Prüfung: <b>Vorschläge machen, reagieren, sich einigen</b>.</p>
        <table><tr><th>Vorschlag</th><th>zustimmen</th><th>widersprechen</th><th>einigen</th></tr>
        <tr><td>Ich schlage vor, dass …<br>Wie wäre es, wenn …?<br>Wir könnten …</td><td>Gute Idee!<br>Da hast du recht.<br>Einverstanden.</td><td>Ich bin nicht sicher, ob …<br>Das finde ich schwierig, weil …<br>Wäre es nicht besser, …?</td><td>Also machen wir es so: …<br>Dann einigen wir uns auf …</td></tr></table>` }
    ],
    aufgaben: [
      { id: "p1", typ: "partner", titel: "Breakout: Gemeinsam planen", minuten: 9,
        anleitung: "Zu zweit: Karte für Karte. A beginnt mit einem Vorschlag, B reagiert. Einigt euch am Ende auf eine Lösung. Nächste Karte → Rollen tauschen.",
        karten: [
          K("Einarbeitung einer neuen Kollegin", "Ihr plant die erste Woche einer neuen Kollegin. Mach einen Vorschlag: Wer zeigt ihr was? Wann ist die Schulung zur Zeiterfassung?", ["Ich schlage vor, dass sie am ersten Tag …", "Wie wäre es, wenn …?", "Damit sie sich wohlfühlt, könnten wir …"],
            "Reagiere, mach einen Gegenvorschlag und einigt euch.", ["Gute Idee, aber …", "Wäre es nicht besser, …?", "Dann einigen wir uns auf …"]),
          K("Schulung organisieren", "Ihr organisiert die Schulung zur App für 20 Kolleginnen und Kollegen. Schlag Termin, Raum und Ablauf vor.", ["Wir könnten zwei Gruppen machen, um …", "Am besten wäre …, weil …"],
            "Denk an: Schichtarbeit, Außendienst, Kolleginnen mit wenig Deutsch.", ["Das ist schwierig, weil …", "Damit alle teilnehmen können, …", "Einverstanden, dann …"]),
          K("Problem lösen: zu viele Überstunden", "In eurem Team gibt es seit Wochen viele Überstunden. Schlag Lösungen vor.", ["Statt immer länger zu arbeiten, könnten wir …", "Ich schlage vor, dass wir mit der Chefin …"],
            "Bewerte die Vorschläge und bring eigene Ideen ein.", ["Das finde ich gut, aber …", "Ohne mehr Personal …", "Also machen wir es so: …"])
        ] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "forum", icon: "💬", titel: "Forumsbeitrag: Meinung schreiben", minuten: 30,
    tafel: [
      { titel: "💬 So ist ein Forumsbeitrag aufgebaut", html: `<table><tr><th>Teil</th><th>Redemittel</th></tr>
        <tr><td><b>1 · Einstieg / Bezug</b></td><td>Hallo zusammen, · Ich habe den Beitrag von … gelesen. · Zu der Frage, ob …, möchte ich Folgendes sagen:</td></tr>
        <tr><td><b>2 · Meinung</b></td><td>Meiner Meinung nach … · Ich bin der Ansicht, dass … · Aus meiner Sicht …</td></tr>
        <tr><td><b>3 · Argumente dafür</b></td><td>Dafür spricht, dass … · Ein großer Vorteil ist, dass … · Außerdem …</td></tr>
        <tr><td><b>4 · Argumente dagegen</b></td><td>Allerdings muss man bedenken, dass … · Dagegen spricht, dass … · Andererseits …</td></tr>
        <tr><td><b>5 · Beispiel / Erfahrung</b></td><td>Ein gutes Beispiel dafür ist … · Ich habe selbst erlebt, dass … · In meiner Firma …</td></tr>
        <tr><td><b>6 · Fazit</b></td><td>Alles in allem … · Zusammenfassend lässt sich sagen, dass … · Deshalb bin ich dafür/dagegen, … zu …</td></tr></table>
        <div class="hinweis">Forum = <b>neutral-höflich</b>: „du/ihr“ ist okay, aber keine Beleidigungen, kein „Quatsch!“. Benutzen Sie <b>Konnektoren</b> (einerseits – andererseits, deshalb, sodass, obwohl) und gern <b>um … zu</b> und einen <b>Nominalausdruck</b>.</div>` },
      { titel: "Die Aufgabe heute", html: `<div class="box-blau"><b>Forum für Berufstätige:</b> „Digitale Zeiterfassung – mehr Fairness oder mehr Kontrolle?“</div>
        <div class="bsp"><b>Marco schreibt:</b> „Bei uns wird jetzt jede Minute erfasst. Ich fühle mich wie unter Beobachtung. Früher ging es doch auch ohne!“</div>
        <ul><li>auf Marco reagieren</li><li>Ihre Meinung</li><li>Argumente dafür und dagegen</li><li>ein Beispiel / eigene Erfahrung</li><li>Fazit</li></ul><p class="klein">Ca. 130–180 Wörter · 15–20 Minuten · in der Schreibwerkstatt schreiben und abgeben</p>` }
    ],
    aufgaben: [
      { id: "f1", typ: "sortieren", titel: "Welcher Teil des Beitrags?", minuten: 5,
        anleitung: "Zu welchem Teil des Forumsbeitrags passt der Satz?",
        hinweis: "Einstieg = Bezug auf das Thema. Meinung = ich finde / meiner Meinung nach. Dafür = Vorteile, Beispiele. Dagegen = allerdings, dagegen spricht. Fazit = alles in allem, zusammenfassend.",
        koerbe: [{ k: "e", t: "Einstieg" }, { k: "m", t: "Meinung" }, { k: "a", t: "Dafür / Beispiel" }, { k: "g", t: "Dagegen" }, { k: "f", t: "Fazit" }],
        items: [
          { t: "Ich habe euren Beitrag zur Zeiterfassung mit Interesse gelesen.", k: "e" },
          { t: "Zu der Frage, ob Überstunden erfasst werden sollten, möchte ich Folgendes sagen:", k: "e" },
          { t: "Meiner Meinung nach ist die digitale Zeiterfassung ein Fortschritt.", k: "m" },
          { t: "Ich bin der Ansicht, dass jede Arbeitsminute bezahlt werden sollte.", k: "m" },
          { t: "Dafür spricht vor allem, dass Überstunden nicht mehr verloren gehen.", k: "a" },
          { t: "In meiner Firma zum Beispiel gibt es dadurch viel weniger Streit.", k: "a" },
          { t: "Allerdings muss man bedenken, dass sich manche kontrolliert fühlen.", k: "g" },
          { t: "Dagegen spricht, dass ältere Kollegen mit der App Probleme haben könnten.", k: "g" },
          { t: "Alles in allem überwiegen für mich die Vorteile.", k: "f" },
          { t: "Zusammenfassend lässt sich sagen, dass Fairness wichtiger ist als Bequemlichkeit.", k: "f" }
        ] },
      { id: "f2", typ: "wahl", titel: "Die passende Formulierung", minuten: 5,
        anleitung: "Welche Formulierung passt in einen Forumsbeitrag?",
        items: [
          { f: "Meinung äußern", o: ["Meiner Meinung nach ist das ein Fortschritt.", "Das ist doch totaler Quatsch!", "Keine Ahnung, ist mir egal.", "Jeder Idiot weiß doch, dass …"] },
          { f: "Gegenargument einleiten", o: ["Allerdings muss man auch sehen, dass …", "Deshalb …", "Zum Beispiel …", "Zuerst …"] },
          { f: "Ein Beispiel geben", o: ["Ein gutes Beispiel dafür ist …", "Im Gegensatz dazu …", "Zusammenfassend …", "Trotzdem …"] },
          { f: "Fazit", o: ["Alles in allem …", "Erstens …", "Außerdem …", "Zum Beispiel …"] },
          { f: "Auf einen anderen Beitrag reagieren", o: ["Ich verstehe Marco gut, wenn er schreibt, dass …", "Marco hat keine Ahnung.", "Was Marco sagt, ist egal.", "Marco, du nervst."] },
          { f: "Zustimmen mit Einschränkung", o: ["Da hast du zwar recht, aber …", "Das stimmt überhaupt nicht!", "Genau, genau, genau!", "Ja."] },
          { f: "Einen Vorteil nennen", o: ["Ein großer Vorteil ist, dass …", "Ein großer Nachteil ist, dass …", "Leider ist es so, dass …", "Ich bezweifle, dass …"] },
          { f: "Von eigener Erfahrung berichten", o: ["Ich habe selbst erlebt, dass …", "Man sagt, dass …", "Es ist bekannt, dass …", "Laut Gesetz …"] }
        ] },
      { id: "f3", typ: "fehler", titel: "Fehlerdetektiv: ein Forumsbeitrag", minuten: 5,
        anleitung: "In diesem Forumsbeitrag sind 7 Fehler. Tippe auf jedes falsche Wort.",
        text: "Hallo zusammen, ich habe den Beitrag von Marco gelesen und möchte [mein>meine] Meinung dazu sagen. Ich finde die digitale Zeiterfassung grundsätzlich sinnvoll. Einerseits werden Überstunden genau erfasst, [deshalb>sodass] niemand umsonst arbeitet. Andererseits [ich verstehe>verstehe ich] die Bedenken hinsichtlich [dem>des] Datenschutzes. In meiner alten Firma haben wir die Stunden auf Papier aufgeschrieben, [um>ohne] dass jemand sie kontrolliert hat. Das war bequem, aber nicht fair. Wichtig ist, dass die Daten nur zur Abrechnung [verwenden>verwendet] werden. Alles in allem bin ich dafür, die Zeiterfassung überall [einführen>einzuführen].",
        hinweise: ["die Meinung (feminin, Akkusativ) → meine", "Folge im Nebensatz (Verb am Ende) → sodass; „deshalb“ braucht das Verb direkt danach", "Andererseits steht auf Position 1 → danach das Verb: verstehe ich", "hinsichtlich + Genitiv → des Datenschutzes", "ohne dass + Nebensatz; „um“ nur mit „zu“ + Infinitiv", "Passiv: werden + Partizip II → verwendet werden", "dafür sein, etwas zu tun → Infinitiv mit zu: einzuführen"] },
      { id: "f4", typ: "schreiben", titel: "Jetzt schreiben: Ihr Forumsbeitrag", minuten: 18, aufgabe: "forum-zeiterfassung", worte: "130–180",
        situation: "Forum für Berufstätige: „Digitale Zeiterfassung – mehr Fairness oder mehr Kontrolle?“\nMarco schreibt: „Bei uns wird jetzt jede Minute erfasst. Ich fühle mich wie unter Beobachtung. Früher ging es doch auch ohne!“",
        punkte: ["auf Marco reagieren", "Ihre Meinung", "Argumente dafür und dagegen", "Beispiel oder eigene Erfahrung", "Fazit", "mindestens ein Satz mit um … zu / ohne … zu und ein Nominalausdruck"] }
    ] },
  /* ---------------------------------------------------------------- */
  { id: "quiz", icon: "⚡", titel: "Abschluss-Quiz & Hausaufgabe", minuten: 6,
    tafel: [
      { titel: "⚡ Quiz – läuft automatisch", html: `<p>20 Sekunden pro Frage, dann die Lösung. Alle antworten am Handy.</p>` },
      { titel: "🏠 Hausaufgabe", html: `<p>Übungszentrale → <b>Schreiben</b> → <b>„E-Mail: Bitte um Einzeleinweisung“</b> (ca. 120–150 Wörter).</p><p class="klein">Benutzen Sie mindestens einen Satz mit <b>um … zu / damit</b> und zwei <b>Nominalausdrücke</b>. Abgeben – ich korrigiere und gebe frei.</p>` }
    ],
    aufgaben: [
      { id: "q1", typ: "quiz", auto: 20, titel: "Abschluss-Quiz", minuten: 0,
        items: [
          { f: "Ich gehe früher los, ___ den Bus zu bekommen.", o: ["um", "damit", "ohne", "statt dass"] },
          { f: "Er spricht laut, ___ alle ihn hören.", o: ["damit", "um", "ohne", "statt"] },
          { f: "Sie unterschrieb, ___ den Vertrag zu lesen.", o: ["ohne", "um", "damit", "ohne dass"] },
          { f: "___ zu warten, rief er direkt beim Chef an.", o: ["Statt", "Um", "Damit", "Ohne dass"] },
          { f: "Vergiss nicht, die Arbeitszeit ___!", o: ["zu erfassen", "erfassen", "zu erfasst", "erfasst"] },
          { f: "Bedenken ___", o: ["äußern", "stellen", "treffen", "geben"] },
          { f: "in Kraft ___", o: ["treten", "kommen", "bringen", "nehmen"] },
          { f: "„Zur Erfassung nutzen Sie die App.“ =", o: ["Um die Zeit zu erfassen, …", "Nachdem Sie erfasst haben, …", "Obwohl Sie erfassen, …", "Wenn Sie erfasst wurden, …"] },
          { f: "„ausschließlich“ bedeutet …", o: ["nur", "meistens", "nie", "zusätzlich"] },
          { f: "Die Teilnahme ist ___. (Pflicht)", o: ["verpflichtend", "verpflichtet", "pflichtig", "verpflichtlich"] },
          { f: "Passender Gruß in einer formellen E-Mail:", o: ["Mit freundlichen Grüßen", "Liebe Grüße", "Bis bald!", "Tschüss"] },
          { f: "„Wäre es möglich, …?“ ist …", o: ["eine höfliche Bitte", "ein Befehl", "eine Beschwerde", "ein Dank"] }
        ] }
    ] }
  ]
};
})();
