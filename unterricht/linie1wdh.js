/* LIVE-UNTERRICHT · Linie 1 Beruf B1/B2 – große Wiederholung (8 Stunden) – automatisch aus den Einzellektionen (trainings/*.json) erzeugt, Spiele + Sprechkarten ergänzt */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
const K = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
window.UNTERRICHT_PLAENE["linie1wdh"] = {
 "id": "linie1wdh",
 "titel": "Linie 1 Beruf B1/B2 – große Wiederholung (8 Stunden)",
 "minuten": 462,
 "online": true,
 "sitzungen": 4,
 "bloecke": [
  {
   "id": "umzugi1",
   "sitzung": 1,
   "icon": "📦",
   "titel": "L1 · Umzug ins neue Büro",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Etwas machen lassen",
     "html": "<ul><li><b>lassen + Infinitiv:</b> Jemand anderes macht es für mich. – Wir <b>lassen</b> die Böden <b>abschleifen</b>.</li><li>Wer es macht, steht mit <b>von + Dativ</b>: Wir lassen die Wände <b>von einem Spezialisten</b> sanieren.</li><li><b>Perfekt:</b> haben + Infinitiv + <b>lassen</b> – Wir <b>haben</b> die Küche renovieren <b>lassen</b>. (nicht: gelassen)</li><li>Selbst machen ↔ machen lassen: Die Computer schließen wir <b>selbst</b> an, den Server <b>lassen</b> wir <b>installieren</b>.</li></ul>"
    },
    {
     "titel": "Angaben im Satz: Wann – warum – wie – wo",
     "html": "<ul><li>Reihenfolge im Mittelfeld: <b>Zeit – Grund – Art und Weise – Ort</b> (te – ka – mo – lo)</li><li>Ich bin <b>vor einem Monat</b> <b>aus beruflichen Gründen</b> <b>spontan</b> <b>nach Stralsund</b> gezogen.</li><li>Die <b>Akkusativergänzung</b> steht meistens vor der Ortsangabe: Ich habe trotz der hohen Preise schnell <b>eine Wohnung</b> in der Altstadt gefunden.</li><li>Jede Angabe kann auf <b>Position 1</b> stehen – dann folgt das Verb: <b>Aus beruflichen Gründen</b> bin ich …</li></ul>"
    },
    {
     "titel": "Mit der Umzugsfirma sprechen",
     "html": "<ul><li><b>Angebot einholen:</b> Ich würde gern ein Angebot für einen Umzug einholen. · Könnten Sie mir bitte ein Angebot schicken?</li><li><b>Firma fragt nach:</b> Wo genau ist Ihr Büro? · Im wievielten Stock? · An welchem Termin wollen Sie umziehen? · Wie groß ist das jetzige Büro?</li><li><b>Details klären:</b> Die Spülmaschine nehmen wir mit. · Können Sie die alten Regale entsorgen? · Wo können wir parken? · Packen Sie die Kartons selbst?</li><li><b>Verhandeln:</b> Sind Sie bezüglich des Termins flexibel? · Haben Sie beim Preis noch etwas Spielraum? – Wir sind bis … ausgebucht. · Wir können Ihnen beim Termin entgegenkommen. · Wir haben Fixpreise.</li></ul>"
    },
    {
     "titel": "Passiv mit Modalverb",
     "html": "<ul><li>Die Türklinke <b>muss repariert werden</b>. = Man muss die Türklinke reparieren.</li><li>Der Rollladen <b>kann nicht hochgezogen werden</b>. · Die Heizung <b>muss entlüftet werden</b>.</li></ul>"
    },
    {
     "titel": "Eine E-Mail an die Hausverwaltung",
     "html": "<ul><li><b>Einleitung:</b> Ich beziehe mich auf unser heutiges Telefongespräch. · Wie soeben telefonisch besprochen …</li><li><b>Grund:</b> Hiermit möchte ich Sie bitten … · Ich möchte Sie noch einmal daran erinnern, … · Wir hatten vereinbart, dass …</li><li><b>Problem schildern:</b> Leider … · Wir können deshalb … nicht benutzen.</li><li><b>Bitte um schnelle Erledigung:</b> Deshalb bitte ich Sie dringend, so schnell wie möglich …</li><li><b>Erreichbarkeit:</b> Falls Sie Rückfragen haben, erreichen Sie mich unter … · Wir sind täglich von … bis … Uhr im Büro.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "umzugi1",
     "typ": "wahl",
     "titel": "📖 Lesen: Hallo ihr beiden,",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Hallo ihr beiden,",
      "absaetze": [
       "nochmals herzlichen Glückwunsch zum neuen Büro! Übrigens habe ich auch Neuigkeiten: Ich bin vor einem Monat aus beruflichen Gründen ziemlich spontan nach Stralsund gezogen. Ich habe hier einen tollen Job in einer Firma mit knapp 100 Mitarbeitenden bekommen, die spezielle Möbel für Menschen mit Behinderungen herstellt. Ich bin für den Einkauf verantwortlich und kann sehr selbstständig arbeiten. Den Kontakt habe ich bei einer Fortbildung bekommen. Trotz der hohen Mietpreise habe ich schnell eine günstige Wohnung in der Altstadt gefunden. Ich freue mich schon auf eure Einweihungsparty!",
       "Liebe Grüße\nAdil"
      ]
     },
     "items": [
      {
       "f": "Warum ist Adil umgezogen?",
       "o": [
        "aus beruflichen Gründen",
        "aus Liebe",
        "wegen der Miete",
        "wegen einer Fortbildung"
       ]
      },
      {
       "f": "Wofür ist er verantwortlich?",
       "o": [
        "für den Einkauf",
        "für die Produktion",
        "für die Fortbildungen",
        "für das Personal"
       ]
      },
      {
       "f": "Wie hat er die Firma kennengelernt?",
       "o": [
        "bei einer Fortbildung",
        "über eine Anzeige",
        "durch Freunde",
        "über ein Jobportal"
       ]
      }
     ]
    },
    {
     "id": "umzugi2",
     "typ": "wahl",
     "titel": "Grammatik: Etwas machen lassen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Eine Party, bei der man neue Räume zum ersten Mal mit Gästen feiert, heißt …",
       "o": [
        "Einweihungsparty.",
        "Abschiedsparty.",
        "Umzugsparty.",
        "Eröffnungsrede."
       ]
      },
      {
       "f": "Wir ___ die Leitungen von einer Elektrikerin legen.",
       "o": [
        "lassen",
        "lässt",
        "gelassen",
        "lasst"
       ]
      },
      {
       "f": "Wir haben die Küche letzten Monat renovieren ___.",
       "o": [
        "lassen",
        "gelassen",
        "zu lassen",
        "lässt"
       ]
      },
      {
       "f": "Mein Bruder ___ sich die Haare immer beim selben Friseur schneiden.",
       "o": [
        "lässt",
        "lasst",
        "lassen",
        "ließen"
       ]
      },
      {
       "f": "„Wände streiche ich selbst, aber Fliesen legen – das kann ich nicht.“ Was macht die Person?",
       "o": [
        "Sie lässt die Fliesen von einem Fliesenleger legen.",
        "Sie legt die Fliesen selbst.",
        "Sie lässt die Wände streichen.",
        "Sie macht gar nichts selbst."
       ]
      },
      {
       "f": "Die Firma fragt: „Wo können wir am Umzugstag parken?“ Was ist eine passende Antwort?",
       "o": [
        "Im Hof gibt es zwei Parkplätze, die wir für Sie reservieren.",
        "Im fünften Stock.",
        "Ja, wir packen selbst.",
        "Am liebsten im Oktober."
       ]
      },
      {
       "f": "Welcher Satz folgt der Regel?",
       "o": [
        "Wir ziehen nächste Woche wegen der Miete in ein neues Büro.",
        "Wir ziehen in ein neues Büro wegen der Miete nächste Woche.",
        "Wir ziehen wegen der Miete in ein neues Büro nächste Woche.",
        "Wir ziehen in ein neues Büro nächste Woche wegen der Miete."
       ]
      }
     ]
    },
    {
     "id": "umzugi3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "in der neuen Kaffeeküche",
        "kann",
        "man",
        "sich",
        "das Essen",
        "warm machen"
       ],
       "a": [
        "in der neuen Kaffeeküche kann man sich das Essen warm machen"
       ],
       "p": "."
      },
      {
       "w": [
        "die Böden",
        "lassen",
        "wir",
        "von einem Handwerker",
        "abschleifen"
       ],
       "a": [
        "die Böden lassen wir von einem Handwerker abschleifen"
       ],
       "p": "."
      },
      {
       "w": [
        "wir",
        "haben",
        "den Server",
        "von einem Techniker",
        "installieren",
        "lassen"
       ],
       "a": [
        "wir haben den Server von einem Techniker installieren lassen"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "bin",
        "vor einem Monat",
        "aus beruflichen Gründen",
        "spontan",
        "nach Stralsund",
        "gezogen"
       ],
       "a": [
        "ich bin vor einem Monat aus beruflichen Gründen spontan nach Stralsund gezogen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "rundum1",
   "sitzung": 1,
   "icon": "🕐",
   "titel": "L2 · Rund um die Uhr geöffnet",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Verneinung mit nicht",
     "html": "<ul><li><b>Teilverneinung:</b> nicht steht <b>links</b> vom Element, das verneint wird. – Ich kaufe <b>nicht im Supermarkt</b> ein. · Ich heiße <b>nicht Otto</b>.</li><li><b>Satzverneinung:</b> nicht steht am <b>Satzende</b> oder <b>vor dem zweiten Teil der Satzklammer</b>. – Ich vergesse den Einkauf <b>nicht</b>. · Ich kaufe morgen <b>nicht ein</b>.</li><li>Vor Adjektiven und Adverbien der Art und Weise: Anna arbeitet <b>nicht freiberuflich</b>.</li><li>Vor Präpositionalergänzungen und Ortsangaben: Sie arbeitet <b>nicht in einer Redaktion</b>.</li></ul>"
    },
    {
     "titel": "Negationswörter",
     "html": "<ul><li>jemand / alle ↔ <b>niemand</b></li><li>etwas / alles ↔ <b>nichts</b></li><li>immer ↔ <b>nie / niemals</b></li><li>überall ↔ <b>nirgends / nirgendwo</b></li><li>Kurze Antwort: Warst du schon mal in Potsdam? – Nein, leider noch <b>nie</b>.</li></ul>"
    },
    {
     "titel": "Arbeitszeiten aushandeln",
     "html": "<ul><li>Ich kann am … arbeiten. · Also, ich könnte am … von … bis … Uhr. · Ich kann … übernehmen.</li><li>Am … kann ich leider nicht, weil … · Ich habe am … einen Termin. Aber am … kann ich. · Am …? Das geht bei mir nicht. Aber …</li></ul>"
    },
    {
     "titel": "Arbeitsaufträge",
     "html": "<ul><li><b>geben:</b> Bitte rufen Sie Frau … an. · Könnten Sie bitte heute …? · Wäre es möglich, dass Sie …? · … Geht das?</li><li><b>entgegennehmen:</b> Ja, natürlich. Das mache ich. · Ja, das erledige ich sofort. · Selbstverständlich.</li><li><b>verhandeln:</b> Das kann ich leider erst später erledigen. · Ja, aber dafür brauche ich mehr Zeit. · Tut mir leid, dafür bin ich nicht zuständig.</li><li><b>Verständnis sichern:</b> Haben Sie noch Fragen? · Ist alles klar? · <b>Nachfragen:</b> Haben Sie schon … erledigt? · Sind Sie fertig mit …?</li></ul>"
    },
    {
     "titel": "Wichtige Wörter zur Selbstständigkeit",
     "html": "<ul><li>einen Laden <b>betreiben</b> · ein Geschäft <b>gründen</b> · die <b>Buchführung</b> machen · der <b>Lieferant</b> · die <b>Filiale</b> · die <b>Lage</b> · der <b>Pachtvertrag</b> · das <b>Sortiment</b> · der <b>Businessplan</b> · finanzielle <b>Rücklagen</b> · <b>pleitegehen</b> · einen <b>Kredit</b> aufnehmen</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "rundum1",
     "typ": "wahl",
     "titel": "📖 Lesen: Jonas' Blog: Mein Lieblingsladen",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Jonas' Blog: Mein Lieblingsladen",
      "absaetze": [
       "Heute stelle ich euch Leylas Kiosk vor – direkt bei mir um die Ecke in Hamburg-Altona. Für alle, die nicht aus Hamburg kommen: Hier sagt man oft „Kiosk“ zu einem kleinen Laden, der viel länger geöffnet hat als normale Geschäfte, manchmal sogar die ganze Nacht.",
       "Bei Leyla bekommt man fast alles, was man im Alltag braucht: Milch, Brot, Obst, Zeitungen, Getränke und natürlich Süßigkeiten. Am Sonntagabend keine Batterien mehr für die Taschenlampe? Kein Problem!",
       "Der Kiosk ist aber mehr als ein Laden. Im Sommer sitzen abends die Nachbarn auf der Bank davor, Studierende und Rentner kommen ins Gespräch. Leyla kennt fast alle Kunden mit Namen und hat immer Zeit für ein kurzes Gespräch.",
       "Für mich ist der Kiosk ein Glück: Ich bin Grafiker und arbeite freiberuflich. Meine Arbeitszeiten kann ich mir zwar selbst einteilen, aber wenn ein Auftrag schnell erledigt werden muss, sitze ich oft bis 23 Uhr am Computer. Dann sind die Supermärkte längst zu – Leyla aber nicht."
      ]
     },
     "items": [
      {
       "f": "Was ist besonders an Leylas Kiosk?",
       "o": [
        "Er hat sehr lange geöffnet.",
        "Er ist besonders billig.",
        "Er verkauft nur Zeitungen.",
        "Er hat sonntags geschlossen."
       ]
      },
      {
       "f": "Warum ist der Kiosk auch ein Treffpunkt?",
       "o": [
        "Nachbarn sitzen abends davor und unterhalten sich.",
        "Es gibt dort ein Restaurant.",
        "Leyla organisiert Partys.",
        "Dort finden Kurse statt."
       ]
      },
      {
       "f": "Warum kauft Jonas oft spät ein?",
       "o": [
        "Er arbeitet manchmal bis spät in den Abend.",
        "Er arbeitet nur nachts.",
        "Er schläft tagsüber immer.",
        "Die Supermärkte sind zu teuer."
       ]
      }
     ]
    },
    {
     "id": "rundum2",
     "typ": "wahl",
     "titel": "Grammatik: Verneinung mit nicht",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Wo steht nicht richtig? „Maria kauft am Abend ein.“ (ganzer Satz)",
       "o": [
        "Maria kauft am Abend nicht ein.",
        "Maria nicht kauft am Abend ein.",
        "Maria kauft nicht am Abend nicht ein.",
        "Maria kauft am Abend ein nicht."
       ]
      },
      {
       "f": "„Jonas arbeitet freiberuflich.“ – verneint:",
       "o": [
        "Jonas arbeitet nicht freiberuflich.",
        "Jonas arbeitet freiberuflich nicht.",
        "Jonas nicht arbeitet freiberuflich.",
        "Nicht Jonas arbeitet freiberuflich nicht."
       ]
      },
      {
       "f": "„Mara hat die Packung Kaffee gekauft.“ – verneint:",
       "o": [
        "Mara hat die Packung Kaffee nicht gekauft.",
        "Mara hat nicht die Packung Kaffee gekauft nicht.",
        "Mara nicht hat die Packung Kaffee gekauft.",
        "Mara hat die Packung Kaffee gekauft nicht."
       ]
      },
      {
       "f": "„Frau Brandt findet gut, dass es abends laut ist.“ – verneint:",
       "o": [
        "Frau Brandt findet nicht gut, dass es abends laut ist.",
        "Frau Brandt nicht findet gut, dass es abends laut ist.",
        "Frau Brandt findet gut nicht, dass es abends laut ist.",
        "Frau Brandt findet gut, dass es nicht abends laut nicht ist."
       ]
      },
      {
       "f": "„An manchen Feiertagen wird der Kiosk geöffnet.“ – verneint:",
       "o": [
        "An manchen Feiertagen wird der Kiosk nicht geöffnet.",
        "An manchen Feiertagen nicht wird der Kiosk geöffnet.",
        "An manchen Feiertagen wird nicht der Kiosk geöffnet nicht.",
        "An manchen Feiertagen wird der Kiosk geöffnet nicht."
       ]
      },
      {
       "f": "Ein Job mit wenigen Stunden und einem kleinen Verdienst heißt …",
       "o": [
        "Minijob.",
        "Vollzeitjob.",
        "Schichtdienst.",
        "Pachtvertrag."
       ]
      },
      {
       "f": "„Warst du schon mal in Potsdam?“ – „Nein, leider noch ___.“",
       "o": [
        "nie",
        "nichts",
        "niemand",
        "nirgends"
       ]
      }
     ]
    },
    {
     "id": "rundum3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich",
        "kaufe",
        "nicht",
        "im Supermarkt",
        "ein",
        "sondern",
        "im Kiosk"
       ],
       "a": [
        "ich kaufe nicht im Supermarkt ein sondern im Kiosk"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "vergesse",
        "den Einkauf",
        "heute",
        "bestimmt",
        "nicht"
       ],
       "a": [
        "ich vergesse den Einkauf heute bestimmt nicht"
       ],
       "p": "."
      },
      {
       "w": [
        "wenn",
        "bis 10 Uhr",
        "niemand",
        "gekommen ist",
        "rufen",
        "Sie",
        "bitte",
        "beim Lieferanten",
        "an"
       ],
       "a": [
        "wenn bis 10 Uhr niemand gekommen ist rufen Sie bitte beim Lieferanten an"
       ],
       "p": "."
      },
      {
       "w": [
        "am Samstag",
        "kann",
        "ich",
        "leider",
        "nicht",
        "aber",
        "am Sonntag",
        "geht es"
       ],
       "a": [
        "am Samstag kann ich leider nicht aber am Sonntag geht es"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "meiner1",
   "sitzung": 1,
   "icon": "⚖️",
   "titel": "Haltestelle A · Meine Rechte im Job",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Kind krank – was tun?",
     "html": "<ul><li>Ist ein Kind krank und niemand sonst kann es betreuen, dürfen berufstätige Eltern zu Hause bleiben (<b>Freistellung</b>).</li><li>Voraussetzungen (gesetzlich Versicherte): Kind <b>unter 12 Jahren</b> · <b>Attest</b> vom Arzt · <b>keine andere Person im Haushalt</b> kann betreuen.</li><li>Die <b>Kinderkrankentage</b> kommen <b>zusätzlich</b> zum Urlaub. Alleinerziehende bekommen <b>mehr</b> Tage. Die genaue Zahl wird vom Gesetzgeber festgelegt – aktuelle Infos gibt die Krankenkasse.</li><li>Den Arbeitgeber <b>sofort informieren</b> und eine Vertretung nennen, wenn möglich.</li></ul>"
    },
    {
     "titel": "Sich für die eigenen Interessen einsetzen",
     "html": "<ul><li><b>Mitarbeiterin:</b> Es tut mir wirklich leid, aber … · Mein Kind geht vor. · Ich kann doch nicht jederzeit verfügbar sein.</li><li><b>Vorgesetzter:</b> Ich brauche Sie hier ganz dringend. · Ich rechne mit Ihnen. · Ich muss mich auf Sie verlassen können.</li><li><b>Benachteiligung ansprechen:</b> Ich finde Ihre Kritik an meiner Arbeit unangemessen. · Bitte informieren Sie mich rechtzeitig. · Sprechen Sie bitte erst mit mir, bevor Sie meine Arbeit an andere verteilen.</li></ul>"
    },
    {
     "titel": "Diskriminierung",
     "html": "<ul><li><b>Diskriminierung</b> = Ungleichbehandlung <b>ohne sachlichen Grund</b>, z. B. wegen Herkunft, Geschlecht, Religion, Alter, sexueller Identität oder Behinderung.</li><li>Nicht jede Ungleichbehandlung ist Diskriminierung: Es kann <b>sachliche Gründe</b> geben (z. B. ein Höchstalter bei Berufen mit großer körperlicher Belastung).</li><li>Wer sich diskriminiert fühlt, wendet sich an den <b>Arbeitgeber</b> oder den <b>Betriebsrat</b>. Arbeitgeber müssen Diskriminierung verhindern oder beseitigen.</li></ul>"
    },
    {
     "titel": "Abmahnung und Kündigung",
     "html": "<ul><li><b>Abmahnung:</b> eine Warnung – ändert sich das Verhalten nicht, kann eine Kündigung folgen.</li><li><b>ordentliche Kündigung:</b> mit <b>Kündigungsfrist</b>; <b>Kündigungsschutz</b> z. B. für Schwangere und Betriebsräte; der Betriebsrat muss vorher gehört werden.</li><li><b>außerordentliche (fristlose) Kündigung:</b> sofort, nur aus wichtigem Grund, meistens nach einer Abmahnung.</li><li>Nach einer Kündigung: <b>innerhalb von drei Wochen</b> Klage beim Arbeitsgericht möglich · <b>innerhalb von drei Tagen</b> arbeitssuchend melden · Rat bei Anwalt oder Gewerkschaft holen.</li></ul>"
    },
    {
     "titel": "Teilzeit",
     "html": "<ul><li>Rechtsanspruch auf Teilzeit, wenn: Arbeitsverhältnis <b>länger als sechs Monate</b> · Arbeitgeber hat <b>mehr als 15</b> Beschäftigte · <b>kein betrieblicher Grund</b> dagegen.</li><li>Antrag <b>schriftlich</b>, <b>mindestens drei Monate</b> vor Beginn; <b>kein Grund</b> nötig; gewünschte Stunden und Verteilung angeben.</li><li><b>Brückenteilzeit:</b> befristete Teilzeit mit Rückkehrrecht – nur in Betrieben mit <b>mindestens 45</b> Beschäftigten.</li><li>Weniger Verdienst = später <b>weniger Rente</b>.</li><li><b>Bindestrich</b> spart Wiederholungen: Vor- und Nachteile · Voll- oder Teilzeitstelle · Renten- und Krankenversicherung</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "meiner1",
     "typ": "wahl",
     "titel": "📖 Lesen: Wenn das Kind krank ist",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Wenn das Kind krank ist",
      "absaetze": [
       "Berufstätige Mütter und Väter dürfen ihren Arbeitsplatz verlassen, wenn ihr Kind krank ist und keine andere Person sich um das Kind kümmern kann. Sind die Eltern gesetzlich krankenversichert, haben sie einen Anspruch auf Freistellung. Diese Kinderkrankentage gibt es zusätzlich zu den Urlaubstagen.",
       "Voraussetzungen sind: Das Kind ist jünger als 12 Jahre. Der Arzt hält die Betreuung für nötig und stellt ein Attest aus. Im Haushalt lebt keine andere Person, die das kranke Kind betreuen kann, zum Beispiel die Großmutter.",
       "Wie viele Tage es gibt, hängt davon ab, wie viele Kinder im Haushalt leben und ob ein Elternteil alleinerziehend ist. Alleinerziehende bekommen mehr Tage als Eltern, die zu zweit sind."
      ]
     },
     "items": [
      {
       "f": "Wann dürfen Eltern zu Hause bleiben?",
       "o": [
        "wenn das Kind krank ist und sonst niemand betreuen kann",
        "immer, wenn das Kind keine Lust auf die Schule hat",
        "nur mit Erlaubnis der Großmutter",
        "nur in den Ferien"
       ]
      },
      {
       "f": "Was gilt für Kinderkrankentage?",
       "o": [
        "Sie kommen zum Urlaub dazu.",
        "Sie werden vom Urlaub abgezogen.",
        "Sie gibt es nur für Mütter.",
        "Sie gelten für Kinder jeden Alters."
       ]
      },
      {
       "f": "Was braucht man vom Arzt?",
       "o": [
        "ein Attest",
        "eine Überweisung",
        "ein Rezept",
        "nichts"
       ]
      },
      {
       "f": "Wer bekommt mehr Tage?",
       "o": [
        "Alleinerziehende",
        "Eltern mit älteren Kindern",
        "Großeltern",
        "privat Versicherte"
       ]
      }
     ]
    },
    {
     "id": "meiner2",
     "typ": "wahl",
     "titel": "Grammatik: Kind krank – was tun?",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ihre Chefin möchte, dass Sie am Wochenende arbeiten. Sie sind alleinerziehend. Was ist eine gute Reaktion?",
       "o": [
        "Ich verstehe, dass es dringend ist. Am Wochenende habe ich aber keine Betreuung für meine Kinder. Ich könnte stattdessen am Freitag länger bleiben.",
        "Nein, auf keinen Fall.",
        "Das ist mir egal.",
        "Dann kündige ich."
       ]
      },
      {
       "f": "Ein Kollege geht immer früh und lässt Sie allein aufräumen. Heute müssen Sie auch früh weg. Was sagen Sie?",
       "o": [
        "Heute muss ich pünktlich gehen. Könntest du bitte das Aufräumen übernehmen?",
        "Du bist echt faul!",
        "Ich sage nichts und räume wieder allein auf.",
        "Ich gehe einfach, ohne etwas zu sagen."
       ]
      },
      {
       "f": "Eine Abmahnung ist …",
       "o": [
        "eine Warnung des Arbeitgebers.",
        "eine Kündigung ohne Frist.",
        "ein Antrag auf Teilzeit.",
        "eine Gehaltserhöhung."
       ]
      },
      {
       "f": "Für den Anspruch auf Teilzeit muss das Arbeitsverhältnis länger bestehen als …",
       "o": [
        "sechs Monate.",
        "eine Woche.",
        "drei Jahre.",
        "zehn Jahre."
       ]
      },
      {
       "f": "Eine Lösung, die alle Beteiligten akzeptieren, heißt …",
       "o": [
        "Kompromiss.",
        "Abmahnung.",
        "Widerspruch.",
        "Stichelei."
       ]
      },
      {
       "f": "Die Organisation der Arbeitnehmer heißt …",
       "o": [
        "Gewerkschaft.",
        "Geschäftsleitung.",
        "Krankenkasse.",
        "Personalabteilung."
       ]
      },
      {
       "f": "Ich muss mich ___ meine Mitarbeiter verlassen können.",
       "o": [
        "auf",
        "an",
        "mit",
        "um"
       ]
      }
     ]
    },
    {
     "id": "meiner3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "wenn",
        "ein Kind",
        "krank ist",
        "können",
        "die Eltern",
        "Kinderkrankentage",
        "nehmen"
       ],
       "a": [
        "wenn ein Kind krank ist können die Eltern Kinderkrankentage nehmen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "neuimt1",
   "sitzung": 1,
   "icon": "👋",
   "titel": "L3 · Neu im Team",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Passiv Präteritum",
     "html": "<ul><li><b>wurde/wurden</b> (Position 2) + <b>Partizip II</b> (Ende)</li><li>Das <b>wurde</b> hier schon immer so <b>gemacht</b>! · Die Kolleginnen <b>wurden</b> nicht darüber <b>informiert</b>.</li><li>Die Person, die etwas tut: <b>von + Dativ</b> – Sie wurde <b>von ihren Vorgesetzten</b> mit Arbeit überhäuft.</li><li>ich wurde · du wurdest · er/sie/es wurde · wir wurden · ihr wurdet · sie/Sie wurden</li></ul>"
    },
    {
     "titel": "Tipps für den Start",
     "html": "<ul><li>Am ersten Tag allen vorstellen – bei viel Kundenkontakt per Rundmail.</li><li>Du oder Sie? Wenn Sie unsicher sind: nachfragen.</li><li>Vorsicht bei Klatsch und Tratsch – selbst herausfinden, wie die Zusammenarbeit ist.</li><li>Am Anfang zurückhaltend mit Verbesserungsvorschlägen – lieber nachfragen, warum etwas so gemacht wird.</li><li>Fehler gleich zugeben – Ehrlichkeit kommt besser an, als Fehler zu vertuschen.</li></ul>"
    },
    {
     "titel": "Sich per E-Mail vorstellen",
     "html": "<ul><li>Wie Herr … Ihnen schon mitgeteilt hat, bin ich seit … neu im Team.</li><li><b>Zur Person:</b> Mein Name ist … · Ich stamme aus … · lebe seit … in …</li><li><b>Ausbildung:</b> Ich habe eine Ausbildung zur/zum … gemacht und … Jahre bei … gearbeitet.</li><li><b>Aufgaben:</b> Jetzt unterstütze ich das Team bei … · Ich bin zuständig für …</li><li><b>Schluss:</b> Ich freue mich darauf, Sie kennenzulernen, und hoffe auf eine gute Zusammenarbeit!</li></ul>"
    },
    {
     "titel": "Ein Protokoll schreiben",
     "html": "<ul><li><b>Kopf:</b> Datum und Dauer · Nachnamen der Teilnehmenden · Sitzungsleitung · Protokollant/in · Tagesordnungspunkte</li><li><b>Hauptteil:</b> zu jedem TOP nur das <b>Ergebnis</b> · präzise, sachlich, neutral · <b>im Präsens</b></li><li><b>Schluss:</b> Termin der nächsten Sitzung</li></ul>"
    },
    {
     "titel": "Teamgespräche führen",
     "html": "<ul><li><b>sich zu Wort melden:</b> Ich möchte zu diesem Punkt gleich etwas sagen. · Darf ich etwas sagen?</li><li><b>nachfragen:</b> Habe ich das richtig verstanden? · <b>vorschlagen:</b> Meiner Meinung nach wäre es gut, wenn …</li><li><b>zustimmen:</b> Das halte ich für eine gute Idee. · <b>Probleme äußern:</b> Ist das nicht ungünstig, weil …?</li><li><b>Alternativen:</b> Wir könnten das auch anders lösen. · <b>sich einigen:</b> Wunderbar, dann machen wir das so.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "neuimt1",
     "typ": "wahl",
     "titel": "📖 Lesen: Betreff: Ihre neue Ansprechpartnerin bei Catering Kraut & Rüben",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Betreff: Ihre neue Ansprechpartnerin bei Catering Kraut & Rüben",
      "absaetze": [
       "Liebe Kundinnen und Kunden, liebe Lieferantinnen und Lieferanten,",
       "wie Herr Brandt Ihnen schon mitgeteilt hat, bin ich seit Anfang März neu im Team. Heute möchte ich mich kurz vorstellen.",
       "Mein Name ist Amara Okafor. Ich komme aus Ghana und lebe seit neun Jahren in Deutschland. Kochen war schon immer meine Leidenschaft. Hier habe ich eine Ausbildung zur Köchin gemacht und danach drei Jahre in einem Hotelrestaurant gearbeitet.",
       "Jetzt unterstütze ich das Team bei der Planung der Menüs, der Bestellung bei unseren Lieferanten und der Beratung unserer Kundschaft.",
       "Ich freue mich darauf, Sie kennenzulernen, und hoffe auf eine gute Zusammenarbeit!",
       "Mit freundlichen Grüßen\nAmara Okafor"
      ]
     },
     "items": [
      {
       "f": "An wen schreibt Frau Okafor?",
       "o": [
        "an Kunden und Lieferanten",
        "an ihren Chef",
        "an ihre Familie",
        "an die Personalabteilung"
       ]
      },
      {
       "f": "Seit wann arbeitet sie in der Firma?",
       "o": [
        "seit Anfang März",
        "seit neun Jahren",
        "seit drei Jahren",
        "seit heute"
       ]
      },
      {
       "f": "Was hat sie vorher gemacht?",
       "o": [
        "in einem Hotelrestaurant gekocht",
        "studiert",
        "als Lieferantin gearbeitet",
        "eine Firma geleitet"
       ]
      },
      {
       "f": "Was gehört NICHT zu ihren Aufgaben?",
       "o": [
        "die Buchhaltung",
        "die Planung der Menüs",
        "Bestellungen bei Lieferanten",
        "die Kundenberatung"
       ]
      }
     ]
    },
    {
     "id": "neuimt2",
     "typ": "wahl",
     "titel": "Grammatik: Passiv Präteritum",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Sie sind neu und finden einen Arbeitsablauf umständlich. Was ist am Anfang am besten?",
       "o": [
        "Ich frage nach, warum das so gemacht wird.",
        "Ich ändere den Ablauf sofort selbst.",
        "Ich beschwere mich beim Chef.",
        "Ich erzähle allen, dass das schlecht organisiert ist."
       ]
      },
      {
       "f": "Sie haben einen Fehler bei einer Bestellung gemacht. Was raten die Tipps?",
       "o": [
        "Es sofort der Vorgesetzten sagen.",
        "Den Fehler verstecken.",
        "Einen Kollegen beschuldigen.",
        "Hoffen, dass es niemand merkt."
       ]
      },
      {
       "f": "Das ___ hier schon immer so gemacht!",
       "o": [
        "wurde",
        "wurden",
        "wird gemacht",
        "worden"
       ]
      },
      {
       "f": "Die Kolleginnen ___ vielleicht gar nicht darüber informiert.",
       "o": [
        "wurden",
        "wurde",
        "werden worden",
        "würden"
       ]
      },
      {
       "f": "Vielleicht wurde sie ___ mit Arbeit überhäuft.",
       "o": [
        "von ihren Vorgesetzten",
        "durch ihre Vorgesetzten von",
        "ihren Vorgesetzten",
        "von ihre Vorgesetzten"
       ]
      },
      {
       "f": "Ihr ___ vom Chef die ersten Arbeitsaufträge gegeben.",
       "o": [
        "wurden",
        "wurde",
        "wurdet",
        "würden"
       ]
      },
      {
       "f": "Sie planen mit dem Team einen Stand auf dem Straßenfest. Ein Kollege möchte alles mit dem Fahrrad transportieren. Wie äußern Sie höflich ein Problem?",
       "o": [
        "Ist das nicht ungünstig, weil wir so viel Geschirr haben? Wir könnten das auch mit dem Lieferwagen lösen.",
        "So ein Quatsch.",
        "Mach doch, was du willst.",
        "Das halte ich für eine gute Idee."
       ]
      }
     ]
    },
    {
     "id": "neuimt3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ihr",
        "wurde",
        "vom Chef",
        "der Dienstplan",
        "gegeben"
       ],
       "a": [
        "ihr wurde vom Chef der Dienstplan gegeben"
       ],
       "p": "."
      },
      {
       "w": [
        "die neuen Kollegen",
        "wurden",
        "von allen",
        "herzlich",
        "begrüßt"
       ],
       "a": [
        "die neuen Kollegen wurden von allen herzlich begrüßt"
       ],
       "p": "."
      },
      {
       "w": [
        "wie",
        "Herr Brandt",
        "Ihnen",
        "schon",
        "mitgeteilt hat",
        "bin",
        "ich",
        "neu im Team"
       ],
       "a": [
        "wie Herr Brandt Ihnen schon mitgeteilt hat bin ich neu im Team"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "freue mich",
        "darauf",
        "Sie",
        "kennenzulernen"
       ],
       "a": [
        "ich freue mich darauf Sie kennenzulernen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "arbeit1",
   "sitzung": 1,
   "icon": "🏖️",
   "titel": "L4 · Arbeiten, wo andere Urlaub machen",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Konjunktiv II der Vergangenheit",
     "html": "<ul><li><b>hätte/wäre + Partizip II</b> – für Dinge, die nicht passiert sind: An deiner Stelle <b>hätte</b> ich eine Versicherung <b>abgeschlossen</b>. · Die Versicherung <b>wäre</b> für die Kosten <b>aufgekommen</b>.</li><li><b>mit Modalverb:</b> hätte + Verb im Infinitiv + Modalverb im Infinitiv – Du <b>hättest</b> die Reise früher <b>stornieren müssen</b>.</li><li><b>Ratschlag, obwohl es zu spät ist:</b> Sie hätte den Vertrag genau lesen sollen. · An ihrer Stelle hätte ich früher angerufen.</li><li><b>wäre</b> bei Verben mit sein im Perfekt: An deiner Stelle <b>wäre</b> ich früher <b>losgefahren</b>.</li></ul>"
    },
    {
     "titel": "Gründe und Folgen",
     "html": "<ul><li><b>Grund:</b> weil · da · denn · wegen + Genitiv – Ich bin Reiseleiter, <b>weil</b> ich Menschen mag.</li><li><b>Folge (Position 1, Verb danach):</b> deshalb · deswegen · daher · darum · aus diesem Grund – Ich mag Menschen, <b>deshalb</b> ist das mein Traumberuf.</li><li><b>sonst</b> = wenn nicht: Man sollte nicht unsicher wirken, <b>sonst</b> verlieren die Gäste das Vertrauen.</li><li><b>sodass</b> = mit der Folge: Ich bleibe ruhig, <b>sodass</b> ich selten nervös werde.</li></ul>"
    },
    {
     "titel": "Reisewortschatz",
     "html": "<ul><li>die Pauschalreise (alles organisiert) · die Individualreise · der Campingurlaub · die Städtereise · die Fahrradtour</li><li>Halbpension (Frühstück + Abendessen) · Vollpension (alle Mahlzeiten) · all inclusive</li><li>der Frühbucherrabatt · die Anzahlung · stornieren · die Reiserücktrittsversicherung · die allgemeinen Geschäftsbedingungen (AGB) · der Transfer</li></ul>"
    },
    {
     "titel": "Präsentieren",
     "html": "<ul><li><b>Einleitung:</b> Ich möchte eine kurze Präsentation über … halten. · In meinem Vortrag geht es um …</li><li><b>Hauptteil:</b> Mein Vortrag besteht aus … Teilen. · Zuerst möchte ich …, danach … · Als Nächstes möchte ich über … sprechen.</li><li><b>Schluss:</b> Zum Schluss möchte ich noch erwähnen, dass … · Vielen Dank für Ihre Aufmerksamkeit.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "arbeit1",
     "typ": "wahl",
     "titel": "📖 Lesen: Chat / Forum",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Chat / Forum",
      "absaetze": [
       "Anfrage von Jana Roth: Sehr geehrte Damen und Herren, ich suche ein Angebot am Mittelmeer für Mai oder Juni – beim Datum und beim Ort bin ich flexibel. Ich reise allein und möchte mich vor allem erholen. Das Hotel sollte ruhig und nicht zu groß sein, in Strandnähe liegen und einen schönen Pool haben. Animationsprogramme brauche ich nicht. Ein bisschen Kultur wäre schön. Am liebsten mit Frühbucherrabatt. Mit freundlichen Grüßen, Jana Roth",
       "Angebot A: Resort Mareblu, Sizilien: Große Hotelanlage mit 6 Pools · täglich Show- und Sportprogramm · Halbpension · Flug und Transfer inklusive · ab 920 € pro Woche",
       "Angebot B: Kleines Hotel Ilios, Kreta: 15 Zimmer, ruhige Lage, 200 m zum Strand, Pool im Garten · Ausflüge zu historischen Stätten buchbar · Halbpension, Flug und Transfer inklusive · mit Frühbucherrabatt ab 690 € pro Woche"
      ]
     },
     "items": [
      {
       "f": "Welches Angebot passt zu Frau Roth?",
       "o": [
        "Angebot B",
        "Angebot A",
        "beide",
        "keins"
       ]
      },
      {
       "f": "Warum passt Angebot A nicht?",
       "o": [
        "Die Anlage ist groß und es gibt viel Programm.",
        "Es gibt keinen Pool.",
        "Es liegt nicht am Mittelmeer.",
        "Der Flug ist nicht inklusive."
       ]
      },
      {
       "f": "Was ist Frau Roth in diesem Urlaub am wichtigsten?",
       "o": [
        "Erholung",
        "Sport",
        "Partys",
        "Einkaufen"
       ]
      }
     ]
    },
    {
     "id": "arbeit2",
     "typ": "wahl",
     "titel": "Grammatik: Konjunktiv II der Vergangenheit",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Die Versicherung ___ für die Kosten aufgekommen.",
       "o": [
        "wäre",
        "hätte",
        "würde",
        "wurde"
       ]
      },
      {
       "f": "An deiner Stelle ___ ich den Vertrag genau gelesen.",
       "o": [
        "hätte",
        "wäre",
        "würde",
        "habe"
       ]
      },
      {
       "f": "Du hättest die Reise früher ___.",
       "o": [
        "stornieren müssen",
        "storniert müssen",
        "stornieren gemusst",
        "müssen stornieren"
       ]
      },
      {
       "f": "Ich bin zu spät losgefahren und habe den Flug verpasst. – An deiner Stelle ___ ich früher losgefahren.",
       "o": [
        "wäre",
        "hätte",
        "würde",
        "bin"
       ]
      },
      {
       "f": "Wir haben den Zug verpasst. Wir ___ früher aufstehen sollen.",
       "o": [
        "hätten",
        "wären",
        "würden",
        "haben"
       ]
      },
      {
       "f": "Eine Reise absagen heißt …",
       "o": [
        "stornieren.",
        "buchen.",
        "anzahlen.",
        "verlängern."
       ]
      }
     ]
    },
    {
     "id": "arbeit3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "du",
        "hättest",
        "weniger",
        "einpacken",
        "sollen"
       ],
       "a": [
        "du hättest weniger einpacken sollen"
       ],
       "p": "."
      },
      {
       "w": [
        "an deiner Stelle",
        "hätte",
        "ich",
        "den Fahrer",
        "vorher",
        "gefragt"
       ],
       "a": [
        "an deiner Stelle hätte ich den Fahrer vorher gefragt"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "kann",
        "gut mit Jugendlichen umgehen",
        "aus diesem Grund",
        "möchte",
        "ich",
        "Erzieherin",
        "werden"
       ],
       "a": [
        "ich kann gut mit Jugendlichen umgehen aus diesem Grund möchte ich Erzieherin werden"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "spiel1",
   "sitzung": 1,
   "icon": "🎮",
   "titel": "Spielrunde 1",
   "minuten": 24,
   "tafel": [
    {
     "titel": "🎮 Spielrunde",
     "html": "<p>Erst das <b>Duell</b> (zwei Namen werden gezogen), dann die <b>Breakout-Räume</b> und am Ende das <b>Abschluss-Quiz</b> – es läuft automatisch, alle 20 Sekunden eine neue Frage.</p>"
    }
   ],
   "aufgaben": [
    {
     "id": "sp1a",
     "typ": "duell",
     "titel": "Duell: Wer ist schneller?",
     "minuten": 6,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
      {
       "f": "Ich habe überall gesucht, aber meinen Schlüssel ___ gefunden.",
       "o": [
        "nirgends",
        "niemand",
        "nichts",
        "nie"
       ]
      },
      {
       "f": "Vielleicht wurde sie ___ mit Arbeit überhäuft.",
       "o": [
        "von ihren Vorgesetzten",
        "durch ihre Vorgesetzten von",
        "ihren Vorgesetzten",
        "von ihre Vorgesetzten"
       ]
      },
      {
       "f": "„Frau Brandt findet gut, dass es abends laut ist.“ – verneint:",
       "o": [
        "Frau Brandt findet nicht gut, dass es abends laut ist.",
        "Frau Brandt nicht findet gut, dass es abends laut ist.",
        "Frau Brandt findet gut nicht, dass es abends laut ist.",
        "Frau Brandt findet gut, dass es nicht abends laut nicht ist."
       ]
      },
      {
       "f": "„An manchen Feiertagen wird der Kiosk geöffnet.“ – verneint:",
       "o": [
        "An manchen Feiertagen wird der Kiosk nicht geöffnet.",
        "An manchen Feiertagen nicht wird der Kiosk geöffnet.",
        "An manchen Feiertagen wird nicht der Kiosk geöffnet nicht.",
        "An manchen Feiertagen wird der Kiosk geöffnet nicht."
       ]
      },
      {
       "f": "Für Ihre neue Werkstatt fehlt noch ein Schlüssel. Wie beginnen Sie die Bitte in der E-Mail?",
       "o": [
        "Hiermit möchte ich Sie bitten, uns einen Zweitschlüssel für die Werkstatt zu schicken.",
        "Schlüssel fehlt!!!",
        "Ich beziehe mich auf nichts.",
        "Vielen Dank im Voraus! Mit freundlichen Grüßen"
       ]
      },
      {
       "f": "Wir haben den Zug verpasst. Wir ___ früher aufstehen sollen.",
       "o": [
        "hätten",
        "wären",
        "würden",
        "haben"
       ]
      },
      {
       "f": "Wo steht nicht richtig? „Maria kauft am Abend ein.“ (ganzer Satz)",
       "o": [
        "Maria kauft am Abend nicht ein.",
        "Maria nicht kauft am Abend ein.",
        "Maria kauft nicht am Abend nicht ein.",
        "Maria kauft am Abend ein nicht."
       ]
      },
      {
       "f": "Ein Job mit wenigen Stunden und einem kleinen Verdienst heißt …",
       "o": [
        "Minijob.",
        "Vollzeitjob.",
        "Schichtdienst.",
        "Pachtvertrag."
       ]
      },
      {
       "f": "Ich bin zu spät losgefahren und habe den Flug verpasst. – An deiner Stelle ___ ich früher losgefahren.",
       "o": [
        "wäre",
        "hätte",
        "würde",
        "bin"
       ]
      },
      {
       "f": "Eine Abmahnung ist …",
       "o": [
        "eine Warnung des Arbeitgebers.",
        "eine Kündigung ohne Frist.",
        "ein Antrag auf Teilzeit.",
        "eine Gehaltserhöhung."
       ]
      },
      {
       "f": "Die Bestellungen ___ gestern von Frau Wächter rausgeschickt.",
       "o": [
        "wurden",
        "wurde",
        "werden worden",
        "würden"
       ]
      },
      {
       "f": "Die Versicherung ___ für die Kosten aufgekommen.",
       "o": [
        "wäre",
        "hätte",
        "würde",
        "wurde"
       ]
      },
      {
       "f": "Sie sind neu und finden einen Arbeitsablauf umständlich. Was ist am Anfang am besten?",
       "o": [
        "Ich frage nach, warum das so gemacht wird.",
        "Ich ändere den Ablauf sofort selbst.",
        "Ich beschwere mich beim Chef.",
        "Ich erzähle allen, dass das schlecht organisiert ist."
       ]
      },
      {
       "f": "Der Rollladen klemmt – er kann nicht hochgezogen ___.",
       "o": [
        "werden",
        "worden",
        "wurde",
        "geworden"
       ]
      }
     ]
    },
    {
     "id": "sp1b",
     "typ": "partner",
     "titel": "Breakout: Rollenspiele aus dem Buch",
     "minuten": 10,
     "anleitung": "Zu zweit im Breakout-Raum: A beginnt, B reagiert. Nach jeder Karte Rollen tauschen. Nutzt die Redemittel.",
     "karten": [K("Mit der Umzugsfirma sprechen", "Du organisierst den Büroumzug. Ruf die Umzugsfirma an: Termin, Anzahl der Räume, schwere Geräte.", ["Ich möchte einen Umzug für … anfragen.", "Wir lassen die Möbel … transportieren.", "Könnten Sie uns bis … ein Angebot schicken?"], "Du arbeitest bei der Umzugsfirma. Frag nach Details und nenn einen Preis.", ["Wie viele Räume sind es?", "Die Möbel müssen vorher … werden.", "Das kostet ungefähr …"]),
K("Arbeitszeiten aushandeln", "Du möchtest nächste Woche früher gehen (Arzttermin). Sprich mit deiner Schichtleitung.", ["Wäre es möglich, dass ich …?", "Ich könnte dafür …", "Ich arbeite die Stunden gern nach."], "Du bist Schichtleitung. Es ist viel zu tun – mach einen Kompromissvorschlag.", ["Das ist schwierig, weil …", "Was halten Sie davon, wenn …?", "Einverstanden, aber …"]),
K("Neu im Team – sich vorstellen", "Du bist neu im Team. Stell dich vor und frag nach Regeln im Team.", ["Ich bin seit … im Team und arbeite als …", "Wie wird das hier normalerweise gemacht?", "Wen kann ich fragen, wenn …?"], "Du bist schon lange im Team. Begrüße die neue Person und gib ihr zwei Tipps.", ["Herzlich willkommen!", "Am Anfang wurde mir auch … gezeigt.", "Ein Tipp: …"])]
    },
    {
     "id": "sp1c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 6,
     "items": [
      {
       "f": "Eine Party, bei der man neue Räume zum ersten Mal mit Gästen feiert, heißt …",
       "o": [
        "Einweihungsparty.",
        "Abschiedsparty.",
        "Umzugsparty.",
        "Eröffnungsrede."
       ]
      },
      {
       "f": "Welcher Satz ist richtig verneint?",
       "o": [
        "Der Kiosk öffnet am Sonntag nicht.",
        "Der Kiosk nicht öffnet am Sonntag.",
        "Der Kiosk öffnet nicht am Sonntag nicht.",
        "Nicht der Kiosk öffnet am Sonntag nicht."
       ]
      },
      {
       "f": "Im Team-Chat duzen sich alle, auch mit der Chefin. Welche Anrede passt in Saras Mail?",
       "o": [
        "Liebe Leyla,",
        "Sehr geehrte Frau Demir,",
        "Hallo Chefin!!!",
        "Sehr geehrte Damen und Herren,"
       ]
      },
      {
       "f": "„Jonas arbeitet freiberuflich.“ – verneint:",
       "o": [
        "Jonas arbeitet nicht freiberuflich.",
        "Jonas arbeitet freiberuflich nicht.",
        "Jonas nicht arbeitet freiberuflich.",
        "Nicht Jonas arbeitet freiberuflich nicht."
       ]
      },
      {
       "f": "Ihre Chefin möchte, dass Sie am Wochenende arbeiten. Sie sind alleinerziehend. Was ist eine gute Reaktion?",
       "o": [
        "Ich verstehe, dass es dringend ist. Am Wochenende habe ich aber keine Betreuung für meine Kinder. Ich könnte stattdessen am Freitag länger bleiben.",
        "Nein, auf keinen Fall.",
        "Das ist mir egal.",
        "Dann kündige ich."
       ]
      },
      {
       "f": "Sie planen mit dem Team einen Stand auf dem Straßenfest. Ein Kollege möchte alles mit dem Fahrrad transportieren. Wie äußern Sie höflich ein Problem?",
       "o": [
        "Ist das nicht ungünstig, weil wir so viel Geschirr haben? Wir könnten das auch mit dem Lieferwagen lösen.",
        "So ein Quatsch.",
        "Mach doch, was du willst.",
        "Das halte ich für eine gute Idee."
       ]
      },
      {
       "f": "Eine Reise absagen heißt …",
       "o": [
        "stornieren.",
        "buchen.",
        "anzahlen.",
        "verlängern."
       ]
      },
      {
       "f": "Eine Lösung, die alle Beteiligten akzeptieren, heißt …",
       "o": [
        "Kompromiss.",
        "Abmahnung.",
        "Widerspruch.",
        "Stichelei."
       ]
      },
      {
       "f": "Ihr ___ vom Chef die ersten Arbeitsaufträge gegeben.",
       "o": [
        "wurden",
        "wurde",
        "wurdet",
        "würden"
       ]
      },
      {
       "f": "„Hast du etwas zu essen gekauft?“ – „Nein, ich habe ___ gekauft.“",
       "o": [
        "nichts",
        "nie",
        "niemand",
        "nirgends"
       ]
      },
      {
       "f": "Wir ___ die Leitungen von einer Elektrikerin legen.",
       "o": [
        "lassen",
        "lässt",
        "gelassen",
        "lasst"
       ]
      },
      {
       "f": "Ich muss mich ___ meine Mitarbeiter verlassen können.",
       "o": [
        "auf",
        "an",
        "mit",
        "um"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "arbeit2",
   "sitzung": 2,
   "icon": "🚚",
   "titel": "Haltestelle B · Arbeitsformen und Logistik",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Arbeitsformen",
     "html": "<ul><li><b>Vollzeit / Teilzeit:</b> meist 35–40 Stunden pro Woche bzw. weniger Stunden</li><li><b>freiberuflich / selbstständig:</b> schreibt Rechnungen, zahlt Steuern und Sozialversicherung selbst</li><li><b>Saisonarbeit:</b> nur zeitweise angestellt, z. B. in Landwirtschaft und Gastronomie</li><li><b>Zeitarbeit:</b> Vertrag mit einer Firma, die einen an andere Betriebe verleiht</li><li><b>Minijob:</b> geringer Verdienst bis zu einer festen Grenze, meist ohne eigene Steuern und Abgaben</li><li><b>befristeter Vertrag:</b> Vertrag auf Zeit – endet ohne Kündigung, kann verlängert werden</li><li><b>Schwarzarbeit:</b> Arbeit ohne offizielle Meldung – verboten und strafbar</li></ul>"
    },
    {
     "titel": "Lohn und Geld",
     "html": "<ul><li><b>Bruttolohn</b> = Lohn ohne Abzüge · <b>Nettolohn</b> = was nach Steuern und Versicherungen übrig bleibt</li><li><b>Tariflohn</b> (laut Tarifvertrag) · <b>Mindestlohn</b> (niedrigster erlaubter Lohn) · <b>Sonderzahlung</b> (Urlaubs-, Weihnachtsgeld)</li><li><b>Equal Pay</b> in der Zeitarbeit: nach einer bestimmten Zeit im selben Betrieb gleiche Bezahlung wie Festangestellte</li></ul>"
    },
    {
     "titel": "Zu- und abraten",
     "html": "<ul><li><b>Gründe nennen:</b> Zeitarbeit hat den Vorteil, dass … · Ich würde mich auf … bewerben, denn … · Meiner Erfahrung nach …</li><li><b>Einwände:</b> Das stimmt schon, aber du hast den Nachteil, dass … · Das ist zwar richtig, aber … · Es kommt darauf an, ob … · Einerseits …, andererseits …</li></ul>"
    },
    {
     "titel": "Probleme am Telefon lösen",
     "html": "<ul><li><b>Fahrer/in:</b> Das Problem ist folgendes: … · Ich kann den Termin nicht einhalten. · Was soll ich als Nächstes tun?</li><li><b>Disponent/in:</b> Können Sie das Problem genauer beschreiben? · Ich versuche, eine Lösung zu finden. · Wir lösen das Problem so: … · Ich informiere die Firma … darüber, dass …</li><li><b>Effektiv telefonieren:</b> freundlicher Ton, klar und deutlich, positive Sprache, keine Floskeln, einfache Sätze, Verständnis zeigen</li></ul>"
    },
    {
     "titel": "Telefonnotiz in der Prüfung",
     "html": "<ul><li>Zuerst den <b>Grund</b> erkennen: Angebot – Bestellung/Buchung – Beschwerde</li><li>Bis zum Ende hören, <b>Stichpunkte</b> notieren, keine ganzen Sätze</li><li>Der <b>Name</b> wird buchstabiert, die <b>Telefonnummer</b> nur einmal genannt</li><li><b>Zu erledigen:</b> Was muss die Kollegin/der Kollege konkret tun?</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "arbeit1",
     "typ": "wahl",
     "titel": "📖 Lesen: Informationen zur Zeitarbeit",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Informationen zur Zeitarbeit",
      "absaetze": [
       "In der Zeitarbeitsbranche gelten besondere Tarifverträge. Das Gehalt von Zeitarbeiterinnen und Zeitarbeitern liegt oft deutlich unter dem Gehalt fest angestellter Mitarbeitender.",
       "Wichtig ist: Die Ausbildung beeinflusst das Gehalt, denn es gibt verschiedene Gehaltsstufen. Wer eine lange Berufsausbildung oder ein abgeschlossenes Studium hat, kommt in die höchste Gruppe. Die niedrigste Stufe gilt für ungelernte Kräfte.",
       "Wer mehr als neun Monate im selben Betrieb arbeitet, für den gilt die sogenannte Equal-Pay-Regel: Zeitarbeitskräfte müssen dann genauso bezahlt werden wie vergleichbare Festangestellte des Betriebs."
      ]
     },
     "items": [
      {
       "f": "Was ist der Unterschied in der Bezahlung?",
       "o": [
        "Zeitarbeitskräfte verdienen oft weniger.",
        "Zeitarbeitskräfte verdienen immer mehr.",
        "Es gibt keinen Unterschied.",
        "Festangestellte bekommen keinen Tarif."
       ]
      },
      {
       "f": "Wovon hängt die Gehaltsstufe ab?",
       "o": [
        "von der Ausbildung",
        "vom Alter",
        "von der Wohnung",
        "vom Wetter"
       ]
      },
      {
       "f": "Wer verdient am meisten?",
       "o": [
        "wer studiert oder lange gelernt hat",
        "ungelernte Kräfte",
        "Saisonkräfte",
        "Minijobber"
       ]
      },
      {
       "f": "Was bedeutet Equal Pay?",
       "o": [
        "nach neun Monaten gleiche Bezahlung wie Festangestellte",
        "alle bekommen den Mindestlohn",
        "gleiche Arbeitszeit für alle",
        "doppelter Lohn am Wochenende"
       ]
      }
     ]
    },
    {
     "id": "arbeit2",
     "typ": "wahl",
     "titel": "Grammatik: Arbeitsformen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Arbeit ohne offizielle Meldung beim Amt nennt man …",
       "o": [
        "Schwarzarbeit.",
        "Zeitarbeit.",
        "Saisonarbeit.",
        "Kurzarbeit."
       ]
      },
      {
       "f": "Was gehört NICHT zu den Tipps für effektives Telefonieren?",
       "o": [
        "möglichst viele Floskeln benutzen",
        "freundlich und deutlich sprechen",
        "einfache Sätze bilden",
        "Verständnis zeigen"
       ]
      },
      {
       "f": "Der Kunde akzeptiert die Lieferung nicht. Er …",
       "o": [
        "verweigert die Annahme.",
        "trifft den Fahrer an.",
        "lädt die Ware ab.",
        "bestätigt die Lieferung."
       ]
      },
      {
       "f": "„Wir müssen die Kosten im Auge behalten.“ bedeutet:",
       "o": [
        "Wir müssen die Kosten beobachten.",
        "Wir müssen die Kosten vergessen.",
        "Wir müssen zum Augenarzt.",
        "Die Kosten sind egal."
       ]
      },
      {
       "f": "„Wir haben gestern 30 Stühle bekommen, aber fünf sind kaputt. Das ist schon das zweite Mal!“ – Was ist der Grund des Anrufs?",
       "o": [
        "Beschwerde",
        "Angebot",
        "Bestellung/Buchung",
        "Einladung"
       ]
      },
      {
       "f": "„Könnten Sie uns bitte die Preise für 200 Kartons schicken?“ – Was ist der Grund?",
       "o": [
        "Angebot (Anfrage)",
        "Beschwerde",
        "Buchung",
        "Kündigung"
       ]
      },
      {
       "f": "Eine Firma hat viele Aufträge für die nächsten Monate. Die ___ ist gut.",
       "o": [
        "Auftragslage",
        "Liegezeit",
        "Auslastung des Hafens",
        "Schwarzarbeit"
       ]
      }
     ]
    },
    {
     "id": "arbeit3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "die Container",
        "werden",
        "beim Absender",
        "beladen",
        "und",
        "zum Hafen",
        "transportiert"
       ],
       "a": [
        "die Container werden beim Absender beladen und zum Hafen transportiert"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "kann",
        "den Liefertermin",
        "leider",
        "nicht",
        "einhalten",
        "weil",
        "mein Lkw",
        "eine Panne",
        "hat"
       ],
       "a": [
        "ich kann den Liefertermin leider nicht einhalten weil mein Lkw eine Panne hat"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "handwe2",
   "sitzung": 2,
   "icon": "🔧",
   "titel": "L5 · Handwerk hat Zukunft",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Vorgangspassiv",
     "html": "<ul><li><b>Präsens:</b> werden + Partizip II – Kreative Berufe <b>werden</b> häufig von Frauen <b>gewählt</b>.</li><li><b>Präteritum:</b> wurden + Partizip II – Berufe wie Klempner <b>wurden</b> vor allem von Männern <b>gewählt</b>.</li><li><b>Perfekt:</b> sein + Partizip II + <b>worden</b> – Viele Fragen <b>sind</b> beantwortet <b>worden</b>.</li></ul>"
    },
    {
     "titel": "Zustandspassiv",
     "html": "<ul><li><b>sein (konjugiert) + Partizip II</b> – Wichtig ist das <b>Ergebnis</b>, der neue Zustand.</li><li>Die Wand <b>ist gestrichen</b>. · Das Werkzeug <b>ist aufgeräumt</b>. · Die Regale <b>sind repariert</b>.</li><li>Hast du die Maschine schon ausgeschaltet? – Ja klar, die Maschine <b>ist</b> schon lange <b>ausgeschaltet</b>!</li></ul>"
    },
    {
     "titel": "Abläufe beschreiben",
     "html": "<ul><li>Zuerst muss man … · Danach wird/werden … · Dann … · Anschließend … · Als Nächstes … · Zum Schluss …</li><li>Eine Dichtung auswechseln: Haupthahn zudrehen → Deckel und Griffe entfernen → Ventil aufschrauben und herausnehmen → Mutter aufschrauben → neue Dichtung einsetzen → alles zuschrauben → Haupthahn aufdrehen</li></ul>"
    },
    {
     "titel": "Verbesserungsvorschläge",
     "html": "<ul><li>Ich mache in meinem Arbeitsbereich die Erfahrung, dass … · Ich möchte Sie auf ein Problem hinweisen.</li><li>… könnte/sollte geändert/verbessert werden. · Es wäre besser, wenn wir in Zukunft … · Für dieses Problem möchte ich eine Lösung vorschlagen. · Der Vorteil davon wäre, dass …</li></ul>"
    },
    {
     "titel": "Trennbare und untrennbare Verben",
     "html": "<ul><li><b>durch-, über-, um-, unter-, wider-, wieder-</b> können trennbar oder untrennbar sein.</li><li><b>trennbar</b> – Betonung auf dem Präfix: <b>durch</b>führen → Wir führen die Arbeit nicht <b>durch</b>. · <b>wieder</b>kommen → Die Kunden kommen <b>wieder</b>.</li><li><b>untrennbar</b> – Betonung auf dem Verbstamm: durch<b>lau</b>fen · über<b>le</b>gen · unter<b>schrei</b>ben · wider<b>spre</b>chen · wieder<b>ho</b>len</li><li>Partizip: durch<b>ge</b>führt (trennbar) ↔ überlegt, wiederholt (untrennbar, ohne ge-)</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "handwe1",
     "typ": "wahl",
     "titel": "📖 Lesen: Frauen im Handwerk",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Frauen im Handwerk",
      "absaetze": [
       "Kreative Handwerksberufe wie Maßschneiderin, Goldschmiedin oder Konditorin werden in Deutschland häufig von Frauen gewählt: Der größte Teil der Auszubildenden in diesen Berufen ist weiblich. Insgesamt ist das Handwerk aber immer noch in Männerhand – und es werden viele Fachkräfte gesucht.",
       "Besonders schwierig ist die Lage in Berufen, die selten von Frauen ausgeübt werden: Elektriker, Klimatechniker oder Heizungsbauer wurden in den letzten Jahren vor allem von Männern gewählt. Bei Gerüstbauern oder Maurern sind nur sehr wenige Ausbildungsplätze von Frauen besetzt worden.",
       "Um das zu ändern, werden in vielen Baumärkten inzwischen Kurse nur für Frauen angeboten. In der „Ladies Night“ wird gebohrt, gesägt und geschraubt – und die Teilnahme ist kostenlos."
      ]
     },
     "items": [
      {
       "f": "Welche Überschrift passt am besten?",
       "o": [
        "Das Handwerk sucht Frauen",
        "Zu wenig männliche Auszubildende",
        "Baumärkte schließen",
        "Goldschmiede sind arbeitslos"
       ]
      },
      {
       "f": "Welche Berufe wählen viele Frauen?",
       "o": [
        "kreative Berufe wie Konditorin",
        "Maurer und Gerüstbauer",
        "Heizungsbauer",
        "Klimatechniker"
       ]
      },
      {
       "f": "Was gibt es in der „Ladies Night“?",
       "o": [
        "kostenlose Handwerkskurse für Frauen",
        "Rabatt auf Werkzeuge",
        "Partys im Baumarkt",
        "Stellenangebote"
       ]
      }
     ]
    },
    {
     "id": "handwe2",
     "typ": "wahl",
     "titel": "Grammatik: Vorgangspassiv",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Schweißer schweißen Metallstücke ___.",
       "o": [
        "zusammen",
        "auseinander",
        "durch",
        "weg"
       ]
      },
      {
       "f": "„Hast du die Werkstatt schon aufgeräumt?“ – „Ja klar, die Werkstatt ___ schon lange aufgeräumt!“",
       "o": [
        "ist",
        "wird",
        "hat",
        "wurde"
       ]
      },
      {
       "f": "„Hast du die Chefin informiert?“ – „Ja, die Chefin ___ informiert.“",
       "o": [
        "ist",
        "wird",
        "hat",
        "worden"
       ]
      },
      {
       "f": "Weil es regnet, ___ wir die Arbeit am Dach nicht ___.",
       "o": [
        "führen … durch",
        "durchführen … –",
        "führen … durchgeführt",
        "durchführt … –"
       ]
      },
      {
       "f": "Die Kundin ___ den Vertrag.",
       "o": [
        "unterschreibt",
        "schreibt … unter",
        "unterschreiben",
        "untergeschrieben"
       ]
      },
      {
       "f": "Der Ausbilder ___ die Anweisung ein zweites Mal.",
       "o": [
        "wiederholt",
        "holt … wieder",
        "wiedergeholt",
        "wiederholen"
       ]
      },
      {
       "f": "Vorsicht, die Tür ___ frisch gestrichen!",
       "o": [
        "ist",
        "wird",
        "hat",
        "worden"
       ]
      }
     ]
    },
    {
     "id": "handwe3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "um",
        "Wände",
        "zu streichen",
        "braucht",
        "man",
        "einen Eimer",
        "einen Pinsel",
        "und Farbe"
       ],
       "a": [
        "um Wände zu streichen braucht man einen Eimer einen Pinsel und Farbe"
       ],
       "p": "."
      },
      {
       "w": [
        "im letzten Jahr",
        "wurden",
        "über 150.000 offene Stellen",
        "im Handwerk",
        "gemeldet"
       ],
       "a": [
        "im letzten Jahr wurden über 150.000 offene Stellen im Handwerk gemeldet"
       ],
       "p": "."
      },
      {
       "w": [
        "Ja",
        "die Rohre",
        "sind",
        "schon",
        "geschweißt"
       ],
       "a": [
        "Ja die Rohre sind schon geschweißt"
       ],
       "p": "."
      },
      {
       "w": [
        "die Arbeitsabläufe",
        "könnten",
        "durch neue Software",
        "verbessert",
        "werden"
       ],
       "a": [
        "die Arbeitsabläufe könnten durch neue Software verbessert werden"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "neuind2",
   "sitzung": 2,
   "icon": "🗺️",
   "titel": "L6 · Neu in der Region",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Vermutungen äußern",
     "html": "<ul><li>Ich gehe davon aus, dass … · Ich nehme an, … · Vermutlich … · Wahrscheinlich … · Ich kann es nicht mit Sicherheit sagen, aber …</li></ul>"
    },
    {
     "titel": "Nomen-Verb-Verbindungen",
     "html": "<ul><li>Das <b>Nomen</b> trägt die Bedeutung, das Verb hat kaum eigene Bedeutung. Häufig in <b>schriftlichen</b> Texten.</li><li><b>sich Gedanken machen</b> = beunruhigt sein · <b>die Kosten tragen</b> = bezahlen · <b>ein Gespräch führen</b> = sprechen</li><li><b>Hilfe leisten</b> = helfen · <b>Einfluss nehmen</b> = beeinflussen · <b>in Kauf nehmen</b> = akzeptieren · <b>nicht in Frage kommen</b> = nicht möglich sein</li></ul>"
    },
    {
     "titel": "Ein Bewerbungsschreiben",
     "html": "<ul><li><b>Einleitung:</b> Sehr geehrte/r … · mit großem Interesse habe ich Ihre Stellenanzeige gelesen. · hiermit bewerbe ich mich als …</li><li><b>Bisherige Tätigkeiten:</b> Nach erfolgreichem Abschluss meines … · Ein Praktikum bei … hat mir gezeigt, dass … · In meiner jetzigen Tätigkeit als … bin ich …</li><li><b>Gründe:</b> Die Arbeit in Ihrem Unternehmen reizt mich sehr, weil … · Aufgrund meiner Ausbildung glaube ich, dass …</li><li><b>Schluss:</b> Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr. · Mit freundlichen Grüßen</li><li><b>Kein Umgangssprache:</b> nicht „superinteressant“, „echt ok“, „cool“, „Bis die Tage“</li></ul>"
    },
    {
     "titel": "Wichtige Wörter im Arbeitsvertrag",
     "html": "<ul><li><b>Probezeit:</b> Kündigung mit kurzer Frist möglich · <b>Vergütung:</b> Lohn bei Ausbildung/Studium · <b>Regelstudienzeit:</b> Zeit, in der man fertig sein soll</li><li><b>Betriebsgeheimnis / Stillschweigen bewahren:</b> nicht weitererzählen · <b>Schriftform:</b> Änderungen nur schriftlich · <b>Schadensersatz:</b> Geld für einen Schaden</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "neuind1",
     "typ": "wahl",
     "titel": "📖 Lesen: Die Region wird immer attraktiver",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Die Region wird immer attraktiver",
      "absaetze": [
       "Kofi Mensah (27) strahlt, wenn man ihn fragt, warum er an den Rhein gekommen ist: „Ich kannte die Gegend schon, bevor ich hierher kam. Unser Deutschlehrer hat uns oft Fotos von den alten Städten am Fluss gezeigt.“",
       "Für Kofi war es wie ein Lottogewinn, als er die Chance bekam, hier ein Praktikum zu machen. Er ist einer von vielen, die wegen Arbeit oder Ausbildung gekommen sind. Das ist kein Zufall: Der Region geht es wirtschaftlich gut. Gleichzeitig macht man sich in den Betrieben Gedanken wegen der demografischen Entwicklung – die Bevölkerung schrumpft und der Bedarf an Fachkräften kann nur durch Zuwanderung gedeckt werden.",
       "Die große Stadt kam für Kofi wegen der hohen Mieten als Wohnort nicht in Frage. Er wohnt in einem Dorf zehn Kilometer entfernt und braucht mit der Straßenbahn 30 Minuten zur Arbeit. Die Fahrzeit nimmt er gern in Kauf. Nach dem Praktikum möchte er dual studieren.",
       "Billiger Wohnraum wird knapp. Die Regionalpolitik versucht deshalb, Einfluss auf den Arbeitsmarkt zu nehmen, indem sie kleineren Firmen Hilfe leistet, Fachkräfte zu finden und zu integrieren. Davon profitiert auch Kofi: Eine Integrationshelferin hat ihn bei der Wohnungssuche unterstützt und viele Gespräche mit ihm und für ihn geführt."
      ]
     },
     "items": [
      {
       "f": "Woher kannte Kofi die Region?",
       "o": [
        "aus dem Deutschunterricht",
        "aus einem Urlaub",
        "von Verwandten",
        "aus dem Fernsehen"
       ]
      },
      {
       "f": "Warum kommen viele Menschen in die Region?",
       "o": [
        "Es fehlen Fachkräfte.",
        "Es gibt viele Geburten.",
        "Die Wirtschaft hat Probleme.",
        "Die Mieten sind niedrig."
       ]
      },
      {
       "f": "Warum wohnt Kofi nicht in der Stadt?",
       "o": [
        "Die Mieten sind zu hoch.",
        "Er mag keine Städte.",
        "Es gibt keine Straßenbahn.",
        "Seine Firma liegt im Dorf."
       ]
      },
      {
       "f": "Wie hat die Integrationshelferin geholfen?",
       "o": [
        "bei Problemen im Alltag, z. B. der Wohnungssuche",
        "mit Deutschunterricht",
        "mit einem Praktikumsplatz",
        "mit Geld"
       ]
      }
     ]
    },
    {
     "id": "neuind2",
     "typ": "wahl",
     "titel": "Grammatik: Vermutungen äußern",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Eine große Stadt mit vielen Orten in der Umgebung, die wirtschaftlich eng verbunden sind, nennt man …",
       "o": [
        "Metropolregion.",
        "Dorfgemeinschaft.",
        "Landkreis.",
        "Kleinstadt."
       ]
      },
      {
       "f": "„Die Politik versucht, Einfluss auf den Arbeitsmarkt zu nehmen.“ =",
       "o": [
        "Die Politik versucht, den Arbeitsmarkt zu beeinflussen.",
        "Die Politik nimmt den Arbeitsmarkt.",
        "Die Politik bezahlt den Arbeitsmarkt.",
        "Die Politik ist beunruhigt."
       ]
      },
      {
       "f": "Wo findet man Nomen-Verb-Verbindungen besonders häufig?",
       "o": [
        "in schriftlichen Texten",
        "nur in Liedern",
        "nur in Kindersprache",
        "nie im Beruf"
       ]
      },
      {
       "f": "Sie möchten eine Einladung höflich ablehnen. Was sagen Sie?",
       "o": [
        "Vielen Dank für die Einladung, aber da habe ich leider schon einen Termin.",
        "Keine Lust.",
        "Das ist langweilig.",
        "Ich komme nie mit."
       ]
      },
      {
       "f": "Die Firma ___ die Kosten für den Umzug.",
       "o": [
        "trägt",
        "nimmt",
        "macht",
        "führt"
       ]
      },
      {
       "f": "In der ___ kann man mit einer kurzen Frist kündigen.",
       "o": [
        "Probezeit",
        "Freizeit",
        "Regelstudienzeit",
        "Urlaubszeit"
       ]
      }
     ]
    },
    {
     "id": "neuind3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "die Arbeit",
        "in Ihrem Unternehmen",
        "reizt mich",
        "sehr",
        "weil",
        "ich",
        "mich für Recyclingtechnik",
        "interessiere"
       ],
       "a": [
        "die Arbeit in Ihrem Unternehmen reizt mich sehr weil ich mich für Recyclingtechnik interessiere"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "gesund2",
   "sitzung": 2,
   "icon": "🩺",
   "titel": "L7 · Gesund bleiben im Beruf",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Meinung, Abwägen, Widersprechen",
     "html": "<ul><li><b>Meinung:</b> Gesundheit heißt für mich, dass … · Meiner Ansicht nach sollte man …</li><li><b>Abwägen:</b> Viele Leute meinen, dass …, aber … · Ich bin da geteilter Meinung: Einerseits …, andererseits …</li><li><b>Widersprechen:</b> Das sehe ich anders: … · Im Gegenteil, meiner Ansicht nach … · Das finde ich schwierig, denn …</li></ul>"
    },
    {
     "titel": "Infinitiv mit zu",
     "html": "<ul><li>Es war normal, den ganzen Tag Fußball <b>zu spielen</b>.</li><li><b>trennbares Verb:</b> zu in der Mitte – Ich hatte mehr Lust, auf meine Geschwister auf<b>zu</b>passen.</li><li><b>mit Modalverb:</b> Infinitiv + zu + Modalverb – …, mit den Ärzten diskutieren <b>zu müssen</b>.</li><li><b>Passiv:</b> Partizip II + zu + werden – …, dauernd von den Patienten gerufen <b>zu werden</b>.</li><li><b>Nach diesen Ausdrücken:</b> Ich habe (keine) Zeit/Lust/die Chance … · Es ist normal/wichtig/anstrengend … · Ich beabsichtige/habe vor/plane/versuche … · Ich hoffe/freue mich/befürchte/ärgere mich …</li></ul>"
    },
    {
     "titel": "Um Rat bitten und Vorschläge machen",
     "html": "<ul><li><b>um Rat bitten:</b> Wie soll ich mit dem Kunden jetzt umgehen? · Wen muss ich jetzt anrufen? · Was würden Sie mir empfehlen? · Wie kann ich das Problem in den Griff bekommen?</li><li><b>Vorschläge:</b> Das Wichtigste ist, dass Sie … · Sie sollten zuerst …, später können Sie dann … · Bitten Sie den Apotheker darum, … · Besorgen Sie auf jeden Fall zuerst …</li></ul>"
    },
    {
     "titel": "Berichte im Beruf",
     "html": "<ul><li>nur <b>Fakten</b>, keine subjektiven Einschätzungen · den Bericht <b>unterschreiben</b> · so kurz wie möglich, so ausführlich wie nötig · <b>Stichworte und Abkürzungen</b> · immer genau <b>Datum, Uhrzeit, Namen</b></li></ul>"
    },
    {
     "titel": "Ausdrücke mit es",
     "html": "<ul><li>es sich leichter machen · es eilig haben · es gut/schwer haben · es geht um … · es gibt … · es kommt darauf an · es ist nie zu spät</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "gesund1",
     "typ": "wahl",
     "titel": "📖 Lesen: Pflegeteam Nordstadt – Datum: 2.12.",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Pflegeteam Nordstadt – Datum: 2.12.",
      "absaetze": [
       "Liebe Frau Nowak,",
       "bitte machen Sie die Tour wie besprochen. Wichtig: Immer alles dokumentieren, auch wenn alles normal ist!",
       "**Herr Petz:** hatte gestern Kreislaufprobleme; bitte Blutdruck und Puls messen. Fragen, welche Lebensmittel er braucht, und diese besorgen.\n**Herr Klein:** Einnahme des Parkinsonmittels kontrollieren; genug Vorrat da?\n**Frau Seidel:** hat gestern kaum gegessen. Beim Essen helfen; bitte Geduld haben und gut zureden.\n**Frau Wolf:** Schlüssel für die Wohnung anbei.",
       "Mit Dank und Gruß\nOskar Wehr, Pflegedienstleitung"
      ]
     },
     "items": [
      {
       "f": "Was für eine Textsorte ist das?",
       "o": [
        "ein Arbeitsplan",
        "ein Protokoll",
        "ein Vertrag",
        "ein Bericht"
       ]
      },
      {
       "f": "Was soll Frau Nowak bei Herrn Petz tun?",
       "o": [
        "Blutdruck messen und einkaufen",
        "ihm beim Essen helfen",
        "seine Tabletten zählen",
        "den Schlüssel abgeben"
       ]
      },
      {
       "f": "Warum braucht Frau Seidel Hilfe?",
       "o": [
        "Sie hat gestern kaum gegessen.",
        "Sie hatte Kreislaufprobleme.",
        "Ihr Medikament fehlt.",
        "Sie hat keinen Schlüssel."
       ]
      },
      {
       "f": "Was ist besonders wichtig?",
       "o": [
        "alles dokumentieren",
        "schnell arbeiten",
        "nichts aufschreiben",
        "die Angehörigen anrufen"
       ]
      }
     ]
    },
    {
     "id": "gesund2",
     "typ": "wahl",
     "titel": "Grammatik: Meinung, Abwägen, Widersprechen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Gesundheit ist nicht alles, aber ohne Gesundheit ist alles nichts.“ – Was bedeutet das?",
       "o": [
        "Ohne Gesundheit kann man nichts genießen.",
        "Gesundheit ist unwichtig.",
        "Geld ist wichtiger als Gesundheit.",
        "Man braucht nichts außer Gesundheit."
       ]
      },
      {
       "f": "Ich hatte keine Lust, mein Zimmer ___.",
       "o": [
        "aufzuräumen",
        "zu aufräumen",
        "aufräumen zu",
        "aufgeräumt zu"
       ]
      },
      {
       "f": "Manche Patienten sind darauf angewiesen, rund um die Uhr versorgt ___.",
       "o": [
        "zu werden",
        "werden zu",
        "zu worden",
        "zu wurden"
       ]
      },
      {
       "f": "Ich hoffe, mich bald weiterbilden ___.",
       "o": [
        "zu können",
        "können zu",
        "zu kann",
        "zukönnen"
       ]
      },
      {
       "f": "Nach welchem Ausdruck steht KEIN Infinitiv mit zu?",
       "o": [
        "Ich muss …",
        "Ich habe vor, …",
        "Es ist wichtig, …",
        "Ich habe die Chance, …"
       ]
      },
      {
       "f": "Ich plane, nächstes Jahr eine Weiterbildung ___.",
       "o": [
        "zu machen",
        "machen",
        "gemacht",
        "machen zu können zu"
       ]
      },
      {
       "f": "Eine Untersuchung, damit Krankheiten früh erkannt werden, heißt …",
       "o": [
        "Vorsorgeuntersuchung.",
        "Notaufnahme.",
        "Pflegebericht.",
        "Übergabe."
       ]
      }
     ]
    },
    {
     "id": "gesund3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "es",
        "ist",
        "eine Herausforderung",
        "sich",
        "dauernd",
        "weiterzubilden"
       ],
       "a": [
        "es ist eine Herausforderung sich dauernd weiterzubilden"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "habe",
        "keine Lust",
        "jeden Abend",
        "vor dem Computer",
        "zu sitzen"
       ],
       "a": [
        "ich habe keine Lust jeden Abend vor dem Computer zu sitzen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "spiel2",
   "sitzung": 2,
   "icon": "🎮",
   "titel": "Spielrunde 2",
   "minuten": 24,
   "tafel": [
    {
     "titel": "🎮 Spielrunde",
     "html": "<p>Erst das <b>Duell</b> (zwei Namen werden gezogen), dann die <b>Breakout-Räume</b> und am Ende das <b>Abschluss-Quiz</b> – es läuft automatisch, alle 20 Sekunden eine neue Frage.</p>"
    }
   ],
   "aufgaben": [
    {
     "id": "sp2a",
     "typ": "duell",
     "titel": "Duell: Wer ist schneller?",
     "minuten": 6,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
      {
       "f": "Arbeit ohne offizielle Meldung beim Amt nennt man …",
       "o": [
        "Schwarzarbeit.",
        "Zeitarbeit.",
        "Saisonarbeit.",
        "Kurzarbeit."
       ]
      },
      {
       "f": "Die Kundin ___ den Vertrag.",
       "o": [
        "unterschreibt",
        "schreibt … unter",
        "unterschreiben",
        "untergeschrieben"
       ]
      },
      {
       "f": "Ich hatte keine Lust, mein Zimmer ___.",
       "o": [
        "aufzuräumen",
        "zu aufräumen",
        "aufräumen zu",
        "aufgeräumt zu"
       ]
      },
      {
       "f": "Schweißer schweißen Metallstücke ___.",
       "o": [
        "zusammen",
        "auseinander",
        "durch",
        "weg"
       ]
      },
      {
       "f": "Die Firma ___ die Kosten für den Umzug.",
       "o": [
        "trägt",
        "nimmt",
        "macht",
        "führt"
       ]
      },
      {
       "f": "In der ___ kann man mit einer kurzen Frist kündigen.",
       "o": [
        "Probezeit",
        "Freizeit",
        "Regelstudienzeit",
        "Urlaubszeit"
       ]
      },
      {
       "f": "Eine Untersuchung, damit Krankheiten früh erkannt werden, heißt …",
       "o": [
        "Vorsorgeuntersuchung.",
        "Notaufnahme.",
        "Pflegebericht.",
        "Übergabe."
       ]
      },
      {
       "f": "Ich hoffe, mich bald weiterbilden ___.",
       "o": [
        "zu können",
        "können zu",
        "zu kann",
        "zukönnen"
       ]
      },
      {
       "f": "Eine große Stadt mit vielen Orten in der Umgebung, die wirtschaftlich eng verbunden sind, nennt man …",
       "o": [
        "Metropolregion.",
        "Dorfgemeinschaft.",
        "Landkreis.",
        "Kleinstadt."
       ]
      },
      {
       "f": "Manche Patienten sind darauf angewiesen, rund um die Uhr versorgt ___.",
       "o": [
        "zu werden",
        "werden zu",
        "zu worden",
        "zu wurden"
       ]
      },
      {
       "f": "Ich plane, nächstes Jahr eine Weiterbildung ___.",
       "o": [
        "zu machen",
        "machen",
        "gemacht",
        "machen zu können zu"
       ]
      },
      {
       "f": "„Wir haben gestern 30 Stühle bekommen, aber fünf sind kaputt. Das ist schon das zweite Mal!“ – Was ist der Grund des Anrufs?",
       "o": [
        "Beschwerde",
        "Angebot",
        "Bestellung/Buchung",
        "Einladung"
       ]
      },
      {
       "f": "„Könnten Sie uns bitte die Preise für 200 Kartons schicken?“ – Was ist der Grund?",
       "o": [
        "Angebot (Anfrage)",
        "Beschwerde",
        "Buchung",
        "Kündigung"
       ]
      },
      {
       "f": "Eine Aufgabe erledigen heißt in der Logistik oft …",
       "o": [
        "einen Auftrag abwickeln.",
        "einen Auftrag stapeln.",
        "einen Auftrag beladen.",
        "einen Auftrag verweigern."
       ]
      }
     ]
    },
    {
     "id": "sp2b",
     "typ": "partner",
     "titel": "Breakout: Rollenspiele aus dem Buch",
     "minuten": 10,
     "anleitung": "Zu zweit im Breakout-Raum: A beginnt, B reagiert. Nach jeder Karte Rollen tauschen. Nutzt die Redemittel.",
     "karten": [K("Problem am Telefon lösen", "Eine Lieferung ist nicht angekommen. Ruf beim Lieferanten an und kläre das Problem.", ["Ich rufe an wegen …", "Die Lieferung sollte eigentlich am … kommen.", "Bis wann können Sie …?"], "Du arbeitest beim Lieferanten. Entschuldige dich, frag nach der Bestellnummer, biete eine Lösung an.", ["Das tut mir leid.", "Können Sie mir bitte die Bestellnummer sagen?", "Wir schicken die Ware sofort …"]),
K("Zu- und abraten: Minijob oder Teilzeit?", "Deine Freundin überlegt, einen Minijob neben der Ausbildung zu machen. Rate zu.", ["Ich würde dir raten, …", "Ein Vorteil ist, dass …", "An deiner Stelle würde ich …"], "Du rätst eher ab. Nenne Nachteile und eine Alternative.", ["Ich würde eher davon abraten, weil …", "Bedenke, dass …", "Wäre es nicht besser, …?"]),
K("Um Rat bitten: Rückenschmerzen im Job", "Du hast oft Rückenschmerzen bei der Arbeit. Bitte deine Kollegin um Rat.", ["Hast du einen Tipp, wie …?", "Was würdest du an meiner Stelle machen?", "Ich habe schon versucht, … zu …"], "Du bist die Kollegin. Mach zwei Vorschläge und nenne Angebote der Firma.", ["Du könntest versuchen, …", "Es ist wichtig, regelmäßig …", "Die Firma bietet … an."])]
    },
    {
     "id": "sp2c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 6,
     "items": [
      {
       "f": "„Hast du die Werkstatt schon aufgeräumt?“ – „Ja klar, die Werkstatt ___ schon lange aufgeräumt!“",
       "o": [
        "ist",
        "wird",
        "hat",
        "wurde"
       ]
      },
      {
       "f": "Vorsicht, die Tür ___ frisch gestrichen!",
       "o": [
        "ist",
        "wird",
        "hat",
        "worden"
       ]
      },
      {
       "f": "„Hast du die Chefin informiert?“ – „Ja, die Chefin ___ informiert.“",
       "o": [
        "ist",
        "wird",
        "hat",
        "worden"
       ]
      },
      {
       "f": "Der Ausbilder ___ die Anweisung ein zweites Mal.",
       "o": [
        "wiederholt",
        "holt … wieder",
        "wiedergeholt",
        "wiederholen"
       ]
      },
      {
       "f": "Nach welchem Ausdruck steht KEIN Infinitiv mit zu?",
       "o": [
        "Ich muss …",
        "Ich habe vor, …",
        "Es ist wichtig, …",
        "Ich habe die Chance, …"
       ]
      },
      {
       "f": "Im letzten Jahr ___ viele neue Lehrlinge ausgebildet.",
       "o": [
        "wurden",
        "sind",
        "haben",
        "werden worden"
       ]
      },
      {
       "f": "Eine Firma hat viele Aufträge für die nächsten Monate. Die ___ ist gut.",
       "o": [
        "Auftragslage",
        "Liegezeit",
        "Auslastung des Hafens",
        "Schwarzarbeit"
       ]
      },
      {
       "f": "Sie möchten eine Einladung höflich ablehnen. Was sagen Sie?",
       "o": [
        "Vielen Dank für die Einladung, aber da habe ich leider schon einen Termin.",
        "Keine Lust.",
        "Das ist langweilig.",
        "Ich komme nie mit."
       ]
      },
      {
       "f": "Was gehört NICHT zu den Tipps für effektives Telefonieren?",
       "o": [
        "möglichst viele Floskeln benutzen",
        "freundlich und deutlich sprechen",
        "einfache Sätze bilden",
        "Verständnis zeigen"
       ]
      },
      {
       "f": "Wo findet man Nomen-Verb-Verbindungen besonders häufig?",
       "o": [
        "in schriftlichen Texten",
        "nur in Liedern",
        "nur in Kindersprache",
        "nie im Beruf"
       ]
      },
      {
       "f": "Der Kunde akzeptiert die Lieferung nicht. Er …",
       "o": [
        "verweigert die Annahme.",
        "trifft den Fahrer an.",
        "lädt die Ware ab.",
        "bestätigt die Lieferung."
       ]
      },
      {
       "f": "„Gesundheit ist nicht alles, aber ohne Gesundheit ist alles nichts.“ – Was bedeutet das?",
       "o": [
        "Ohne Gesundheit kann man nichts genießen.",
        "Gesundheit ist unwichtig.",
        "Geld ist wichtiger als Gesundheit.",
        "Man braucht nichts außer Gesundheit."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "kueche3",
   "sitzung": 3,
   "icon": "🍽️",
   "titel": "L8 · Küche, Service, Lieferung",
   "minuten": 17,
   "tafel": [
    {
     "titel": "Adjektiv vor dem Nomen",
     "html": "<ul><li><b>nach dem bestimmten Artikel:</b> der interessant<b>e</b> Kochkurs · im vegetarisch<b>en</b> Restaurant · die richtig<b>e</b> Adresse</li><li><b>nach dem unbestimmten Artikel:</b> ein interessant<b>er</b> Kochkurs · ein angenehm<b>es</b> Ambiente</li><li><b>ohne Artikel:</b> interessant<b>er</b> Kochkurs · mit traditionell<b>en</b> Gerichten · frisch<b>er</b> Fisch</li><li>Faustregel: Wenn der Artikel die Endung schon zeigt, bekommt das Adjektiv meist -e oder -en.</li></ul>"
    },
    {
     "titel": "Zweck und Ziel",
     "html": "<ul><li><b>damit</b> (Nebensatz, Verb am Ende): Er diktiert das Rezept, <b>damit</b> die Teilnehmer die Mengen <b>haben</b>.</li><li><b>um … zu + Infinitiv</b> (gleiches Subjekt): <b>Um</b> einen guten Risotto <b>zu machen</b>, braucht man Zeit.</li><li><b>zum + substantivierter Infinitiv:</b> <b>Zum Einkaufen</b> macht er sich eine Liste. · <b>Zum Rühren</b> nehme ich einen Kochlöffel.</li></ul>"
    },
    {
     "titel": "Lieferungen reklamieren",
     "html": "<ul><li><b>Koch:</b> Ich warte schon seit einer Stunde auf Sie. · Ich möchte die Lieferung erst prüfen. · Das war anders vereinbart. Ich hatte … bestellt. · Ich hatte ausdrücklich darauf hingewiesen, dass …</li><li><b>Händler:</b> Ich bringe Ihre Lieferung. · Wo kann ich die Sachen abstellen? · Da muss ein Missverständnis vorliegen. · Das ist hier nicht auf dem Lieferschein vermerkt. · Wir können Ihnen die Ware bis … nachliefern. · Wäre das eine akzeptable Alternative für Sie?</li></ul>"
    },
    {
     "titel": "Erfolgreich verhandeln",
     "html": "<ul><li><b>Verlangen Sie viel!</b> Wer mehr verlangt, bekommt auch mehr.</li><li><b>Wer fragt, der führt.</b> Fragen stellen, Forderungen wiederholen, Ausdauer zeigen.</li><li><b>Reden ist Silber, Schweigen ist Gold.</b> Pausen aushalten – Stille zeigt Selbstbewusstsein.</li><li><b>Small Talk und Humor:</b> Interesse zeigen, Gesprächspartner mit Namen ansprechen.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "kueche1",
     "typ": "sortieren",
     "titel": "Steht das Adjektiv nach dem bestimmten, dem unbestimmten ode",
     "minuten": 4,
     "anleitung": "Steht das Adjektiv nach dem bestimmten, dem unbestimmten oder ohne Artikel?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "bestimmter Artikel"
      },
      {
       "k": "1",
       "t": "unbestimmter Artikel"
      },
      {
       "k": "2",
       "t": "ohne Artikel"
      }
     ],
     "items": [
      {
       "t": "im vegetarischen Restaurant",
       "k": "0"
      },
      {
       "t": "die richtige Adresse",
       "k": "0"
      },
      {
       "t": "ein angenehmes Ambiente",
       "k": "1"
      },
      {
       "t": "eine eigene Speisekarte",
       "k": "1"
      },
      {
       "t": "mit traditionellen Gerichten",
       "k": "2"
      },
      {
       "t": "leckere Hähnchen",
       "k": "2"
      }
     ]
    },
    {
     "id": "kueche2",
     "typ": "wahl",
     "titel": "Grammatik: Adjektiv vor dem Nomen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Der schnell___ Kellner bringt die Suppe.",
       "o": [
        "e",
        "er",
        "en",
        "es"
       ]
      },
      {
       "f": "Die Köchin gibt dem hungrig___ Gast ein Stück Brot.",
       "o": [
        "en",
        "e",
        "er",
        "em"
       ]
      },
      {
       "f": "Ein jung___ Mann isst einen frisch___ Fisch.",
       "o": [
        "er … en",
        "e … en",
        "en … er",
        "er … er"
       ]
      },
      {
       "f": "Sie trinkt ein kalt___ Bier in einem modern___ Lokal.",
       "o": [
        "es … en",
        "e … en",
        "es … em",
        "en … es"
       ]
      },
      {
       "f": "Ich benutze ein Küchenmesser, um Kartoffeln ___.",
       "o": [
        "zu schälen",
        "schälen",
        "zum Schälen",
        "geschält"
       ]
      },
      {
       "f": "___ nehme ich einen Mixer.",
       "o": [
        "Zum Pürieren",
        "Zu pürieren",
        "Um pürieren",
        "Damit pürieren"
       ]
      },
      {
       "f": "„Den Kürzeren ziehen“ bedeutet …",
       "o": [
        "verlieren, weniger bekommen",
        "gewinnen",
        "etwas kürzen",
        "eine Pause machen"
       ]
      }
     ]
    },
    {
     "id": "kueche3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich",
        "reibe",
        "den Parmesan",
        "frisch",
        "damit",
        "der Risotto",
        "besser",
        "schmeckt"
       ],
       "a": [
        "ich reibe den Parmesan frisch damit der Risotto besser schmeckt"
       ],
       "p": "."
      },
      {
       "w": [
        "ein Koch",
        "muss",
        "gut mit Stress",
        "umgehen können",
        "weil",
        "es",
        "abends",
        "sehr hektisch",
        "ist"
       ],
       "a": [
        "ein Koch muss gut mit Stress umgehen können weil es abends sehr hektisch ist"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "bewerb3",
   "sitzung": 3,
   "icon": "📨",
   "titel": "Haltestelle C · Bewerbung Schritt für Schritt",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Jobsuche",
     "html": "<ul><li><b>Jobsuche der Arbeitsagentur:</b> größte kostenlose Jobbörse · <b>Berufenet:</b> Infos zu Berufen und ihren deutschen Bezeichnungen · <b>BIZ</b> (Berufsinformationszentrum): kostenlose Beratung vor Ort</li><li><b>allgemeine</b> und <b>branchenspezifische</b> Jobbörsen · Stellengesuche und Lebensläufe online stellen</li><li><b>Jobmessen:</b> Überblick über den Arbeitsmarkt, persönliche Kontakte mit Firmenvertretern</li><li>eine Stelle <b>finden</b> · einen Überblick <b>bekommen</b> · im Stellenteil <b>recherchieren</b> · den Lebenslauf online <b>stellen</b> · Kontakt <b>herstellen</b> · ins Gespräch <b>kommen</b></li></ul>"
    },
    {
     "titel": "Schlüsselqualifikationen",
     "html": "<ul><li><b>Belastbarkeit:</b> gut mit Druck umgehen · <b>Flexibilität:</b> sich leicht an neue Situationen anpassen</li><li><b>Kundenorientierung:</b> Kundenwünsche erfüllen · <b>Lernbereitschaft:</b> immer neues Wissen aneignen</li><li><b>Motivation:</b> sich für die Ziele des Unternehmens einsetzen · <b>Organisationsfähigkeit:</b> Abläufe planen</li><li><b>Selbstständigkeit:</b> eigenständig entscheiden · <b>Zuverlässigkeit:</b> Vereinbarungen einhalten</li></ul>"
    },
    {
     "titel": "Das Anschreiben",
     "html": "<ul><li><b>Wichtig:</b> passt zur Anzeige · kurze, klare Sätze · freundlich und sachlich · im Aktiv</li><li><b>Vermeiden:</b> allgemeine Floskeln · Umgangssprache · Abkürzungen (u. a., m. M. n.)</li><li><b>Aufbau:</b> Betreff → Bezug auf die Anzeige → Anrede → Begründung → Berufserfahrung → Persönliches → Bitte um Vorstellungsgespräch</li><li><b>Redemittel:</b> Ich habe Erfahrung in … · Ich bin vertraut mit … · Ich bin gewohnt, … zu … · Ich verfüge über … · Ich lege Wert auf …</li></ul>"
    },
    {
     "titel": "Phasen des Bewerbungsgesprächs",
     "html": "<ul><li>1. Aufwärmphase (Handschlag, Smalltalk) · 2. Qualifikation und Motivation · 3. persönlicher Hintergrund · 4. Informationen über Firma und Arbeitsplatz · 5. Arbeitsbedingungen (Eintritt, Gehalt, Arbeitszeit) · 6. Ihre Fragen · 7. Abschluss</li><li>Fragen nach <b>Schwangerschaft, Religion, Gewerkschaft, Gesundheit</b> muss man <b>nicht</b> beantworten.</li><li><b>Höflich fragen:</b> Nehmen Sie doch bitte Platz. · Darf ich Ihnen etwas zu trinken anbieten? · Wann wäre es Ihnen möglich anzufangen? · Könnten Sie noch etwas über die Höhe meines Gehalts sagen?</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "bewerb1",
     "typ": "wahl",
     "titel": "📖 Lesen: Jobsuche: Elektro, Umkreis Darmstadt",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Jobsuche: Elektro, Umkreis Darmstadt",
      "absaetze": [
       "**Elektroniker – Betriebstechnik** · veröffentlicht 23.03. · Den Recruit Team (Personalvermittlung) · Darmstadt, 0 km · Beginn 09.05.\n**Elektrofachkraft** · 28.04. · Elektro Rahl GmbH · Darmstadt, 0 km · Beginn sofort\n**Elektriker Wind – Quereinsteiger** · 07.05. · zeitjobpartner – Personalmanagement · Weiterstadt, 6 km · Beginn 01.08.\n**Elektroanlagenmonteur/in** · 16.03. · Yannowi Electronics GmbH · Büttelborn, 9 km · Beginn sofort\n**Servicetechniker Außendienst** · 09.05. · ÖsGeTek Personal Recruiting · Frankfurt, 27 km · Beginn sofort\n**Elektroniker/in – Betriebstechnik** · 15.03. · Tratsch & Söhne GmbH · Mannheim, 46 km · Beginn 01.06."
      ]
     },
     "items": [
      {
       "f": "Welches Angebot ist am aktuellsten?",
       "o": [
        "Servicetechniker Außendienst (09.05.)",
        "Elektrofachkraft (28.04.)",
        "Elektroniker/in Mannheim (15.03.)",
        "Elektroanlagenmonteur/in (16.03.)"
       ]
      },
      {
       "f": "Welche Firma ist am weitesten entfernt?",
       "o": [
        "Tratsch & Söhne in Mannheim",
        "Elektro Rahl in Darmstadt",
        "Yannowi in Büttelborn",
        "ÖsGeTek in Frankfurt"
       ]
      },
      {
       "f": "Wo könnte Manuel am spätesten anfangen?",
       "o": [
        "beim Elektriker-Angebot in Weiterstadt",
        "bei Elektro Rahl",
        "bei Yannowi",
        "bei ÖsGeTek"
       ]
      },
      {
       "f": "Welches Angebot hat vermutlich die Firma selbst gestellt?",
       "o": [
        "Elektro Rahl GmbH",
        "zeitjobpartner – Personalmanagement",
        "ÖsGeTek Personal Recruiting",
        "Den Recruit Team"
       ]
      }
     ]
    },
    {
     "id": "bewerb2",
     "typ": "wahl",
     "titel": "Grammatik: Jobsuche",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Vergütung“ ist fast das Gleiche wie …",
       "o": [
        "Lohn oder Gehalt.",
        "Urlaub.",
        "Kündigung.",
        "Ausbildung."
       ]
      },
      {
       "f": "Eine Person, die aus einem anderen Berufsfeld kommt und keine Ausbildung für die neue Tätigkeit hat, ist ein …",
       "o": [
        "Quereinsteiger.",
        "Auszubildender.",
        "Vertreter.",
        "Arbeitgeber."
       ]
      },
      {
       "f": "Sie möchten Ihre Kontaktfähigkeit zeigen. Welcher Satz passt am besten in ein Anschreiben?",
       "o": [
        "Ich komme leicht mit Menschen in Kontakt, zum Beispiel mit den Eltern im Kindergarten meiner Tochter.",
        "Ich bin echt kommunikativ.",
        "Kontakte sind voll mein Ding.",
        "Ich rede halt viel."
       ]
      }
     ]
    },
    {
     "id": "bewerb3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich",
        "bin",
        "gewohnt",
        "Arbeiten",
        "beim Kunden",
        "selbstständig",
        "zu erledigen"
       ],
       "a": [
        "ich bin gewohnt Arbeiten beim Kunden selbstständig zu erledigen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "weltwe3",
   "sitzung": 3,
   "icon": "🌐",
   "titel": "L9 · Weltweit im Netz",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Art und Weise: indem – ohne zu – ohne dass",
     "html": "<ul><li><b>indem</b> nennt das Mittel (Wie?): Ein Webauftritt funktioniert weltweit, <b>indem</b> er mehrsprachig <b>ist</b>.</li><li><b>ohne dass</b> – etwas Erwartetes passiert nicht (verschiedene oder gleiche Subjekte): Der Text muss auf die Seite passen, <b>ohne dass</b> man den Stil ändern <b>muss</b>.</li><li><b>ohne … zu</b> – nur bei <b>gleichem Subjekt</b>: Man sollte nichts veröffentlichen, <b>ohne zu</b> recherchieren, wie es wirkt.</li></ul>"
    },
    {
     "titel": "Partizip I und II als Adjektive",
     "html": "<ul><li><b>Partizip I</b> (Infinitiv + d) + Endung: die bestehen<b>den</b> Mängel · der gelten<b>de</b> Terminplan – Etwas ist <b>aktuell</b>.</li><li><b>Partizip II</b> + Endung: die installiert<b>e</b> Homepage · der erstellt<b>e</b> Entwurf – Etwas ist <b>geschehen / gemacht worden</b>.</li><li>Mit Erweiterung: Den <b>von Ihnen bis zum 10.12.</b> erstellten Entwurf haben wir kommentiert.</li></ul>"
    },
    {
     "titel": "…einander",
     "html": "<ul><li>Präposition + einander = gegenseitig: Alle sind <b>miteinander</b> vernetzt. · Alles greift <b>ineinander</b>. · Wir sind <b>füreinander</b> da.</li><li>aneinander · aufeinander · beieinander · gegeneinander · hintereinander · nacheinander · untereinander · voneinander · zueinander</li></ul>"
    },
    {
     "titel": "Ein Beschwerdebrief",
     "html": "<ul><li>Aufbau: Anrede → Benennung des Problems → anfängliche Vereinbarung → Projektverlauf → Konsequenzen → Aufforderung zum Handeln → Gruß</li><li>Die von Ihnen am … installierte Homepage hat nach wie vor große Mängel. · Wir einigten uns auf … · Sie versprachen … · Deshalb können wir den Termin nicht halten. · Wir fordern Sie auf, dafür zu sorgen, dass …</li></ul>"
    },
    {
     "titel": "Kultursensible Webseiten",
     "html": "<ul><li><b>Sprache:</b> nur ein Teil der Nutzer spricht Englisch → mehrsprachig anbieten; Textlänge unterschiedlich</li><li><b>Mimik und Gestik:</b> Gesten werden unterschiedlich verstanden</li><li><b>Layout:</b> nicht alle Sprachen von links nach rechts → Navigation vertikal</li><li><b>Farben:</b> unterschiedliche Bedeutungen (z. B. Rot: Kraft, Reinheit, Trauer, Glück)</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "weltwe1",
     "typ": "wahl",
     "titel": "📖 Lesen: Global erfolgreich online",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Global erfolgreich online",
      "absaetze": [
       "Eine Webseite, die in Skandinavien gut ankommt, wird in anderen Teilen der Welt vielleicht gar nicht verstanden. Der Auftritt muss deshalb kulturell flexibel sein.",
       "**Sprache:** Nur ein Viertel der Internetnutzer spricht wirklich Englisch. Bieten Sie Ihre Inhalte in den Sprachen Ihrer Kunden an – und denken Sie daran, dass Übersetzungen unterschiedlich lang sind.",
       "**Bilder und Gesten:** Ein erhobener Daumen bedeutet in Europa Zustimmung, in manchen Ländern ist er unhöflich. Veröffentlichen Sie keine Bilder, ohne ihre Wirkung zu prüfen.",
       "**Layout:** Nicht alle Sprachen werden von links nach rechts gelesen. Eine senkrechte Navigation am linken Rand funktioniert für fast alle Nutzer.",
       "**Farben:** Rot steht in Europa für Kraft und Gefühl, in China für Glück, in Indien für Reinheit, in Südafrika auch für Trauer. Lassen Sie sich beraten, bevor Sie Ihre Seite freischalten."
      ]
     },
     "items": [
      {
       "f": "Webseiten …",
       "o": [
        "müssen kulturelle Unterschiede berücksichtigen.",
        "funktionieren überall gleich.",
        "werden vor allem in Skandinavien gelesen."
       ]
      },
      {
       "f": "Eine nur englischsprachige Seite …",
       "o": [
        "versteht nur ein Teil der Kunden.",
        "spricht alle Kunden an.",
        "lassen die Kunden übersetzen."
       ]
      },
      {
       "f": "Gesten mit der Hand …",
       "o": [
        "werden leicht missverstanden.",
        "sind überall auf der Welt gleich.",
        "darf man auf Webseiten nie zeigen."
       ]
      },
      {
       "f": "Man muss beachten, dass …",
       "o": [
        "Sprachen verschiedene Leserichtungen haben.",
        "alle von links nach rechts lesen.",
        "horizontale Navigation am besten ist."
       ]
      },
      {
       "f": "Farben sollte man …",
       "o": [
        "passend zu den Zielgruppen einsetzen.",
        "möglichst wenig verwenden.",
        "nur nach dem Produkt auswählen."
       ]
      }
     ]
    },
    {
     "id": "weltwe2",
     "typ": "wahl",
     "titel": "Grammatik: Art und Weise: indem – ohne zu – ohne dass",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Für einen guten Internetauftritt muss man die ___ gut kennen.",
       "o": [
        "Zielgruppe",
        "Währung",
        "Marktlücke",
        "Produktion"
       ]
      },
      {
       "f": "Neue Kunden kann man nicht gewinnen, ___ Werbung zu machen.",
       "o": [
        "ohne",
        "ohne dass",
        "indem",
        "damit"
       ]
      },
      {
       "f": "Der Auftrag wurde geändert, ___ wir informiert wurden.",
       "o": [
        "ohne dass",
        "ohne zu",
        "indem",
        "um"
       ]
      },
      {
       "f": "Für Nachbesserungen ist die den Auftrag ___ Firma zuständig.",
       "o": [
        "ausführende",
        "ausgeführte",
        "ausführenden",
        "ausführen"
       ]
      },
      {
       "f": "Wir sind solidarisch. Wir sind ___ da.",
       "o": [
        "füreinander",
        "gegeneinander",
        "voneinander",
        "auseinander"
       ]
      },
      {
       "f": "Die ___ Rechner hatten weitere Probleme.",
       "o": [
        "verwendeten",
        "verwendenden",
        "verwendete",
        "verwenden"
       ]
      },
      {
       "f": "Er hat die Seite freigeschaltet, ___ sie zu testen.",
       "o": [
        "ohne",
        "ohne dass",
        "indem",
        "statt dass"
       ]
      }
     ]
    },
    {
     "id": "weltwe3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Kunden",
        "hält",
        "man",
        "indem",
        "man",
        "attraktive Angebote",
        "macht"
       ],
       "a": [
        "Kunden hält man indem man attraktive Angebote macht"
       ],
       "p": "."
      },
      {
       "w": [
        "die Lieferung",
        "meines",
        "vor vier Wochen",
        "bei Ihnen",
        "gekauften",
        "Schranks",
        "ist noch nicht erfolgt"
       ],
       "a": [
        "die Lieferung meines vor vier Wochen bei Ihnen gekauften Schranks ist noch nicht erfolgt"
       ],
       "p": "."
      },
      {
       "w": [
        "das Besondere",
        "an der Firma",
        "ist",
        "dass",
        "alle Mitarbeitenden",
        "weltweit",
        "miteinander",
        "vernetzt sind"
       ],
       "a": [
        "das Besondere an der Firma ist dass alle Mitarbeitenden weltweit miteinander vernetzt sind"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "gutger3",
   "sitzung": 3,
   "icon": "📄",
   "titel": "L10 · Gut geregelt im Job",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Präpositionen mit Genitiv",
     "html": "<ul><li><b>während</b> der Arbeitszeit · <b>anlässlich</b> unserer Betriebsversammlung · <b>statt</b> eines Betriebsausflugs</li><li><b>wegen</b> des Feiertags · <b>aufgrund</b> des Auftragsmangels · <b>trotz</b> des Mangels an Arbeitskräften</li><li><b>innerhalb</b> des Gebäudes · <b>außerhalb</b> des Betriebes</li><li>Beim Sprechen verwendet man nach *wegen, trotz, statt* oft den Dativ: wegen dem Feiertag.</li></ul>"
    },
    {
     "titel": "Der Arbeitsvertrag",
     "html": "<ul><li>Er regelt die <b>Rechte und Pflichten</b> zwischen Arbeitgeber/in und Arbeitnehmer/in.</li><li>Typische Punkte: Beginn des Arbeitsverhältnisses · Probezeit · Tätigkeit · Vergütung · Arbeitszeit · Urlaub · Krankheit · Nebentätigkeit · Verschwiegenheit · Kündigung</li><li>Das Arbeitsverhältnis muss im Rahmen der <b>Gesetze</b> bleiben. Es können ein <b>Tarifvertrag</b> (für die Branche) oder eine <b>Betriebsvereinbarung</b> (Betriebsrat + Arbeitgeber) gelten.</li></ul>"
    },
    {
     "titel": "Kündigung",
     "html": "<ul><li><b>ordentliche Kündigung:</b> fristgerecht – gesetzlich vier Wochen zum 15. oder zum Monatsende; in Verträgen oft anders geregelt</li><li><b>außerordentliche Kündigung:</b> nur mit triftigem Grund, meistens <b>fristlos</b> (z. B. Diebstahl, Gewalt, Belästigung; für Beschäftigte z. B. kein Lohn, Mobbing)</li></ul>"
    },
    {
     "titel": "Mit Vorgesetzten sprechen",
     "html": "<ul><li>Vorgesetzte: Unsere Kernzeit beginnt um … · Sie sollten im Team eine Lösung finden. · Wir bezahlen Sie ja schon über Tarif.</li><li>Beschäftigte: Ich weiß, aber … · Könnte ich bis … etwas später anfangen? · Ich kann nur im … Urlaub nehmen, weil … · Ich finde, dass … Euro mehr angemessen wären.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "gutger1",
     "typ": "wahl",
     "titel": "📖 Lesen: Arbeitsvertrag – Druckerei Hansen (Arbeitgeber) und Frau Leyla Aydın (Arbeitnehmerin)",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Arbeitsvertrag – Druckerei Hansen (Arbeitgeber) und Frau Leyla Aydın (Arbeitnehmerin)",
      "absaetze": [
       "§1 Das Arbeitsverhältnis beginnt am 1. März.",
       "§2 Als Probezeit werden 6 Monate vereinbart. Während der Probezeit kann das Arbeitsverhältnis von beiden Seiten mit einer Frist von 2 Wochen gekündigt werden.",
       "§3 Frau Aydın wird als Mediengestalterin eingestellt. Sie ist verpflichtet, auch andere zumutbare Arbeiten auszuführen, die ihren Vorkenntnissen entsprechen.",
       "§4 Die monatliche Bruttovergütung beträgt 3.050 €. Die Vergütung wird am Ende eines Monats gezahlt.",
       "§5 Die regelmäßige Arbeitszeit beträgt wöchentlich ohne die Berücksichtigung von Pausen 38 Stunden.",
       "§6 Die Arbeitnehmerin hat Anspruch auf 28 Arbeitstage Urlaub. Die Festlegung des Urlaubs ist mit dem Arbeitgeber abzustimmen."
      ]
     },
     "items": [
      {
       "f": "Wie lange kann man in der Probezeit kündigen?",
       "o": [
        "mit einer Frist von 2 Wochen",
        "gar nicht",
        "mit einer Frist von 6 Monaten",
        "nur zum Monatsende"
       ]
      },
      {
       "f": "Was muss Frau Aydın außer ihrer Haupttätigkeit machen?",
       "o": [
        "andere zumutbare Arbeiten, die zu ihren Kenntnissen passen",
        "jede Arbeit, die im Betrieb gerade anfällt",
        "Überstunden am Wochenende ohne Bezahlung",
        "Aufgaben in der Buchhaltung und im Verkauf"
       ]
      },
      {
       "f": "Die 38 Stunden …",
       "o": [
        "enthalten keine Pausen.",
        "enthalten die Pausen.",
        "gelten nur in der Probezeit.",
        "sind Überstunden."
       ]
      },
      {
       "f": "Den Urlaub …",
       "o": [
        "muss sie mit dem Arbeitgeber abstimmen.",
        "kann sie frei festlegen.",
        "bestimmt nur der Arbeitgeber.",
        "bekommt sie erst nach einem Jahr."
       ]
      }
     ]
    },
    {
     "id": "gutger2",
     "typ": "wahl",
     "titel": "Grammatik: Präpositionen mit Genitiv",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Das Gehalt **vor** Abzug von Steuern und Abgaben ist das …",
       "o": [
        "Bruttogehalt.",
        "Nettogehalt.",
        "Urlaubsgeld.",
        "Trinkgeld."
       ]
      },
      {
       "f": "Bei ___ kann man Arbeitsbeginn und -ende selbst wählen, nur die Kernzeit ist fest.",
       "o": [
        "Gleitzeit",
        "Teilzeit",
        "Probezeit",
        "Schichtarbeit"
       ]
      },
      {
       "f": "„Spätestens am dritten Werktag muss man eine ärztliche ___ vorlegen.“",
       "o": [
        "Bescheinigung",
        "Rechnung",
        "Bewerbung",
        "Genehmigung"
       ]
      },
      {
       "f": "„Jede Nebentätigkeit ist untersagt“ bedeutet:",
       "o": [
        "Ein zweiter Job ist verboten.",
        "Ein zweiter Job ist erwünscht.",
        "Man muss Überstunden machen.",
        "Man darf nicht krank werden."
       ]
      },
      {
       "f": "Aufgrund ___ Auftragsmangels gibt es Kurzarbeit.",
       "o": [
        "des",
        "dem",
        "der",
        "den"
       ]
      },
      {
       "f": "Innerhalb ___ Gebäudes ist Rauchen verboten.",
       "o": [
        "des",
        "dem",
        "das",
        "der"
       ]
      },
      {
       "f": "Darf man im Betrieb seine Meinung sagen?",
       "o": [
        "Ja, solange man den Betriebsfrieden nicht gefährdet.",
        "Nein, Meinungen sind während der Arbeit verboten.",
        "Ja, auch mit politischer Werbung für Parteien.",
        "Nur in der Pause und außerhalb des Gebäudes."
       ]
      }
     ]
    },
    {
     "id": "gutger3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich habe",
        "das Recht",
        "während",
        "der Arbeitszeit",
        "auf die Toilette",
        "zu gehen"
       ],
       "a": [
        "ich habe das Recht während der Arbeitszeit auf die Toilette zu gehen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "digita3",
   "sitzung": 3,
   "icon": "💻",
   "titel": "L11 · Digital im Job",
   "minuten": 19,
   "tafel": [
    {
     "titel": "je + Komparativ …, desto/umso + Komparativ …",
     "html": "<ul><li><b>Je</b> öfter ich das Handy aus<b>schalte</b>, <b>desto</b> entspannter <b>lebe</b> ich.</li><li><b>Je</b> mehr Nachrichten ich <b>bekomme</b>, <b>umso</b> besser <b>fühle</b> ich mich.</li><li>Nebensatz mit *je*: Verb am Ende. Hauptsatz mit *desto/umso*: Komparativ direkt danach, dann das Verb.</li></ul>"
    },
    {
     "titel": "Eine Grafik beschreiben",
     "html": "<ul><li>Die Grafik zeigt, … · Sie stammt aus dem Jahr … · Für die Untersuchung wurden … befragt.</li><li>Die am meisten genutzte Funktion ist … · 90 % der Befragten … · Weniger als die Hälfte … · Ungefähr zwei Drittel …</li><li>An letzter Stelle steht … · Nur die wenigsten … · Beide Grafiken zeigen … · Sowohl … als auch …</li></ul>"
    },
    {
     "titel": "Nomen-Verb-Verbindungen",
     "html": "<ul><li>auf etwas Bezug <b>nehmen</b> · etwas in Erfahrung <b>bringen</b> · etwas in Anspruch <b>nehmen</b></li><li>einen Auftrag <b>erteilen</b> · sich mit jemandem in Verbindung <b>setzen</b> · in Betracht <b>kommen</b></li><li>zur Folge <b>haben</b> · jemandem einen Vorschlag <b>unterbreiten</b></li></ul>"
    },
    {
     "titel": "Eine Reklamation schreiben",
     "html": "<ul><li>Inhalt: Betreff · Ort und Datum des Kaufs · Produkt- und Typenbezeichnung · Kaufpreis · Fehlerbeschreibung</li><li>Ich nehme Bezug auf … · Ich möchte hiermit … reklamieren. · Falls dabei Kosten entstehen sollten, … · Ich lege die Originalrechnung bei.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "digita1",
     "typ": "wahl",
     "titel": "📖 Lesen: Mein Monat ohne Smartphone",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Mein Monat ohne Smartphone",
      "absaetze": [
       "Letzten Winter habe ich gemerkt, dass ich mein Handy über 100-mal am Tag in die Hand nehme. Ich war ständig nervös und konnte mich bei der Arbeit kaum noch konzentrieren. Also habe ich es für einen Monat in die Schublade gelegt.",
       "Am schwersten war die erste Woche: Ich wusste nicht, ob mir jemand geschrieben hatte, und ich fühlte mich ausgeschlossen. Mit meinen Freunden habe ich in dieser Zeit telefoniert – mit dem Festnetz! – oder wir haben uns einfach getroffen.",
       "Das Beste war die Ruhe. Ich habe wieder Bücher gelesen und besser geschlafen. Heute benutze ich das Smartphone wieder, aber nach 20 Uhr bleibt es aus, und die meisten Benachrichtigungen habe ich abgeschaltet."
      ]
     },
     "items": [
      {
       "f": "Warum hat der Autor auf das Handy verzichtet?",
       "o": [
        "Er war nervös und unkonzentriert.",
        "Sein Handy war kaputt.",
        "Sein Chef hat es verlangt.",
        "Er wollte Geld sparen."
       ]
      },
      {
       "f": "Was war am Anfang schwer?",
       "o": [
        "Er fühlte sich ausgeschlossen.",
        "Er hatte zu viel Arbeit.",
        "Seine Freunde haben ihn nicht mehr angerufen.",
        "Er konnte nicht schlafen."
       ]
      },
      {
       "f": "Wie hat er mit Freunden kommuniziert?",
       "o": [
        "per Festnetz oder persönlich",
        "nur über E-Mail am Computer",
        "gar nicht, er war allein",
        "über den Laptop seiner Schwester"
       ]
      },
      {
       "f": "Wie nutzt er das Handy heute?",
       "o": [
        "mit klaren Regeln",
        "gar nicht mehr",
        "genauso viel wie früher",
        "nur noch beruflich"
       ]
      }
     ]
    },
    {
     "id": "digita2",
     "typ": "wahl",
     "titel": "Grammatik: je + Komparativ …, desto/umso + Komparativ …",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Je mehr Apps ich verwende, ___",
       "o": [
        "desto weniger Speicher habe ich.",
        "desto ich habe weniger Speicher.",
        "desto weniger Speicher ich habe.",
        "dann habe ich weniger Speicher."
       ]
      },
      {
       "f": "64 % – das ist …",
       "o": [
        "ungefähr zwei Drittel.",
        "ungefähr ein Viertel.",
        "etwa die Hälfte.",
        "fast alle."
       ]
      },
      {
       "f": "Wir haben ein großes Projekt bekommen. Das hat zur ___, dass wir viele Überstunden machen müssen.",
       "o": [
        "Folge",
        "Wirkung",
        "Ursache",
        "Frage"
       ]
      },
      {
       "f": "Was macht die Firma, wenn **kein** Gerätefehler vorliegt?",
       "o": [
        "Sie schickt einen Kostenvoranschlag.",
        "Sie repariert kostenlos.",
        "Sie tauscht das Gerät sofort.",
        "Sie antwortet nicht."
       ]
      },
      {
       "f": "Welcher Satz drückt **Bedenken** aus?",
       "o": [
        "Ich sehe die Gefahr, dass private Daten öffentlich werden.",
        "Die Ideen der Autorin finde ich wirklich super.",
        "Ein Bekannter hat so eine tolle Stelle gefunden.",
        "Ich habe die gleiche Erfahrung gemacht wie sie."
       ]
      }
     ]
    },
    {
     "id": "digita3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "je",
        "länger",
        "ich im Internet",
        "surfe",
        "desto",
        "müder",
        "bin",
        "ich"
       ],
       "a": [
        "je länger ich im Internet surfe desto müder bin ich"
       ],
       "p": "."
      },
      {
       "w": [
        "je",
        "besser",
        "ich Deutsch",
        "verstehe",
        "umso",
        "leichter",
        "finde",
        "ich eine Stelle"
       ],
       "a": [
        "je besser ich Deutsch verstehe umso leichter finde ich eine Stelle"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "spiel3",
   "sitzung": 3,
   "icon": "🎮",
   "titel": "Spielrunde 3",
   "minuten": 24,
   "tafel": [
    {
     "titel": "🎮 Spielrunde",
     "html": "<p>Erst das <b>Duell</b> (zwei Namen werden gezogen), dann die <b>Breakout-Räume</b> und am Ende das <b>Abschluss-Quiz</b> – es läuft automatisch, alle 20 Sekunden eine neue Frage.</p>"
    }
   ],
   "aufgaben": [
    {
     "id": "sp3a",
     "typ": "duell",
     "titel": "Duell: Wer ist schneller?",
     "minuten": 6,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
      {
       "f": "Wir haben ein großes Projekt bekommen. Das hat zur ___, dass wir viele Überstunden machen müssen.",
       "o": [
        "Folge",
        "Wirkung",
        "Ursache",
        "Frage"
       ]
      },
      {
       "f": "Sie möchten Ihre Kontaktfähigkeit zeigen. Welcher Satz passt am besten in ein Anschreiben?",
       "o": [
        "Ich komme leicht mit Menschen in Kontakt, zum Beispiel mit den Eltern im Kindergarten meiner Tochter.",
        "Ich bin echt kommunikativ.",
        "Kontakte sind voll mein Ding.",
        "Ich rede halt viel."
       ]
      },
      {
       "f": "Das Gehalt **vor** Abzug von Steuern und Abgaben ist das …",
       "o": [
        "Bruttogehalt.",
        "Nettogehalt.",
        "Urlaubsgeld.",
        "Trinkgeld."
       ]
      },
      {
       "f": "___ Abwiegen benutzt man eine Waage.",
       "o": [
        "Zum",
        "Um",
        "Damit",
        "Für zu"
       ]
      },
      {
       "f": "Der schnell___ Kellner bringt die Suppe.",
       "o": [
        "e",
        "er",
        "en",
        "es"
       ]
      },
      {
       "f": "„Den Kürzeren ziehen“ bedeutet …",
       "o": [
        "verlieren, weniger bekommen",
        "gewinnen",
        "etwas kürzen",
        "eine Pause machen"
       ]
      },
      {
       "f": "Eine schwangere Lagerarbeiterin …",
       "o": [
        "darf bestimmte schwere Arbeiten nicht mehr machen.",
        "muss das Arbeitsverhältnis sofort kündigen.",
        "bekommt ab sofort keinen Lohn mehr.",
        "muss in der Schwangerschaft mehr Überstunden machen."
       ]
      },
      {
       "f": "„Jede Nebentätigkeit ist untersagt“ bedeutet:",
       "o": [
        "Ein zweiter Job ist verboten.",
        "Ein zweiter Job ist erwünscht.",
        "Man muss Überstunden machen.",
        "Man darf nicht krank werden."
       ]
      },
      {
       "f": "Darf man im Betrieb seine Meinung sagen?",
       "o": [
        "Ja, solange man den Betriebsfrieden nicht gefährdet.",
        "Nein, Meinungen sind während der Arbeit verboten.",
        "Ja, auch mit politischer Werbung für Parteien.",
        "Nur in der Pause und außerhalb des Gebäudes."
       ]
      },
      {
       "f": "64 % – das ist …",
       "o": [
        "ungefähr zwei Drittel.",
        "ungefähr ein Viertel.",
        "etwa die Hälfte.",
        "fast alle."
       ]
      },
      {
       "f": "Bei ___ kann man Arbeitsbeginn und -ende selbst wählen, nur die Kernzeit ist fest.",
       "o": [
        "Gleitzeit",
        "Teilzeit",
        "Probezeit",
        "Schichtarbeit"
       ]
      },
      {
       "f": "„Spätestens am dritten Werktag muss man eine ärztliche ___ vorlegen.“",
       "o": [
        "Bescheinigung",
        "Rechnung",
        "Bewerbung",
        "Genehmigung"
       ]
      },
      {
       "f": "Neue Kunden kann man nicht gewinnen, ___ Werbung zu machen.",
       "o": [
        "ohne",
        "ohne dass",
        "indem",
        "damit"
       ]
      },
      {
       "f": "Wir suchen einen kompetent___ Koch.",
       "o": [
        "en",
        "er",
        "e",
        "es"
       ]
      }
     ]
    },
    {
     "id": "sp3b",
     "typ": "partner",
     "titel": "Breakout: Rollenspiele aus dem Buch",
     "minuten": 10,
     "anleitung": "Zu zweit im Breakout-Raum: A beginnt, B reagiert. Nach jeder Karte Rollen tauschen. Nutzt die Redemittel.",
     "karten": [K("Eine Lieferung reklamieren", "Du arbeitest im Restaurant. 20 kg Tomaten sind verdorben angekommen. Reklamiere beim Lieferanten.", ["Ich muss leider eine Lieferung reklamieren.", "Die Ware war …", "Wir erwarten, dass Sie …"], "Du bist der Lieferant. Reagiere höflich und verhandle eine Lösung (Ersatz oder Gutschrift).", ["Das tut uns sehr leid.", "Wir könnten Ihnen … anbieten.", "Wäre das für Sie in Ordnung?"]),
K("Bewerbungsgespräch", "Du bewirbst dich als Koch/Köchin oder Lagerist/in. Beantworte die Fragen und stell selbst eine Frage.", ["Ich habe Erfahrung in …", "Meine Stärken sind …", "Ich hätte noch eine Frage zu …"], "Du führst das Gespräch. Frag nach Erfahrung, Stärken und Arbeitszeiten.", ["Erzählen Sie doch etwas über sich.", "Warum möchten Sie bei uns arbeiten?", "Wann könnten Sie anfangen?"]),
K("Mit der Vorgesetzten sprechen", "Du möchtest eine Fortbildung im Bereich Digitalisierung machen. Sprich mit deiner Chefin.", ["Ich würde gern mit Ihnen über … sprechen.", "Je mehr ich über … weiß, desto …", "Wäre es möglich, dass die Firma …?"], "Du bist die Chefin. Frag nach Kosten, Zeit und Nutzen für die Firma.", ["Was kostet die Fortbildung?", "Wie viel Zeit brauchen Sie dafür?", "Welchen Vorteil hat das für das Team?"])]
    },
    {
     "id": "sp3c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 6,
     "items": [
      {
       "f": "Der Händler bietet an, die fehlende Ware am nächsten Tag zu bringen. Er möchte …",
       "o": [
        "nachliefern.",
        "abstellen.",
        "anrichten.",
        "vermerken."
       ]
      },
      {
       "f": "Eine Person, die aus einem anderen Berufsfeld kommt und keine Ausbildung für die neue Tätigkeit hat, ist ein …",
       "o": [
        "Quereinsteiger.",
        "Auszubildender.",
        "Vertreter.",
        "Arbeitgeber."
       ]
      },
      {
       "f": "Er hat die Seite freigeschaltet, ___ sie zu testen.",
       "o": [
        "ohne",
        "ohne dass",
        "indem",
        "statt dass"
       ]
      },
      {
       "f": "Innerhalb ___ Gebäudes ist Rauchen verboten.",
       "o": [
        "des",
        "dem",
        "das",
        "der"
       ]
      },
      {
       "f": "Welcher Satz drückt **Bedenken** aus?",
       "o": [
        "Ich sehe die Gefahr, dass private Daten öffentlich werden.",
        "Die Ideen der Autorin finde ich wirklich super.",
        "Ein Bekannter hat so eine tolle Stelle gefunden.",
        "Ich habe die gleiche Erfahrung gemacht wie sie."
       ]
      },
      {
       "f": "Wir sind solidarisch. Wir sind ___ da.",
       "o": [
        "füreinander",
        "gegeneinander",
        "voneinander",
        "auseinander"
       ]
      },
      {
       "f": "Ein jung___ Mann isst einen frisch___ Fisch.",
       "o": [
        "er … en",
        "e … en",
        "en … er",
        "er … er"
       ]
      },
      {
       "f": "Die Köchin gibt dem hungrig___ Gast ein Stück Brot.",
       "o": [
        "en",
        "e",
        "er",
        "em"
       ]
      },
      {
       "f": "Je mehr Apps ich verwende, ___",
       "o": [
        "desto weniger Speicher habe ich.",
        "desto ich habe weniger Speicher.",
        "desto weniger Speicher ich habe.",
        "dann habe ich weniger Speicher."
       ]
      },
      {
       "f": "Der Auftrag wurde geändert, ___ wir informiert wurden.",
       "o": [
        "ohne dass",
        "ohne zu",
        "indem",
        "um"
       ]
      },
      {
       "f": "Was macht die Firma, wenn **kein** Gerätefehler vorliegt?",
       "o": [
        "Sie schickt einen Kostenvoranschlag.",
        "Sie repariert kostenlos.",
        "Sie tauscht das Gerät sofort.",
        "Sie antwortet nicht."
       ]
      },
      {
       "f": "„Vergütung“ ist fast das Gleiche wie …",
       "o": [
        "Lohn oder Gehalt.",
        "Urlaub.",
        "Kündigung.",
        "Ausbildung."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "ankomm4",
   "sitzung": 4,
   "icon": "✈️",
   "titel": "L12 · Ankommen in der Welt",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Folgen ausdrücken",
     "html": "<ul><li><b>sodass</b> (Nebensatz, Verb am Ende): In einem neuen Land ist vieles ungewohnt, <b>sodass</b> man für viele Dinge mehr Zeit <b>braucht</b>.</li><li><b>deshalb · folglich · infolgedessen</b> (Hauptsatz, Verb direkt danach): Man kann nicht alles wissen, <b>folglich braucht</b> man Hilfe.</li><li>Auch möglich: …, man <b>braucht</b> <b>deshalb</b> Hilfe.</li></ul>"
    },
    {
     "titel": "Verben, Nomen und Adjektive mit Präpositionen",
     "html": "<ul><li>sich vorbereiten <b>auf</b> + A · die Vorbereitung <b>auf</b> + A · vorbereitet <b>auf</b> + A</li><li>sprechen <b>über</b> + A / das Gespräch <b>über</b> + A · sprechen <b>mit</b> + D / das Gespräch <b>mit</b> + D</li><li>sich ärgern <b>über</b> + A / der Ärger <b>über</b> + A / ärgerlich <b>über</b> + A</li><li>danken <b>für</b> + A / der Dank <b>für</b> + A / dankbar <b>für</b> + A · informieren <b>über</b> + A / die Information <b>über</b> + A / informiert <b>über</b> + A</li><li>Tipp: Lernen Sie solche Ausdrücke immer mit einem Beispielsatz.</li></ul>"
    },
    {
     "titel": "Probleme im Betrieb besprechen",
     "html": "<ul><li><b>ein Problem schildern:</b> Es gibt da ein Problem. · Es geht um Folgendes: … · Ich habe ein Problem mit …</li><li><b>um Erklärung bitten:</b> Erzählen Sie mal genau, wie das passiert ist. · Was hatten Sie denn vereinbart?</li><li><b>sich entschuldigen:</b> Das habe ich übersehen. · Ich bitte um Entschuldigung. · Das kommt nicht wieder vor.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "ankomm1",
     "typ": "wahl",
     "titel": "📖 Lesen: Herzlich willkommen bei SolarVita",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Herzlich willkommen bei SolarVita",
      "absaetze": [
       "Sehr geehrte Frau Haddad,",
       "herzlich willkommen! Wie Sie wissen, stehen unsere neuen Solarmodule kurz vor der weltweiten Markteinführung. Infolgedessen sind wir besonders froh, Sie ab sofort im Team zu haben.",
       "Wir sehen uns als weltoffenes Unternehmen, folglich ist es uns wichtig, dass Sie sich schnell bei uns zu Hause fühlen. Aus Erfahrung wissen wir, dass die erste Zeit in einem neuen Land eine große Herausforderung ist. Vieles ist neu, sodass auch einfache Aufgaben viel Kraft kosten. Deshalb hat ein internationales Team diese Willkommensmappe erarbeitet. Sie soll Ihnen helfen, sich in der Firma und in der Region zurechtzufinden. Bitte lesen Sie besonders die Hinweise zur Arbeitszeit und zum Unfallschutz.",
       "Sie hatten ja bereits Kontakt mit Ihrem Mentor, Herrn Brandt. Wenden Sie sich jederzeit an ihn, wenn Sie bei einem Problem nicht weiterkommen.",
       "Für Verbesserungsvorschläge zur Mappe sind wir immer dankbar.",
       "Mit freundlichen Grüßen\nJulia Weber (Personalabteilung)"
      ]
     },
     "items": [
      {
       "f": "Warum ist die Firma froh, dass Frau Haddad jetzt kommt?",
       "o": [
        "Die neuen Produkte kommen bald weltweit auf den Markt.",
        "Eine Kollegin hat überraschend gekündigt.",
        "Die Firma zieht nächsten Monat in ein neues Gebäude.",
        "Im Herbst findet eine wichtige Messe statt."
       ]
      },
      {
       "f": "Wozu dient die Mappe?",
       "o": [
        "Sie soll beim Zurechtfinden in Firma und Region helfen.",
        "Sie enthält den Arbeitsvertrag und das Gehalt.",
        "Sie ist ein Geschenk für die wichtigsten Kunden.",
        "Sie beschreibt die Technik der neuen Solarmodule."
       ]
      },
      {
       "f": "Welche Informationen sind besonders wichtig?",
       "o": [
        "Arbeitszeit und Unfallschutz",
        "Urlaub und Gehalt",
        "Sportvereine",
        "Restaurants in der Region"
       ]
      },
      {
       "f": "Bei Problemen kann sie sich wenden an …",
       "o": [
        "ihren Mentor.",
        "den Betriebsrat.",
        "die Geschäftsführung.",
        "niemanden."
       ]
      }
     ]
    },
    {
     "id": "ankomm2",
     "typ": "wahl",
     "titel": "Grammatik: Folgen ausdrücken",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ein Mitarbeiter bekommt am ersten Tag eine ___ mit allen wichtigen Informationen.",
       "o": [
        "Willkommensmappe",
        "Kündigung",
        "Gehaltsabrechnung",
        "Krankmeldung"
       ]
      },
      {
       "f": "Ich möchte mehr Zeit für mich haben, deshalb ___",
       "o": [
        "arbeite ich jetzt Teilzeit.",
        "ich arbeite jetzt Teilzeit.",
        "ich jetzt Teilzeit arbeite.",
        "jetzt Teilzeit ich arbeite."
       ]
      },
      {
       "f": "Welcher Satz drückt aus, dass etwas **noch immer** schwierig ist?",
       "o": [
        "Es ist für mich bis heute schwierig, dass …",
        "Mein erster Eindruck war, dass …",
        "An … habe ich mich sehr schnell gewöhnt.",
        "Ich finde vieles gar nicht so anders."
       ]
      },
      {
       "f": "Beppo ist ärgerlich ___ den neuen Termin.",
       "o": [
        "über",
        "auf",
        "für",
        "mit"
       ]
      },
      {
       "f": "Das Gespräch über ___ Projekt dauerte zwei Stunden.",
       "o": [
        "das",
        "dem",
        "des",
        "der"
       ]
      },
      {
       "f": "Bei solchen Leseaufgaben ist wichtig, …",
       "o": [
        "was im Text steht.",
        "was Sie selbst glauben.",
        "was Sie schon wissen.",
        "was am logischsten klingt."
       ]
      }
     ]
    },
    {
     "id": "ankomm3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "die Anlage",
        "kommt bald",
        "auf den Markt",
        "infolgedessen",
        "brauchen",
        "wir",
        "neue Mitarbeiter"
       ],
       "a": [
        "die Anlage kommt bald auf den Markt infolgedessen brauchen wir neue Mitarbeiter"
       ],
       "p": "."
      },
      {
       "w": [
        "man muss",
        "viele Dinge",
        "neu lernen",
        "sodass",
        "man",
        "am Anfang",
        "oft müde ist"
       ],
       "a": [
        "man muss viele Dinge neu lernen sodass man am Anfang oft müde ist"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "techni4",
   "sitzung": 4,
   "icon": "🔒",
   "titel": "Haltestelle D · Technik und Datenschutz",
   "minuten": 15,
   "tafel": [
    {
     "titel": "Ein Produkt beschreiben und verkaufen",
     "html": "<ul><li><b>Material:</b> … ist aus … · … besteht aus … · … wird aus … hergestellt.</li><li><b>Funktion:</b> Damit kann man … · … verwendet man, um … zu … · … dient dazu, …</li><li><b>Pluspunkte:</b> Das Besondere daran ist, dass … · Es ist besonders praktisch, wenn … · Ich würde es jedem empfehlen, der …</li></ul>"
    },
    {
     "titel": "Computerprobleme",
     "html": "<ul><li>Der Bildschirm <b>friert ein</b> / bleibt schwarz. · Das Programm <b>stürzt ab</b>. · Es liegt keine <b>Fehlermeldung</b> vor.</li><li>IT: Hast du das Programm beendet und <b>neu gestartet</b>? · Hast du den <b>Stecker</b> gezogen und wieder reingesteckt? · Ich schaue es mir mal an.</li><li>Beruhigen: Nur die Ruhe. · Nur nicht nervös werden. · Ganz ruhig bleiben.</li></ul>"
    },
    {
     "titel": "Datenschutz",
     "html": "<ul><li>Die <b>DSGVO</b> (Datenschutz-Grundverordnung) gilt EU-weit für alle, die <b>personenbezogene Daten</b> verarbeiten – auch für Firmen außerhalb Europas.</li><li><b>verarbeiten</b> = übermitteln, speichern, bearbeiten · Newsletter nur, wenn Kunden ihr <b>Einverständnis erklärt</b> haben.</li><li>Stellung nehmen: Viele sind der Meinung, dass …, aber ich … · Es ist zwar richtig, dass …, dennoch … · Ich bin der Auffassung, dass …</li></ul>"
    },
    {
     "titel": "Erklären, wie etwas funktioniert",
     "html": "<ul><li>Zuerst müssen Sie … öffnen. · Geben Sie … ein. · Sehen Sie den Button …? · Da klicken Sie bitte drauf. · Wiederholen Sie …</li><li>Typische Verben: öffnen · einschalten · auswählen · aktivieren · navigieren · koppeln · eingeben</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "techni1",
     "typ": "wahl",
     "titel": "📖 Lesen: Praktisches für jeden Tag",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Praktisches für jeden Tag",
      "absaetze": [
       "**Putz-Pantoffeln:** Haben Sie schon immer davon geträumt, ganz nebenbei zu putzen? An unseren aus Mikrofasern hergestellten Hausschuhen bleiben Schmutz und Staub einfach hängen – Sie müssen nur durch die Wohnung gehen! Die Überzieher können in der Waschmaschine gewaschen werden.",
       "**Brillen-Schlaufe:** Praktisch und modisch! Mit vier kleinen Gummibändchen machen Sie aus jeder Kette mit Ringverschluss eine Brillenkette, die farblich zu Ihrer Kleidung passt. Ein Bändchen steckt man durch den Verschluss, das andere wickelt man darum – fertig sind zwei Schlaufen.",
       "**Flaschen-Kappe:** Im Sommer draußen trinken macht Spaß – lästig sind nur Wespen. Die bunten Deckelchen aus Kunststoff steckt man einfach auf die Flasche, und kein Insekt kommt mehr hinein. Gleichzeitig sorgen die Farben dafür, dass alle ihre Flasche wiedererkennen."
      ]
     },
     "items": [
      {
       "f": "Woraus sind die Putz-Pantoffeln?",
       "o": [
        "aus Mikrofasern",
        "aus Gummi",
        "aus Kunststoff",
        "aus Wolle"
       ]
      },
      {
       "f": "Wie reinigt man die Pantoffeln?",
       "o": [
        "in der Maschine",
        "mit der Hand",
        "gar nicht – man wirft sie weg",
        "mit einem Staubsauger"
       ]
      },
      {
       "f": "Was braucht man für die Brillenkette?",
       "o": [
        "eine Kette und vier Bändchen",
        "eine neue Brille und Kleber",
        "spezielles Werkzeug",
        "einen Ring aus Gold"
       ]
      },
      {
       "f": "Die Flaschen-Kappe hat zwei Vorteile: Schutz vor Insekten und …",
       "o": [
        "man erkennt die eigene Flasche.",
        "das Getränk bleibt kalt.",
        "die Flasche geht nicht kaputt.",
        "sie ist umsonst."
       ]
      }
     ]
    },
    {
     "id": "techni2",
     "typ": "wahl",
     "titel": "Grammatik: Ein Produkt beschreiben und verkaufen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Die Kette ___ man, um die Brille immer dabeizuhaben.",
       "o": [
        "verwendet",
        "besteht",
        "dient",
        "stellt her"
       ]
      },
      {
       "f": "Es macht mich ___, wenn ein Programm abstürzt.",
       "o": [
        "wahnsinnig",
        "verzweifelt",
        "eingefroren",
        "vorhanden"
       ]
      },
      {
       "f": "Statt auf internen und ___ Festplatten speichert man heute die Daten häufig in der Cloud.",
       "o": [
        "externen",
        "sicheren",
        "kaputten",
        "gezogenen"
       ]
      },
      {
       "f": "Bei schweren Verstößen muss eine Firma im Extremfall bis zu 4 % ihres ___ bezahlen.",
       "o": [
        "Jahresumsatzes",
        "Gewinns pro Monat",
        "Personalbudgets",
        "Werbebudgets"
       ]
      },
      {
       "f": "„Bitte halten Sie Ihre Zugangsdaten unter Verschluss“ bedeutet:",
       "o": [
        "Niemand anders soll sie sehen.",
        "Schreiben Sie sie auf einen Zettel.",
        "Schicken Sie sie an Kollegen.",
        "Ändern Sie sie nie."
       ]
      },
      {
       "f": "Wir empfehlen Ihnen, das Kennwort ___ zu ändern. (= bald)",
       "o": [
        "zeitnah",
        "zeitweise",
        "rechtzeitig",
        "zeitlos"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "konfli4",
   "sitzung": 4,
   "icon": "🤝",
   "titel": "L13 · Konflikte fair lösen",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Irreale Konditionalsätze in der Vergangenheit",
     "html": "<ul><li>Realität: Ich habe das leider nicht gewusst.</li><li><b>Wenn</b> ich das <b>gewusst hätte</b>, <b>hätte</b> ich Sie früher <b>kontaktieren können</b>.</li><li><b>Wenn</b> der Service besser <b>gewesen wäre</b>, <b>wäre</b> ich bei der anderen Firma <b>geblieben</b>.</li><li>Form: hätte/wäre + Partizip II · mit Modalverb: hätte + Infinitiv + Modalverb im Infinitiv</li></ul>"
    },
    {
     "titel": "Relativsätze im Genitiv",
     "html": "<ul><li>der/das → <b>dessen</b> · die (Sg. und Pl.) → <b>deren</b></li><li>Ihr Freund, <b>dessen</b> Gehalt niedriger ist, war sauer. · Eine Frau, <b>deren</b> Karriere unterstützt wird, …</li><li>Die Großeltern, auf <b>deren</b> Hilfe sie angewiesen sind, … · Das Nomen nach dessen/deren hat <b>keinen Artikel</b>.</li></ul>"
    },
    {
     "titel": "Konflikte ansprechen und lösen",
     "html": "<ul><li><b>Vorwürfe:</b> Ich ärgere mich darüber, dass … · Mich stört es, wenn … · Ich finde es nicht in Ordnung, dass …</li><li><b>reagieren:</b> Das tut mir ja auch leid, aber … · Das sehe ich ein bisschen anders.</li><li><b>Missverständnisse klären:</b> Ich dachte, … · Wollten Sie nicht immer …?</li><li><b>Lösungen und Kompromisse:</b> Wie wäre es, wenn wir …? · Warum machen wir es in Zukunft nicht so: …? · Von mir aus gerne.</li></ul>"
    },
    {
     "titel": "Bestätigungsmail",
     "html": "<ul><li>Wie soeben telefonisch vereinbart, … · Unser Angebot beinhaltet … · Bitte teilen Sie uns noch mit, … · Die Preise finden Sie in unserem Flyer, den ich an diese Mail anhänge.</li><li>Wir freuen uns auf die Zusammenarbeit. · Bei Rückfragen können Sie sich jederzeit an mich wenden. · Sie erreichen mich werktags von 9 bis 17 Uhr.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "konfli1",
     "typ": "wahl",
     "titel": "📖 Lesen: Kurz nach Feierabend",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Kurz nach Feierabend",
      "absaetze": [
       "**Ron:** Gabriela, hast du kurz Zeit? Es gibt da ein Problem.\n**Gabriela:** Klar. Worum geht's?\n**Ron:** Ich habe in den letzten zwei Wochen fast jeden Abend deine Telefonate übernommen, weil du pünktlich gehen musstest. Ich mache das gern mal, aber es wird zu viel.\n**Gabriela:** Oh, das tut mir leid. Meine Tagesmutter ist krank, und mein Mann ist auf Dienstreise. Ich hätte dir das sagen sollen.\n**Ron:** Ehrlich gesagt hatte ich den Eindruck, dass es dir egal ist.\n**Gabriela:** Nein, gar nicht! Ich bin dir wirklich dankbar, dass du mir hilfst. Nächste Woche, wenn die Messe vorbei ist, übernehme ich deine Kunden am Freitag – dann kannst du früher ins Wochenende.\n**Ron:** Das ist doch eine gute Lösung."
      ]
     },
     "items": [
      {
       "f": "Was stört Ron?",
       "o": [
        "Er macht ständig Gabrielas Telefonate.",
        "Gabriela kommt immer zu spät.",
        "Gabriela ist unfreundlich zu Kunden.",
        "Er hat zu wenig Arbeit."
       ]
      },
      {
       "f": "Warum muss Gabriela pünktlich gehen?",
       "o": [
        "Die Kinderbetreuung fällt aus.",
        "Sie hat einen zweiten Job.",
        "Sie ist selbst krank.",
        "Sie macht eine Weiterbildung."
       ]
      },
      {
       "f": "Wofür entschuldigt sie sich?",
       "o": [
        "dass sie Ron nicht informiert hat",
        "dass sie krank war",
        "dass die Messe ausfällt",
        "dass sie Kunden verloren hat"
       ]
      },
      {
       "f": "Wie lösen die beiden das Problem?",
       "o": [
        "Gabriela übernimmt nächste Woche Rons Freitagskunden.",
        "Ron spricht mit dem Chef über Gabrielas Arbeitszeiten.",
        "Gabriela arbeitet ab jetzt jeden Abend länger.",
        "Sie organisieren gemeinsam einen Babysitter."
       ]
      }
     ]
    },
    {
     "id": "konfli2",
     "typ": "wahl",
     "titel": "Grammatik: Irreale Konditionalsätze in der Vergangenheit",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Wer einen Streit schnell vergisst und sich nicht rächt, ist …",
       "o": [
        "nicht nachtragend.",
        "nicht aufmerksam.",
        "nicht respektvoll.",
        "nicht direkt."
       ]
      },
      {
       "f": "Wenn mein Designer die Entwürfe früher geschickt hätte, ___",
       "o": [
        "wäre es nicht so stressig geworden.",
        "ist es nicht so stressig geworden.",
        "würde es nicht so stressig geworden.",
        "hätte es nicht so stressig geworden."
       ]
      },
      {
       "f": "„Wenn der Service besser gewesen wäre, wäre ich bei der anderen Firma geblieben.“ – Was ist passiert?",
       "o": [
        "Der Service war schlecht, deshalb hat die Kundin die Firma gewechselt.",
        "Der Service war gut, deshalb ist die Kundin bei der Firma geblieben.",
        "Die Kundin wechselt vielleicht später, wenn der Service schlecht wird.",
        "Die andere Firma hat der Kundin wegen Problemen gekündigt."
       ]
      },
      {
       "f": "Wie meldet man sich am besten am Telefon in der Firma?",
       "o": [
        "Firma Stilbruch, Sie sprechen mit Gabriela Bergmann, was kann ich für Sie tun?",
        "Hallo, hier ist Gabriela, wer ist denn da bitte am Apparat?",
        "Ja, bitte? Ich höre. Sagen Sie mir einfach, was Sie wollen.",
        "Stilbruch, guten Tag. Moment, ich muss erst meinen Kaffee holen."
       ]
      }
     ]
    },
    {
     "id": "konfli3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "wenn",
        "ich die Präsentation",
        "besser gestaltet",
        "hätte",
        "wäre",
        "der Chef",
        "zufrieden gewesen"
       ],
       "a": [
        "wenn ich die Präsentation besser gestaltet hätte wäre der Chef zufrieden gewesen"
       ],
       "p": "."
      },
      {
       "w": [
        "wenn",
        "ich davon",
        "gewusst",
        "hätte",
        "hätte",
        "ich früher",
        "anrufen",
        "können"
       ],
       "a": [
        "wenn ich davon gewusst hätte hätte ich früher anrufen können"
       ],
       "p": "."
      },
      {
       "w": [
        "die Firma",
        "sucht",
        "Ingenieurinnen",
        "deren",
        "Projekte",
        "international sind"
       ],
       "a": [
        "die Firma sucht Ingenieurinnen deren Projekte international sind"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "manler4",
   "sitzung": 4,
   "icon": "🎓",
   "titel": "L14 · Man lernt nie aus",
   "minuten": 19,
   "tafel": [
    {
     "titel": "Konjunktiv I – indirekte Rede",
     "html": "<ul><li>Der Enkel sagt: „Der alte Herr <b>sitzt</b> meistens am Schreibtisch.“ → In der Zeitung: Der alte Herr <b>sitze</b> meistens am Schreibtisch, sagt der Enkel.</li><li>Formen (er/sie/es/man): <b>sei · habe · müsse · könne · wolle · gebe</b> – Achtung: sie/Sie <b>seien</b></li><li>Wenn Konjunktiv I = Indikativ, nimmt man Konjunktiv II: Sie sagen, sie <b>hätten</b> keine Zeit. / sie <b>würden</b> kommen.</li><li>Mit dem Konjunktiv I zeigt der Schreiber, dass er die Aussage einer anderen Person wiedergibt.</li></ul>"
    },
    {
     "titel": "Irreale Vergleichssätze: als ob / als wenn / als",
     "html": "<ul><li>Er fühlt sich, <b>als ob</b> er an einem Wettkampf <b>teilnehmen würde</b>. (Er nimmt aber nicht teil.)</li><li>Er fühlt sich, <b>als</b> <b>würde</b> er an einem Wettkampf <b>teilnehmen</b>. ← bei *als* steht das Verb direkt danach!</li><li>Vergangenheit: …, als ob ich im Lotto <b>gewonnen hätte</b>. · …, als wäre ich komplett unvorbereitet.</li></ul>"
    },
    {
     "titel": "Förderung der Weiterbildung",
     "html": "<ul><li><b>Bildungsprämie:</b> für Erwerbstätige mit geringem Einkommen – der Staat übernimmt 50 %.</li><li><b>Stipendien:</b> z. B. für ausländische Akademiker, die in Deutschland studieren oder forschen.</li><li><b>Anerkennung:</b> Im Ausland erworbene Qualifikationen werden geprüft und anerkannt.</li><li><b>Agentur für Arbeit:</b> übernimmt Kosten z. B. bei (drohender) Arbeitslosigkeit – vorher Beratung!</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "manler1",
     "typ": "wahl",
     "titel": "📖 Lesen: Man lernt nie aus",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Man lernt nie aus",
      "absaetze": [
       "**1** Darko Petrović kam aus Serbien nach Deutschland, weil er hier Arbeit gefunden hatte. Er ist Elektriker und hilft in seiner Freizeit Jugendlichen in einem Jugendzentrum bei Reparaturen. Er wisse, wie es sei, wenn man in ein fremdes Land komme, sagt er. Obwohl er viel zu tun hat, sucht er eine berufliche Weiterbildung.",
       "**2** Er hört nicht mehr gut und läuft langsam, aber geistig fühlt er sich fit wie eh und je: Der 93-jährige Ernesto Ruiz ist der älteste Student an der Universität von Sevilla. Er sitze meistens am Schreibtisch und lese, berichtet seine Enkelin.",
       "**3** Mariam Haidari musste als Kind in Afghanistan jeden Tag einen langen Schulweg zurücklegen. Heute macht sie in Deutschland eine Ausbildung zur Elektronikerin und möchte danach studieren. Mit einigen Kollegen gebe es manchmal Probleme, weil viele Frauen in technischen Berufen nichts zutrauen würden.",
       "**4** Jonas Keller ist Lehrer an einer Berufsschule. Seit einem Unfall sitzt er im Rollstuhl. Das sei ein langer Lernprozess gewesen, betont er. Er kümmert sich besonders darum, für seine Schülerinnen und Schüler gute Ausbildungsplätze zu finden."
      ]
     },
     "items": [
      {
       "f": "Warum versteht Darko die Jugendlichen gut?",
       "o": [
        "Er hat selbst Erfahrung mit Migration.",
        "Er hat früher Pädagogik studiert.",
        "Er hat selbst drei Kinder in dem Alter.",
        "Er arbeitet hauptberuflich im Jugendzentrum."
       ]
      },
      {
       "f": "Was ist an Ernesto besonders?",
       "o": [
        "Er studiert mit über 90 Jahren.",
        "Er ist Professor an der Universität.",
        "Er hat nie in seinem Leben gearbeitet.",
        "Er hat gerade seinen Doktor gemacht."
       ]
      },
      {
       "f": "Welches Problem hat Mariam?",
       "o": [
        "Manche Kollegen trauen Frauen in der Technik wenig zu.",
        "Sie findet nach der Schule keinen Ausbildungsplatz.",
        "Ihr Weg zur Berufsschule ist sehr lang und gefährlich.",
        "Sie versteht die Fachsprache im Betrieb noch nicht."
       ]
      },
      {
       "f": "Wofür engagiert sich Jonas?",
       "o": [
        "für Ausbildungsplätze seiner Schüler",
        "für mehr Sportangebote an Schulen",
        "für bessere Noten in seinen Klassen",
        "für höhere Gehälter von Lehrkräften"
       ]
      }
     ]
    },
    {
     "id": "manler2",
     "typ": "wahl",
     "titel": "Grammatik: Konjunktiv I – indirekte Rede",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Die Schüler stellten fest, die Lehrerin ___ zwar nicht immer die besten Noten, aber sie lache gern.",
       "o": [
        "gebe",
        "gibt",
        "gäbe",
        "geben"
       ]
      },
      {
       "f": "Wozu benutzt man den Konjunktiv I in der Zeitung?",
       "o": [
        "um zu zeigen, dass man die Worte einer anderen Person wiedergibt",
        "um Wünsche und Träume für die Zukunft auszudrücken",
        "um besonders höflich nach etwas zu fragen",
        "um zu zeigen, dass die Information sicher stimmt"
       ]
      },
      {
       "f": "Vor der Prüfung fühlte ich mich, als ___ ich vor Gericht.",
       "o": [
        "wäre",
        "bin",
        "ob",
        "war"
       ]
      },
      {
       "f": "„Weiterbildung bedeutet, dass man …“",
       "o": [
        "im Beruf Qualifikationen in neuen Bereichen erwirbt.",
        "seinen alten Beruf aufgibt und etwas ganz anderes macht.",
        "zum ersten Mal in seinem Leben zur Schule geht.",
        "nur in seiner Freizeit und im Urlaub etwas lernt."
       ]
      }
     ]
    },
    {
     "id": "manler3",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Maschinenbau",
        "sei",
        "noch",
        "ein Männerberuf",
        "stellt",
        "sie fest"
       ],
       "a": [
        "Maschinenbau sei noch ein Männerberuf stellt sie fest"
       ],
       "p": "."
      },
      {
       "w": [
        "nach der Schule",
        "habe",
        "ich mich gefühlt",
        "als ob",
        "die Welt",
        "mir",
        "gehören würde"
       ],
       "a": [
        "nach der Schule habe ich mich gefühlt als ob die Welt mir gehören würde"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "spiel4",
   "sitzung": 4,
   "icon": "🎮",
   "titel": "Spielrunde 4",
   "minuten": 24,
   "tafel": [
    {
     "titel": "🎮 Spielrunde",
     "html": "<p>Erst das <b>Duell</b> (zwei Namen werden gezogen), dann die <b>Breakout-Räume</b> und am Ende das <b>Abschluss-Quiz</b> – es läuft automatisch, alle 20 Sekunden eine neue Frage.</p>"
    }
   ],
   "aufgaben": [
    {
     "id": "sp4a",
     "typ": "duell",
     "titel": "Duell: Wer ist schneller?",
     "minuten": 6,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
      {
       "f": "Statt auf internen und ___ Festplatten speichert man heute die Daten häufig in der Cloud.",
       "o": [
        "externen",
        "sicheren",
        "kaputten",
        "gezogenen"
       ]
      },
      {
       "f": "Die Schüler stellten fest, die Lehrerin ___ zwar nicht immer die besten Noten, aber sie lache gern.",
       "o": [
        "gebe",
        "gibt",
        "gäbe",
        "geben"
       ]
      },
      {
       "f": "Beppo ist ärgerlich ___ den neuen Termin.",
       "o": [
        "über",
        "auf",
        "für",
        "mit"
       ]
      },
      {
       "f": "Das Gespräch über ___ Projekt dauerte zwei Stunden.",
       "o": [
        "das",
        "dem",
        "des",
        "der"
       ]
      },
      {
       "f": "Die Kette ___ man, um die Brille immer dabeizuhaben.",
       "o": [
        "verwendet",
        "besteht",
        "dient",
        "stellt her"
       ]
      },
      {
       "f": "Wie meldet man sich am besten am Telefon in der Firma?",
       "o": [
        "Firma Stilbruch, Sie sprechen mit Gabriela Bergmann, was kann ich für Sie tun?",
        "Hallo, hier ist Gabriela, wer ist denn da bitte am Apparat?",
        "Ja, bitte? Ich höre. Sagen Sie mir einfach, was Sie wollen.",
        "Stilbruch, guten Tag. Moment, ich muss erst meinen Kaffee holen."
       ]
      },
      {
       "f": "„Bitte halten Sie Ihre Zugangsdaten unter Verschluss“ bedeutet:",
       "o": [
        "Niemand anders soll sie sehen.",
        "Schreiben Sie sie auf einen Zettel.",
        "Schicken Sie sie an Kollegen.",
        "Ändern Sie sie nie."
       ]
      },
      {
       "f": "„Weiterbildung bedeutet, dass man …“",
       "o": [
        "im Beruf Qualifikationen in neuen Bereichen erwirbt.",
        "seinen alten Beruf aufgibt und etwas ganz anderes macht.",
        "zum ersten Mal in seinem Leben zur Schule geht.",
        "nur in seiner Freizeit und im Urlaub etwas lernt."
       ]
      },
      {
       "f": "Wenn mein Designer die Entwürfe früher geschickt hätte, ___",
       "o": [
        "wäre es nicht so stressig geworden.",
        "ist es nicht so stressig geworden.",
        "würde es nicht so stressig geworden.",
        "hätte es nicht so stressig geworden."
       ]
      },
      {
       "f": "Ich möchte mehr Zeit für mich haben, deshalb ___",
       "o": [
        "arbeite ich jetzt Teilzeit.",
        "ich arbeite jetzt Teilzeit.",
        "ich jetzt Teilzeit arbeite.",
        "jetzt Teilzeit ich arbeite."
       ]
      },
      {
       "f": "Wozu benutzt man den Konjunktiv I in der Zeitung?",
       "o": [
        "um zu zeigen, dass man die Worte einer anderen Person wiedergibt",
        "um Wünsche und Träume für die Zukunft auszudrücken",
        "um besonders höflich nach etwas zu fragen",
        "um zu zeigen, dass die Information sicher stimmt"
       ]
      },
      {
       "f": "Welcher Satz drückt aus, dass etwas **noch immer** schwierig ist?",
       "o": [
        "Es ist für mich bis heute schwierig, dass …",
        "Mein erster Eindruck war, dass …",
        "An … habe ich mich sehr schnell gewöhnt.",
        "Ich finde vieles gar nicht so anders."
       ]
      },
      {
       "f": "Bei solchen Leseaufgaben ist wichtig, …",
       "o": [
        "was im Text steht.",
        "was Sie selbst glauben.",
        "was Sie schon wissen.",
        "was am logischsten klingt."
       ]
      },
      {
       "f": "Es macht mich ___, wenn ein Programm abstürzt.",
       "o": [
        "wahnsinnig",
        "verzweifelt",
        "eingefroren",
        "vorhanden"
       ]
      }
     ]
    },
    {
     "id": "sp4b",
     "typ": "partner",
     "titel": "Breakout: Rollenspiele aus dem Buch",
     "minuten": 10,
     "anleitung": "Zu zweit im Breakout-Raum: A beginnt, B reagiert. Nach jeder Karte Rollen tauschen. Nutzt die Redemittel.",
     "karten": [K("Ein Produkt erklären und verkaufen", "Du verkaufst ein neues Tablet für Lagerarbeit. Erkläre, wie es funktioniert.", ["Das Gerät ist besonders …", "Man kann damit …", "Ein großer Vorteil ist, dass …"], "Du bist Kunde/Kundin und hast Bedenken (Datenschutz, Preis).", ["Was passiert mit den Daten?", "Ist das nicht zu teuer?", "Gibt es eine Garantie?"]),
K("Einen Konflikt ansprechen", "Ein Kollege macht oft zu spät Übergabe. Sprich den Konflikt fair an.", ["Mir ist aufgefallen, dass …", "Für mich ist das schwierig, weil …", "Wenn du früher … hättest, hätte ich …"], "Du bist der Kollege. Erkläre deine Sicht und schlag eine Lösung vor.", ["Das tut mir leid, ich wusste nicht, dass …", "Bei mir ist es so, dass …", "Wie wäre es, wenn wir …?"]),
K("Weiterbildung: Was hat sie gesagt?", "Deine Kollegin war bei einer Infoveranstaltung zur Weiterbildungsförderung. Frag sie, was gesagt wurde.", ["Was hat die Beraterin gesagt?", "Hat sie gesagt, ob …?", "Und wie ist das mit den Kosten?"], "Du warst bei der Veranstaltung. Berichte in indirekter Rede.", ["Sie hat gesagt, die Förderung sei …", "Man müsse den Antrag …", "Es sehe so aus, als ob …"])]
    },
    {
     "id": "sp4c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 6,
     "items": [
      {
       "f": "Wenn mein Designer die Entwürfe früher geschickt hätte, ___",
       "o": [
        "wäre es nicht so stressig geworden.",
        "ist es nicht so stressig geworden.",
        "würde es nicht so stressig geworden.",
        "hätte es nicht so stressig geworden."
       ]
      },
      {
       "f": "Ich möchte mehr Zeit für mich haben, deshalb ___",
       "o": [
        "arbeite ich jetzt Teilzeit.",
        "ich arbeite jetzt Teilzeit.",
        "ich jetzt Teilzeit arbeite.",
        "jetzt Teilzeit ich arbeite."
       ]
      },
      {
       "f": "Wozu benutzt man den Konjunktiv I in der Zeitung?",
       "o": [
        "um zu zeigen, dass man die Worte einer anderen Person wiedergibt",
        "um Wünsche und Träume für die Zukunft auszudrücken",
        "um besonders höflich nach etwas zu fragen",
        "um zu zeigen, dass die Information sicher stimmt"
       ]
      },
      {
       "f": "Welcher Satz drückt aus, dass etwas **noch immer** schwierig ist?",
       "o": [
        "Es ist für mich bis heute schwierig, dass …",
        "Mein erster Eindruck war, dass …",
        "An … habe ich mich sehr schnell gewöhnt.",
        "Ich finde vieles gar nicht so anders."
       ]
      },
      {
       "f": "Bei solchen Leseaufgaben ist wichtig, …",
       "o": [
        "was im Text steht.",
        "was Sie selbst glauben.",
        "was Sie schon wissen.",
        "was am logischsten klingt."
       ]
      },
      {
       "f": "Es macht mich ___, wenn ein Programm abstürzt.",
       "o": [
        "wahnsinnig",
        "verzweifelt",
        "eingefroren",
        "vorhanden"
       ]
      },
      {
       "f": "Ein Mitarbeiter bekommt am ersten Tag eine ___ mit allen wichtigen Informationen.",
       "o": [
        "Willkommensmappe",
        "Kündigung",
        "Gehaltsabrechnung",
        "Krankmeldung"
       ]
      },
      {
       "f": "Wir empfehlen Ihnen, das Kennwort ___ zu ändern. (= bald)",
       "o": [
        "zeitnah",
        "zeitweise",
        "rechtzeitig",
        "zeitlos"
       ]
      },
      {
       "f": "Wer einen Streit schnell vergisst und sich nicht rächt, ist …",
       "o": [
        "nicht nachtragend.",
        "nicht aufmerksam.",
        "nicht respektvoll.",
        "nicht direkt."
       ]
      },
      {
       "f": "Bei schweren Verstößen muss eine Firma im Extremfall bis zu 4 % ihres ___ bezahlen.",
       "o": [
        "Jahresumsatzes",
        "Gewinns pro Monat",
        "Personalbudgets",
        "Werbebudgets"
       ]
      },
      {
       "f": "„Wenn der Service besser gewesen wäre, wäre ich bei der anderen Firma geblieben.“ – Was ist passiert?",
       "o": [
        "Der Service war schlecht, deshalb hat die Kundin die Firma gewechselt.",
        "Der Service war gut, deshalb ist die Kundin bei der Firma geblieben.",
        "Die Kundin wechselt vielleicht später, wenn der Service schlecht wird.",
        "Die andere Firma hat der Kundin wegen Problemen gekündigt."
       ]
      },
      {
       "f": "Vor der Prüfung fühlte ich mich, als ___ ich vor Gericht.",
       "o": [
        "wäre",
        "bin",
        "ob",
        "war"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "finale",
   "sitzung": 4,
   "icon": "🏆",
   "titel": "Finale: Linie-1-Jeopardy",
   "minuten": 30,
   "tafel": [
    {
     "titel": "🏆 Linie-1-Jeopardy",
     "html": "<p>Zum Abschluss spielen wir eine Quiz-Show mit <b>allen Lektionen</b> des Buchs: Glücksrad, Joker, alle antworten mit und können Punkte klauen.</p><p><a class=\"btn\" href=\"linie1-jeopardy.html?show=1\" target=\"_blank\">▶ Show starten</a> &nbsp; Den TN-Link aus der Show in den Chat kopieren.</p>"
    }
   ],
   "aufgaben": [
    {
     "id": "fin1",
     "typ": "sprechen",
     "titel": "Blitzlicht zum Schluss",
     "minuten": 5,
     "anleitung": "Reihum – Mikro an: Jede/r sagt einen Satz.",
     "saetze": [
      "Am meisten habe ich gelernt über …",
      "Schwierig finde ich immer noch …",
      "Das will ich weiter üben: …",
      "Mein Lieblingsthema im Buch war …, weil …"
     ]
    }
   ]
  }
 ]
};
})();
