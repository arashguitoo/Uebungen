/* LIVE-UNTERRICHT · Linie 1 Beruf B1/B2 – große Wiederholung (8 Stunden) – automatisch aus den Einzellektionen (trainings/*.json) erzeugt, Spiele + Sprechkarten ergänzt */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
const K = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
window.UNTERRICHT_PLAENE["linie1wdh"] = {
 "id": "linie1wdh",
 "titel": "Linie 1 Beruf B1/B2 – große Wiederholung (8 Stunden)",
 "minuten": 498,
 "online": true,
 "sitzungen": 4,
 "bloecke": [
  {
   "id": "umzugi1",
   "sitzung": 1,
   "icon": "📦",
   "titel": "L1 · Umzug ins neue Büro",
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "umzugi1",
     "typ": "wahl",
     "titel": "Wortschatz: Handwerksberufe",
     "minuten": 3,
     "anleitung": "Wer macht was?",
     "items": [
      {
       "f": "der Fliesenleger → ?",
       "o": [
        "bringt Fliesen im Bad an",
        "installiert und wartet Heizungen",
        "legt Leitungen und Steckdosen",
        "verlegt Parkett und Teppich"
       ]
      },
      {
       "f": "die Elektrikerin → ?",
       "o": [
        "legt Leitungen und Steckdosen",
        "streicht Wände und Decken",
        "verlegt Parkett und Teppich",
        "repariert Wasserhähne und Abflüsse"
       ]
      },
      {
       "f": "der Installateur → ?",
       "o": [
        "repariert Wasserhähne und Abflüsse",
        "verlegt Parkett und Teppich",
        "streicht Wände und Decken",
        "bringt Fliesen im Bad an"
       ]
      },
      {
       "f": "die Malerin → ?",
       "o": [
        "streicht Wände und Decken",
        "legt Leitungen und Steckdosen",
        "repariert Wasserhähne und Abflüsse",
        "bringt Fliesen im Bad an"
       ]
      },
      {
       "f": "der Bodenleger → ?",
       "o": [
        "verlegt Parkett und Teppich",
        "legt Leitungen und Steckdosen",
        "repariert Wasserhähne und Abflüsse",
        "installiert und wartet Heizungen"
       ]
      },
      {
       "f": "die Heizungsbauerin → ?",
       "o": [
        "installiert und wartet Heizungen",
        "streicht Wände und Decken",
        "verlegt Parkett und Teppich",
        "repariert Wasserhähne und Abflüsse"
       ]
      }
     ]
    },
    {
     "id": "umzugi2",
     "typ": "sortieren",
     "titel": "Wo findet man das am ehesten?",
     "minuten": 4,
     "anleitung": "Wo findet man das am ehesten?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Kaffeeküche"
      },
      {
       "k": "1",
       "t": "Werkstatt"
      },
      {
       "k": "2",
       "t": "Büro"
      }
     ],
     "items": [
      {
       "t": "die Kaffeemaschine",
       "k": "0"
      },
      {
       "t": "der Hocker",
       "k": "0"
      },
      {
       "t": "die Spülmaschine",
       "k": "0"
      },
      {
       "t": "die Werkbank",
       "k": "1"
      },
      {
       "t": "die Arbeitsschürze",
       "k": "1"
      },
      {
       "t": "die Leiter",
       "k": "1"
      },
      {
       "t": "das Büroregal",
       "k": "2"
      },
      {
       "t": "der Bildschirm",
       "k": "2"
      },
      {
       "t": "der Arbeitstisch",
       "k": "2"
      }
     ]
    },
    {
     "id": "umzugi3",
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
     "id": "umzugi4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "rundum1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Begriffe?",
     "items": [
      {
       "f": "freiberuflich arbeiten → ?",
       "o": [
        "selbstständig arbeiten, ohne festen Arbeitgeber",
        "eine Aufgabe fertig machen",
        "Arbeit zu wechselnden Zeiten, z. B. früh, spät, nachts",
        "das Ende des Arbeitstages"
       ]
      },
      {
       "f": "sich die Arbeitszeit einteilen → ?",
       "o": [
        "selbst bestimmen, wann man arbeitet",
        "flexibler Arbeitsbeginn und flexibles Arbeitsende",
        "das Ende des Arbeitstages",
        "selbstständig arbeiten, ohne festen Arbeitgeber"
       ]
      },
      {
       "f": "die Gleitzeit → ?",
       "o": [
        "flexibler Arbeitsbeginn und flexibles Arbeitsende",
        "selbst bestimmen, wann man arbeitet",
        "selbstständig arbeiten, ohne festen Arbeitgeber",
        "eine Aufgabe fertig machen"
       ]
      },
      {
       "f": "der Schichtdienst → ?",
       "o": [
        "Arbeit zu wechselnden Zeiten, z. B. früh, spät, nachts",
        "flexibler Arbeitsbeginn und flexibles Arbeitsende",
        "das Ende des Arbeitstages",
        "eine Aufgabe fertig machen"
       ]
      },
      {
       "f": "etwas erledigen → ?",
       "o": [
        "eine Aufgabe fertig machen",
        "selbst bestimmen, wann man arbeitet",
        "Arbeit zu wechselnden Zeiten, z. B. früh, spät, nachts",
        "flexibler Arbeitsbeginn und flexibles Arbeitsende"
       ]
      },
      {
       "f": "der Feierabend → ?",
       "o": [
        "das Ende des Arbeitstages",
        "selbstständig arbeiten, ohne festen Arbeitgeber",
        "flexibler Arbeitsbeginn und flexibles Arbeitsende",
        "Arbeit zu wechselnden Zeiten, z. B. früh, spät, nachts"
       ]
      }
     ]
    },
    {
     "id": "rundum2",
     "typ": "sortieren",
     "titel": "Kommentare zum Blog: Wer sagt was?",
     "minuten": 4,
     "anleitung": "Kommentare zum Blog: Wer sagt was?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Mara"
      },
      {
       "k": "1",
       "t": "Deniz"
      },
      {
       "k": "2",
       "t": "Frau Brandt"
      }
     ],
     "items": [
      {
       "t": "… beginnt sehr früh mit der Arbeit.",
       "k": "0"
      },
      {
       "t": "… vermisst etwas im Angebot.",
       "k": "0"
      },
      {
       "t": "… arbeitet zu wechselnden Zeiten.",
       "k": "1"
      },
      {
       "t": "… kauft nach der Arbeit für den nächsten Tag ein.",
       "k": "1"
      },
      {
       "t": "… ärgert sich über den Lärm.",
       "k": "2"
      },
      {
       "t": "… denkt auch an die Beschäftigten.",
       "k": "2"
      }
     ]
    },
    {
     "id": "rundum3",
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
     "id": "rundum4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "meiner1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Wörter?",
     "items": [
      {
       "f": "das Attest → ?",
       "o": [
        "eine ärztliche Bescheinigung",
        "eine Befreiung von der Arbeit",
        "sich auf jemanden verlassen",
        "eine Reise, die man für die Arbeit macht"
       ]
      },
      {
       "f": "die Freistellung → ?",
       "o": [
        "eine Befreiung von der Arbeit",
        "sich auf jemanden verlassen",
        "eine ärztliche Bescheinigung",
        "eine Reise, die man für die Arbeit macht"
       ]
      },
      {
       "f": "die Dienstreise → ?",
       "o": [
        "eine Reise, die man für die Arbeit macht",
        "sich auf jemanden verlassen",
        "eine ärztliche Bescheinigung",
        "da sein und Arbeit übernehmen können"
       ]
      },
      {
       "f": "verfügbar sein → ?",
       "o": [
        "da sein und Arbeit übernehmen können",
        "sich auf jemanden verlassen",
        "eine Befreiung von der Arbeit",
        "eine Reise, die man für die Arbeit macht"
       ]
      },
      {
       "f": "mit jemandem rechnen → ?",
       "o": [
        "sich auf jemanden verlassen",
        "eine ärztliche Bescheinigung",
        "eine Reise, die man für die Arbeit macht",
        "eine Befreiung von der Arbeit"
       ]
      }
     ]
    },
    {
     "id": "meiner2",
     "typ": "sortieren",
     "titel": "Frau Novak arbeitet am Check-in-Schalter. Die Kita ruft an: ",
     "minuten": 4,
     "anleitung": "Frau Novak arbeitet am Check-in-Schalter. Die Kita ruft an: Ihre Tochter ist krank. Wer sagt was – Frau Novak, ihre Kollegin oder der Vorgesetzte?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Frau Novak"
      },
      {
       "k": "1",
       "t": "Kollegin"
      },
      {
       "k": "2",
       "t": "Vorgesetzter"
      }
     ],
     "items": [
      {
       "t": "Was ist denn passiert?",
       "k": "1"
      },
      {
       "t": "Ich bin schon unterwegs.",
       "k": "0"
      },
      {
       "t": "Kannst du nicht noch etwas bleiben?",
       "k": "1"
      },
      {
       "t": "Aber sag dem Chef Bescheid.",
       "k": "1"
      },
      {
       "t": "Mein Kind geht vor.",
       "k": "0"
      },
      {
       "t": "Ich kann doch nicht jederzeit verfügbar sein.",
       "k": "0"
      },
      {
       "t": "Ich brauche Sie hier ganz dringend.",
       "k": "2"
      },
      {
       "t": "Ich muss mich auf Sie verlassen können.",
       "k": "2"
      },
      {
       "t": "So geht das nicht!",
       "k": "2"
      }
     ]
    },
    {
     "id": "meiner3",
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
     "id": "meiner4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "neuimt1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Welches Wort hat eine ähnliche Bedeutung?",
     "items": [
      {
       "f": "nervös → ?",
       "o": [
        "aufgeregt",
        "Gerüchte",
        "Kundenkontakt haben",
        "vorsichtig"
       ]
      },
      {
       "f": "die Tipps → ?",
       "o": [
        "die Ratschläge",
        "überfordert",
        "aufgeregt",
        "die Abmachungen"
       ]
      },
      {
       "f": "mit Kunden zu tun haben → ?",
       "o": [
        "Kundenkontakt haben",
        "vorsichtig",
        "Gerüchte",
        "die Ratschläge"
       ]
      },
      {
       "f": "peinlich → ?",
       "o": [
        "unangenehm",
        "die Ratschläge",
        "Kundenkontakt haben",
        "aufgeregt"
       ]
      },
      {
       "f": "Klatsch und Tratsch → ?",
       "o": [
        "Gerüchte",
        "überfordert",
        "die Ratschläge",
        "vorsichtig"
       ]
      },
      {
       "f": "die Absprachen → ?",
       "o": [
        "die Abmachungen",
        "aufgeregt",
        "die Ratschläge",
        "vorsichtig"
       ]
      }
     ]
    },
    {
     "id": "neuimt2",
     "typ": "sortieren",
     "titel": "Zu welchem Punkt der Vorstellungsmail gehört der Satz?",
     "minuten": 4,
     "anleitung": "Zu welchem Punkt der Vorstellungsmail gehört der Satz?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Informationen zur Person"
      },
      {
       "k": "1",
       "t": "Ausbildung"
      },
      {
       "k": "2",
       "t": "Aufgaben in der Firma"
      }
     ],
     "items": [
      {
       "t": "Ich stamme aus Syrien und lebe seit fünf Jahren in Kiel.",
       "k": "0"
      },
      {
       "t": "Mein Name ist Rami Haddad.",
       "k": "0"
      },
      {
       "t": "Ich habe eine Ausbildung zum Kaufmann für Büromanagement gemacht.",
       "k": "1"
      },
      {
       "t": "Danach habe ich zwei Jahre in einer Spedition gearbeitet.",
       "k": "1"
      },
      {
       "t": "Ich bin für die Rechnungen und Mahnungen zuständig.",
       "k": "2"
      },
      {
       "t": "Ab sofort betreue ich Ihre Bestellungen.",
       "k": "2"
      }
     ]
    },
    {
     "id": "neuimt3",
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
     "id": "neuimt4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "arbeit1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeutet das?",
     "items": [
      {
       "f": "die Halbpension → ?",
       "o": [
        "Frühstück und Abendessen im Hotel",
        "ein Teil des Preises, den man vorher bezahlt",
        "alle Mahlzeiten im Hotel",
        "Fahrt vom Flughafen zum Hotel"
       ]
      },
      {
       "f": "die Vollpension → ?",
       "o": [
        "alle Mahlzeiten im Hotel",
        "Frühstück und Abendessen im Hotel",
        "Fahrt vom Flughafen zum Hotel",
        "günstigerer Preis, wenn man früh bucht"
       ]
      },
      {
       "f": "der Frühbucherrabatt → ?",
       "o": [
        "günstigerer Preis, wenn man früh bucht",
        "Fahrt vom Flughafen zum Hotel",
        "alle Mahlzeiten im Hotel",
        "ein Teil des Preises, den man vorher bezahlt"
       ]
      },
      {
       "f": "der Transfer → ?",
       "o": [
        "Fahrt vom Flughafen zum Hotel",
        "Frühstück und Abendessen im Hotel",
        "alle Mahlzeiten im Hotel",
        "günstigerer Preis, wenn man früh bucht"
       ]
      },
      {
       "f": "die Anzahlung → ?",
       "o": [
        "ein Teil des Preises, den man vorher bezahlt",
        "Frühstück und Abendessen im Hotel",
        "günstigerer Preis, wenn man früh bucht",
        "Fahrt vom Flughafen zum Hotel"
       ]
      }
     ]
    },
    {
     "id": "arbeit2",
     "typ": "sortieren",
     "titel": "Zu welcher Reiseform passt das am besten?",
     "minuten": 4,
     "anleitung": "Zu welcher Reiseform passt das am besten?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Pauschalreise"
      },
      {
       "k": "1",
       "t": "Individualreise"
      },
      {
       "k": "2",
       "t": "Campingurlaub"
      },
      {
       "k": "3",
       "t": "Städtereise"
      }
     ],
     "items": [
      {
       "t": "alles inklusive, Hotelanlage mit Pool",
       "k": "0"
      },
      {
       "t": "Flug, Transfer und Halbpension zu einem Preis",
       "k": "0"
      },
      {
       "t": "Route selbst planen, mit Rucksack unterwegs",
       "k": "1"
      },
      {
       "t": "spontan entscheiden, wo man übernachtet",
       "k": "1"
      },
      {
       "t": "im Zelt schlafen",
       "k": "2"
      },
      {
       "t": "auf dem Platz selbst kochen",
       "k": "2"
      },
      {
       "t": "Museen und Sehenswürdigkeiten besichtigen",
       "k": "3"
      },
      {
       "t": "mit dem Bus durch die Altstadt",
       "k": "3"
      }
     ]
    },
    {
     "id": "arbeit3",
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
     "id": "arbeit4",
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
   "minuten": 28,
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
     "minuten": 8,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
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
       "f": "Welcher Satz ist richtig verneint?",
       "o": [
        "Der Kiosk öffnet am Sonntag nicht.",
        "Der Kiosk nicht öffnet am Sonntag.",
        "Der Kiosk öffnet nicht am Sonntag nicht.",
        "Nicht der Kiosk öffnet am Sonntag nicht."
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
      },
      {
       "f": "Welcher Satz passt in ein Protokoll?",
       "o": [
        "Herr Witt stellt die Einkaufsliste zusammen.",
        "Martin hat versprochen, dass er vielleicht die Liste macht.",
        "Ich fand die Sitzung sehr lustig.",
        "Wir haben ganz lange über das Buffet geredet."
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
       "f": "„An manchen Feiertagen wird der Kiosk geöffnet.“ – verneint:",
       "o": [
        "An manchen Feiertagen wird der Kiosk nicht geöffnet.",
        "An manchen Feiertagen nicht wird der Kiosk geöffnet.",
        "An manchen Feiertagen wird nicht der Kiosk geöffnet nicht.",
        "An manchen Feiertagen wird der Kiosk geöffnet nicht."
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
       "f": "Die Organisation der Arbeitnehmer heißt …",
       "o": [
        "Gewerkschaft.",
        "Geschäftsleitung.",
        "Krankenkasse.",
        "Personalabteilung."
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
       "f": "Ich bin zu spät losgefahren und habe den Flug verpasst. – An deiner Stelle ___ ich früher losgefahren.",
       "o": [
        "wäre",
        "hätte",
        "würde",
        "bin"
       ]
      },
      {
       "f": "„Man muss die Türklinke reparieren.“ =",
       "o": [
        "Die Türklinke muss repariert werden.",
        "Die Türklinke muss reparieren werden.",
        "Die Türklinke wird repariert müssen.",
        "Die Türklinke muss repariert worden."
       ]
      },
      {
       "f": "Ein Geschäft, das kein Geld mehr hat und schließen muss, ist …",
       "o": [
        "pleitegegangen.",
        "gegründet.",
        "eröffnet.",
        "verpachtet."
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
     "minuten": 8,
     "items": [
      {
       "f": "Welcher Satz folgt der Regel?",
       "o": [
        "Wir ziehen nächste Woche wegen der Miete in ein neues Büro.",
        "Wir ziehen in ein neues Büro wegen der Miete nächste Woche.",
        "Wir ziehen wegen der Miete in ein neues Büro nächste Woche.",
        "Wir ziehen in ein neues Büro nächste Woche wegen der Miete."
       ]
      },
      {
       "f": "Ihr Chef bittet Sie, sofort die Kasse abzurechnen. Sie bedienen aber gerade einen Kunden. Was sagen Sie?",
       "o": [
        "Das kann ich leider erst in fünf Minuten erledigen.",
        "Nein.",
        "Das ist mir egal.",
        "Ist alles klar?"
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
       "f": "Vielleicht wurde sie ___ mit Arbeit überhäuft.",
       "o": [
        "von ihren Vorgesetzten",
        "durch ihre Vorgesetzten von",
        "ihren Vorgesetzten",
        "von ihre Vorgesetzten"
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
       "f": "Du hättest die Reise früher ___.",
       "o": [
        "stornieren müssen",
        "storniert müssen",
        "stornieren gemusst",
        "müssen stornieren"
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
       "f": "Eine Lösung, die alle Beteiligten akzeptieren, heißt …",
       "o": [
        "Kompromiss.",
        "Abmahnung.",
        "Widerspruch.",
        "Stichelei."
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
       "f": "„Hast du etwas zu essen gekauft?“ – „Nein, ich habe ___ gekauft.“",
       "o": [
        "nichts",
        "nie",
        "niemand",
        "nirgends"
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
       "f": "Sie haben einen Fehler bei einer Bestellung gemacht. Was raten die Tipps?",
       "o": [
        "Es sofort der Vorgesetzten sagen.",
        "Den Fehler verstecken.",
        "Einen Kollegen beschuldigen.",
        "Hoffen, dass es niemand merkt."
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "arbeit1",
     "typ": "wahl",
     "titel": "Wortschatz: Berufssprache",
     "minuten": 3,
     "anleitung": "Was bedeuten die Begriffe?",
     "items": [
      {
       "f": "der Bruttolohn → ?",
       "o": [
        "der Lohn ohne Abzüge",
        "regelt Löhne und Arbeitsbedingungen einer Branche",
        "z. B. Urlaubs- oder Weihnachtsgeld",
        "Renten-, Kranken-, Pflege- und Arbeitslosenversicherung"
       ]
      },
      {
       "f": "der Nettolohn → ?",
       "o": [
        "der Lohn nach Steuern und Versicherungen",
        "Renten-, Kranken-, Pflege- und Arbeitslosenversicherung",
        "der Lohn ohne Abzüge",
        "z. B. Urlaubs- oder Weihnachtsgeld"
       ]
      },
      {
       "f": "der Tarifvertrag → ?",
       "o": [
        "regelt Löhne und Arbeitsbedingungen einer Branche",
        "der Lohn nach Steuern und Versicherungen",
        "ein Bereich der Wirtschaft",
        "Renten-, Kranken-, Pflege- und Arbeitslosenversicherung"
       ]
      },
      {
       "f": "die Sonderzahlung → ?",
       "o": [
        "z. B. Urlaubs- oder Weihnachtsgeld",
        "regelt Löhne und Arbeitsbedingungen einer Branche",
        "der Lohn nach Steuern und Versicherungen",
        "der Lohn ohne Abzüge"
       ]
      },
      {
       "f": "die Sozialversicherung → ?",
       "o": [
        "Renten-, Kranken-, Pflege- und Arbeitslosenversicherung",
        "z. B. Urlaubs- oder Weihnachtsgeld",
        "der Lohn ohne Abzüge",
        "der Lohn nach Steuern und Versicherungen"
       ]
      },
      {
       "f": "die Branche → ?",
       "o": [
        "ein Bereich der Wirtschaft",
        "Renten-, Kranken-, Pflege- und Arbeitslosenversicherung",
        "regelt Löhne und Arbeitsbedingungen einer Branche",
        "der Lohn nach Steuern und Versicherungen"
       ]
      }
     ]
    },
    {
     "id": "arbeit2",
     "typ": "sortieren",
     "titel": "Zu welcher Arbeitsform passt die Anzeige?",
     "minuten": 4,
     "anleitung": "Zu welcher Arbeitsform passt die Anzeige?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Zeitarbeit"
      },
      {
       "k": "1",
       "t": "Saisonarbeit"
      },
      {
       "k": "2",
       "t": "Minijob"
      },
      {
       "k": "3",
       "t": "Vollzeit (fest)"
      }
     ],
     "items": [
      {
       "t": "„Personalvermittlung Nord sucht für einen Kunden: Lagerlogistiker in Vollzeit.“",
       "k": "0"
      },
      {
       "t": "„Strandcafé sucht vom 1.5. bis 30.9. Bedienungen und Küchenhilfen.“",
       "k": "1"
      },
      {
       "t": "„Kiosk am Bahnhof sucht Aushilfen auf Minijob-Basis, Arbeitszeiten frei vereinbar.“",
       "k": "2"
      },
      {
       "t": "„Wir bieten eine unbefristete Stelle mit 39 Wochenstunden.“",
       "k": "3"
      }
     ]
    },
    {
     "id": "arbeit3",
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
     "id": "arbeit4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "handwe1",
     "typ": "wahl",
     "titel": "Wortschatz: Werkzeuge",
     "minuten": 3,
     "anleitung": "Was braucht man dafür?",
     "items": [
      {
       "f": "Wände streichen → ?",
       "o": [
        "Eimer, Pinsel, Farbe",
        "Bohrmaschine",
        "Schraubenschlüssel",
        "Schraubenzieher"
       ]
      },
      {
       "f": "eine Schraube festdrehen → ?",
       "o": [
        "Schraubenzieher",
        "Schraubenschlüssel",
        "Bohrmaschine",
        "Säge"
       ]
      },
      {
       "f": "ein Loch in die Wand machen → ?",
       "o": [
        "Bohrmaschine",
        "Schraubenschlüssel",
        "Eimer, Pinsel, Farbe",
        "Hammer"
       ]
      },
      {
       "f": "einen Nagel einschlagen → ?",
       "o": [
        "Hammer",
        "Schraubenschlüssel",
        "Säge",
        "Eimer, Pinsel, Farbe"
       ]
      },
      {
       "f": "Holz zersägen → ?",
       "o": [
        "Säge",
        "Schraubenzieher",
        "Eimer, Pinsel, Farbe",
        "Hammer"
       ]
      },
      {
       "f": "eine Mutter lösen → ?",
       "o": [
        "Schraubenschlüssel",
        "Hammer",
        "Schraubenzieher",
        "Eimer, Pinsel, Farbe"
       ]
      }
     ]
    },
    {
     "id": "handwe2",
     "typ": "sortieren",
     "titel": "In welcher Zeit steht das Passiv?",
     "minuten": 4,
     "anleitung": "In welcher Zeit steht das Passiv?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Präsens"
      },
      {
       "k": "1",
       "t": "Präteritum"
      },
      {
       "k": "2",
       "t": "Perfekt"
      }
     ],
     "items": [
      {
       "t": "Kreative Berufe werden häufig von Frauen gewählt.",
       "k": "0"
      },
      {
       "t": "Klempner wurden vor allem von Männern gewählt.",
       "k": "1"
      },
      {
       "t": "Wenige Ausbildungsplätze sind von Frauen gewählt worden.",
       "k": "2"
      },
      {
       "t": "In der Ladies Night wird gebohrt und gesägt.",
       "k": "0"
      },
      {
       "t": "Viele Fragen sind beantwortet worden.",
       "k": "2"
      },
      {
       "t": "Gestern wurden Dichtungen ausgewechselt.",
       "k": "1"
      }
     ]
    },
    {
     "id": "handwe3",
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
     "id": "handwe4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "neuind1",
     "typ": "wahl",
     "titel": "Wortschatz: Bedeutung",
     "minuten": 3,
     "anleitung": "Welche Nomen-Verb-Verbindung hat dieselbe Bedeutung?",
     "items": [
      {
       "f": "beunruhigt sein → ?",
       "o": [
        "sich Gedanken machen",
        "nicht in Frage kommen",
        "die Kosten tragen",
        "Einfluss nehmen"
       ]
      },
      {
       "f": "etwas bezahlen → ?",
       "o": [
        "die Kosten tragen",
        "Hilfe leisten",
        "sich Gedanken machen",
        "Einfluss nehmen"
       ]
      },
      {
       "f": "mit jemandem sprechen → ?",
       "o": [
        "ein Gespräch führen",
        "Hilfe leisten",
        "sich Gedanken machen",
        "nicht in Frage kommen"
       ]
      },
      {
       "f": "jemandem helfen → ?",
       "o": [
        "Hilfe leisten",
        "etwas in Kauf nehmen",
        "nicht in Frage kommen",
        "die Kosten tragen"
       ]
      },
      {
       "f": "etwas beeinflussen → ?",
       "o": [
        "Einfluss nehmen",
        "sich Gedanken machen",
        "Hilfe leisten",
        "die Kosten tragen"
       ]
      },
      {
       "f": "etwas akzeptieren → ?",
       "o": [
        "etwas in Kauf nehmen",
        "Hilfe leisten",
        "nicht in Frage kommen",
        "Einfluss nehmen"
       ]
      }
     ]
    },
    {
     "id": "neuind2",
     "typ": "sortieren",
     "titel": "Was spricht für die Region? Ordnen Sie zu.",
     "minuten": 4,
     "anleitung": "Was spricht für die Region? Ordnen Sie zu.",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Arbeit"
      },
      {
       "k": "1",
       "t": "Ausbildung/Studium"
      },
      {
       "k": "2",
       "t": "Freizeit/Kultur"
      },
      {
       "k": "3",
       "t": "Verkehr"
      }
     ],
     "items": [
      {
       "t": "große Chemie- und Industrieunternehmen",
       "k": "0"
      },
      {
       "t": "viele mittelständische Firmen",
       "k": "0"
      },
      {
       "t": "eine duale Hochschule",
       "k": "1"
      },
      {
       "t": "eine Akademie für Popmusik",
       "k": "1"
      },
      {
       "t": "Altstadt mit Schloss am Fluss",
       "k": "2"
      },
      {
       "t": "ein großes Fußballstadion",
       "k": "2"
      },
      {
       "t": "Parks und Seen",
       "k": "2"
      },
      {
       "t": "ein dichtes S-Bahn-Netz",
       "k": "3"
      }
     ]
    },
    {
     "id": "neuind3",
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
     "id": "neuind4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "gesund1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Wörter?",
     "items": [
      {
       "f": "ambulant → ?",
       "o": [
        "der Patient bleibt zu Hause bzw. geht nach der Behandlung heim",
        "Einrichtung für schwer kranke Menschen am Lebensende",
        "Informationen an die nächste Schicht geben",
        "plötzlich und stark"
       ]
      },
      {
       "f": "stationär → ?",
       "o": [
        "der Patient bleibt im Krankenhaus",
        "Informationen an die nächste Schicht geben",
        "Einrichtung für schwer kranke Menschen am Lebensende",
        "plötzlich und stark"
       ]
      },
      {
       "f": "akut → ?",
       "o": [
        "plötzlich und stark",
        "der Patient bleibt zu Hause bzw. geht nach der Behandlung heim",
        "Informationen an die nächste Schicht geben",
        "einen Patienten bequem hinlegen"
       ]
      },
      {
       "f": "die Übergabe → ?",
       "o": [
        "Informationen an die nächste Schicht geben",
        "einen Patienten bequem hinlegen",
        "plötzlich und stark",
        "der Patient bleibt im Krankenhaus"
       ]
      },
      {
       "f": "das Hospiz → ?",
       "o": [
        "Einrichtung für schwer kranke Menschen am Lebensende",
        "Informationen an die nächste Schicht geben",
        "plötzlich und stark",
        "einen Patienten bequem hinlegen"
       ]
      },
      {
       "f": "lagern → ?",
       "o": [
        "einen Patienten bequem hinlegen",
        "Einrichtung für schwer kranke Menschen am Lebensende",
        "Informationen an die nächste Schicht geben",
        "plötzlich und stark"
       ]
      }
     ]
    },
    {
     "id": "gesund2",
     "typ": "sortieren",
     "titel": "Lesen Sie die Angebote. Welches Angebot passt zu welcher Per",
     "minuten": 4,
     "anleitung": "Lesen Sie die Angebote. Welches Angebot passt zu welcher Person?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "A"
      },
      {
       "k": "1",
       "t": "B"
      },
      {
       "k": "2",
       "t": "C"
      },
      {
       "k": "3",
       "t": "D"
      }
     ],
     "items": [
      {
       "t": "Paula arbeitet viel, liegt nachts wach und denkt an die Arbeit.",
       "k": "0"
      },
      {
       "t": "Wanda ist Pflegerin und hat vom vielen Heben Schmerzen.",
       "k": "1"
      },
      {
       "t": "Herr Kant ist 50 und war seit Jahren nicht beim Arzt zur Vorsorge.",
       "k": "2"
      },
      {
       "t": "Oliver fährt nächsten Monat in ein Land, in dem Masern verbreitet sind.",
       "k": "3"
      }
     ]
    },
    {
     "id": "gesund3",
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
     "id": "gesund4",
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
   "minuten": 28,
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
     "minuten": 8,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
      {
       "f": "Eine Aufgabe erledigen heißt in der Logistik oft …",
       "o": [
        "einen Auftrag abwickeln.",
        "einen Auftrag stapeln.",
        "einen Auftrag beladen.",
        "einen Auftrag verweigern."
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
       "f": "Wo findet man Nomen-Verb-Verbindungen besonders häufig?",
       "o": [
        "in schriftlichen Texten",
        "nur in Liedern",
        "nur in Kindersprache",
        "nie im Beruf"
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
       "f": "Ich hatte keine Lust, mein Zimmer ___.",
       "o": [
        "aufzuräumen",
        "zu aufräumen",
        "aufräumen zu",
        "aufgeräumt zu"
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
       "f": "Eine Firma hat viele Aufträge für die nächsten Monate. Die ___ ist gut.",
       "o": [
        "Auftragslage",
        "Liegezeit",
        "Auslastung des Hafens",
        "Schwarzarbeit"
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
       "f": "Schweißer schweißen Metallstücke ___.",
       "o": [
        "zusammen",
        "auseinander",
        "durch",
        "weg"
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
       "f": "„Hast du die Chefin informiert?“ – „Ja, die Chefin ___ informiert.“",
       "o": [
        "ist",
        "wird",
        "hat",
        "worden"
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
     "minuten": 8,
     "items": [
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
       "f": "Eine große Stadt mit vielen Orten in der Umgebung, die wirtschaftlich eng verbunden sind, nennt man …",
       "o": [
        "Metropolregion.",
        "Dorfgemeinschaft.",
        "Landkreis.",
        "Kleinstadt."
       ]
      },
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
       "f": "Ich plane, nächstes Jahr eine Weiterbildung ___.",
       "o": [
        "zu machen",
        "machen",
        "gemacht",
        "machen zu können zu"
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
       "f": "„Die Politik versucht, Einfluss auf den Arbeitsmarkt zu nehmen.“ =",
       "o": [
        "Die Politik versucht, den Arbeitsmarkt zu beeinflussen.",
        "Die Politik nimmt den Arbeitsmarkt.",
        "Die Politik bezahlt den Arbeitsmarkt.",
        "Die Politik ist beunruhigt."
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
       "f": "Weil es regnet, ___ wir die Arbeit am Dach nicht ___.",
       "o": [
        "führen … durch",
        "durchführen … –",
        "führen … durchgeführt",
        "durchführt … –"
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
       "f": "Im letzten Jahr ___ viele neue Lehrlinge ausgebildet.",
       "o": [
        "wurden",
        "sind",
        "haben",
        "werden worden"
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
       "f": "Sie möchten eine Einladung höflich ablehnen. Was sagen Sie?",
       "o": [
        "Vielen Dank für die Einladung, aber da habe ich leider schon einen Termin.",
        "Keine Lust.",
        "Das ist langweilig.",
        "Ich komme nie mit."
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "kueche1",
     "typ": "wahl",
     "titel": "Wortschatz: Adjektive",
     "minuten": 3,
     "anleitung": "Was bedeuten die Adjektive?",
     "items": [
      {
       "f": "würzig → ?",
       "o": [
        "mit vielen Gewürzen, kräftig im Geschmack",
        "außen fest und kross",
        "von hoher Qualität, elegant",
        "typisch für ein Land"
       ]
      },
      {
       "f": "knusprig → ?",
       "o": [
        "außen fest und kross",
        "weich und sämig wie Creme",
        "hat sich lange als gut gezeigt",
        "mit vielen Gewürzen, kräftig im Geschmack"
       ]
      },
      {
       "f": "cremig → ?",
       "o": [
        "weich und sämig wie Creme",
        "mit vielen Gewürzen, kräftig im Geschmack",
        "außen fest und kross",
        "hat sich lange als gut gezeigt"
       ]
      },
      {
       "f": "landestypisch → ?",
       "o": [
        "typisch für ein Land",
        "von hoher Qualität, elegant",
        "mit vielen Gewürzen, kräftig im Geschmack",
        "weich und sämig wie Creme"
       ]
      },
      {
       "f": "gehoben → ?",
       "o": [
        "von hoher Qualität, elegant",
        "weich und sämig wie Creme",
        "typisch für ein Land",
        "außen fest und kross"
       ]
      },
      {
       "f": "bewährt → ?",
       "o": [
        "hat sich lange als gut gezeigt",
        "außen fest und kross",
        "weich und sämig wie Creme",
        "typisch für ein Land"
       ]
      }
     ]
    },
    {
     "id": "kueche2",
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
     "id": "kueche3",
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
     "id": "kueche4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "bewerb1",
     "typ": "wahl",
     "titel": "Wortschatz: Komposita",
     "minuten": 3,
     "anleitung": "Was bedeuten die zusammengesetzten Wörter?",
     "items": [
      {
       "f": "das Familienunternehmen → ?",
       "o": [
        "eine Firma, die einer Familie gehört",
        "eine Eigenschaft, die gut, aber nicht nötig ist",
        "eine ausgebildete Person für Elektroarbeiten",
        "die Fähigkeit, in großer Höhe zu arbeiten"
       ]
      },
      {
       "f": "die Elektrofachkraft → ?",
       "o": [
        "eine ausgebildete Person für Elektroarbeiten",
        "die Zeit, in der man die neue Stelle kennenlernt",
        "die Fähigkeit, in großer Höhe zu arbeiten",
        "Einrichtung, die ein Gebäude vor Blitzen schützt"
       ]
      },
      {
       "f": "die Blitzschutzanlage → ?",
       "o": [
        "Einrichtung, die ein Gebäude vor Blitzen schützt",
        "eine ausgebildete Person für Elektroarbeiten",
        "die Fähigkeit, in großer Höhe zu arbeiten",
        "die Zeit, in der man die neue Stelle kennenlernt"
       ]
      },
      {
       "f": "die Höhentauglichkeit → ?",
       "o": [
        "die Fähigkeit, in großer Höhe zu arbeiten",
        "eine Eigenschaft, die gut, aber nicht nötig ist",
        "eine ausgebildete Person für Elektroarbeiten",
        "die Zeit, in der man die neue Stelle kennenlernt"
       ]
      },
      {
       "f": "die Einarbeitungsphase → ?",
       "o": [
        "die Zeit, in der man die neue Stelle kennenlernt",
        "Einrichtung, die ein Gebäude vor Blitzen schützt",
        "eine ausgebildete Person für Elektroarbeiten",
        "die Fähigkeit, in großer Höhe zu arbeiten"
       ]
      },
      {
       "f": "das Wunsch-Kriterium → ?",
       "o": [
        "eine Eigenschaft, die gut, aber nicht nötig ist",
        "eine Firma, die einer Familie gehört",
        "die Fähigkeit, in großer Höhe zu arbeiten",
        "die Zeit, in der man die neue Stelle kennenlernt"
       ]
      }
     ]
    },
    {
     "id": "bewerb2",
     "typ": "sortieren",
     "titel": "„Stadt – Land – Fluss“ mit Berufen: In welche Spalte gehört ",
     "minuten": 4,
     "anleitung": "„Stadt – Land – Fluss“ mit Berufen: In welche Spalte gehört das Wort?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Beruf/Tätigkeit"
      },
      {
       "k": "1",
       "t": "Arbeitsort"
      },
      {
       "k": "2",
       "t": "Werkzeug/Material"
      },
      {
       "k": "3",
       "t": "Vorteil/Nachteil"
      }
     ],
     "items": [
      {
       "t": "Handwerkerin",
       "k": "0"
      },
      {
       "t": "Masseur",
       "k": "0"
      },
      {
       "t": "Baustelle",
       "k": "1"
      },
      {
       "t": "Klinik",
       "k": "1"
      },
      {
       "t": "Hammer",
       "k": "2"
      },
      {
       "t": "Bohrmaschine",
       "k": "2"
      },
      {
       "t": "anstrengend",
       "k": "3"
      },
      {
       "t": "abwechslungsreich",
       "k": "3"
      }
     ]
    },
    {
     "id": "bewerb3",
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
     "id": "bewerb4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "weltwe1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Begriffe?",
     "items": [
      {
       "f": "die Zielgruppe → ?",
       "o": [
        "die Menschen, die man erreichen will",
        "der Preis einer Währung in einer anderen",
        "ein Angebot, das es noch nicht gibt",
        "das Geschäft vergrößern, auf neue Märkte gehen"
       ]
      },
      {
       "f": "die Marktlücke → ?",
       "o": [
        "ein Angebot, das es noch nicht gibt",
        "der Preis einer Währung in einer anderen",
        "die Menschen, die man erreichen will",
        "die Webseite einer Firma"
       ]
      },
      {
       "f": "der Wechselkurs → ?",
       "o": [
        "der Preis einer Währung in einer anderen",
        "das Geschäft vergrößern, auf neue Märkte gehen",
        "die Menschen, die man erreichen will",
        "Rücksicht auf Umwelt und Zukunft"
       ]
      },
      {
       "f": "expandieren → ?",
       "o": [
        "das Geschäft vergrößern, auf neue Märkte gehen",
        "der Preis einer Währung in einer anderen",
        "die Menschen, die man erreichen will",
        "ein Angebot, das es noch nicht gibt"
       ]
      },
      {
       "f": "der Internetauftritt → ?",
       "o": [
        "die Webseite einer Firma",
        "Rücksicht auf Umwelt und Zukunft",
        "der Preis einer Währung in einer anderen",
        "die Menschen, die man erreichen will"
       ]
      },
      {
       "f": "die Nachhaltigkeit → ?",
       "o": [
        "Rücksicht auf Umwelt und Zukunft",
        "die Webseite einer Firma",
        "ein Angebot, das es noch nicht gibt",
        "das Geschäft vergrößern, auf neue Märkte gehen"
       ]
      }
     ]
    },
    {
     "id": "weltwe2",
     "typ": "sortieren",
     "titel": "Zu welchem Bereich passt das Wort am besten?",
     "minuten": 4,
     "anleitung": "Zu welchem Bereich passt das Wort am besten?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Markt und Verkauf"
      },
      {
       "k": "1",
       "t": "Firma und Produktion"
      },
      {
       "k": "2",
       "t": "Online"
      }
     ],
     "items": [
      {
       "t": "die Nachfrage",
       "k": "0"
      },
      {
       "t": "der Export",
       "k": "0"
      },
      {
       "t": "der Umsatz",
       "k": "0"
      },
      {
       "t": "der Firmenstandort",
       "k": "1"
      },
      {
       "t": "die Produktqualität",
       "k": "1"
      },
      {
       "t": "die Umweltstandards",
       "k": "1"
      },
      {
       "t": "die Webseite",
       "k": "2"
      },
      {
       "t": "der Internetauftritt",
       "k": "2"
      }
     ]
    },
    {
     "id": "weltwe3",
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
     "id": "weltwe4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "gutger1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Welche Erklärung passt?",
     "items": [
      {
       "f": "abstimmen → ?",
       "o": [
        "etwas absprechen, koordinieren",
        "etwas wird nicht mitgerechnet",
        "vertraglich geregelte Beziehung zwischen Arbeitgeber und Arbeitnehmer",
        "Phase, wenn man neu in einer Firma ist"
       ]
      },
      {
       "f": "die Probezeit → ?",
       "o": [
        "Phase, wenn man neu in einer Firma ist",
        "etwas wird nicht mitgerechnet",
        "der Lohn vor Abzug von Steuern und Abgaben",
        "vertraglich geregelte Beziehung zwischen Arbeitgeber und Arbeitnehmer"
       ]
      },
      {
       "f": "die Vorkenntnisse → ?",
       "o": [
        "Wissen und Erfahrungen, die man mitbringt",
        "der Lohn vor Abzug von Steuern und Abgaben",
        "etwas wird nicht mitgerechnet",
        "etwas absprechen, koordinieren"
       ]
      },
      {
       "f": "die Bruttovergütung → ?",
       "o": [
        "der Lohn vor Abzug von Steuern und Abgaben",
        "etwas absprechen, koordinieren",
        "Wissen und Erfahrungen, die man mitbringt",
        "Phase, wenn man neu in einer Firma ist"
       ]
      },
      {
       "f": "ohne Berücksichtigung → ?",
       "o": [
        "etwas wird nicht mitgerechnet",
        "der Lohn vor Abzug von Steuern und Abgaben",
        "etwas absprechen, koordinieren",
        "vertraglich geregelte Beziehung zwischen Arbeitgeber und Arbeitnehmer"
       ]
      },
      {
       "f": "das Arbeitsverhältnis → ?",
       "o": [
        "vertraglich geregelte Beziehung zwischen Arbeitgeber und Arbeitnehmer",
        "der Lohn vor Abzug von Steuern und Abgaben",
        "etwas wird nicht mitgerechnet",
        "Phase, wenn man neu in einer Firma ist"
       ]
      }
     ]
    },
    {
     "id": "gutger2",
     "typ": "sortieren",
     "titel": "Wer sagt das eher – die Chefin oder der Mitarbeiter?",
     "minuten": 4,
     "anleitung": "Wer sagt das eher – die Chefin oder der Mitarbeiter?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Vorgesetzte/r"
      },
      {
       "k": "1",
       "t": "Arbeitnehmer/in"
      }
     ],
     "items": [
      {
       "t": "Trotz unserer Gleitzeitregelungen müssen Sie pünktlich zur Arbeit erscheinen.",
       "k": "0"
      },
      {
       "t": "Sie können nicht einfach Urlaub nehmen, wann Sie wollen.",
       "k": "0"
      },
      {
       "t": "Da müssen Sie im Team eine Lösung finden.",
       "k": "0"
      },
      {
       "t": "Wir bezahlen Sie ja schon über Tarif.",
       "k": "0"
      },
      {
       "t": "Wegen meiner Tochter muss ich immer pünktlich gehen.",
       "k": "1"
      },
      {
       "t": "Könnte ich bis halb neun etwas später anfangen?",
       "k": "1"
      },
      {
       "t": "Ich finde, dass 200 Euro mehr pro Monat angemessen wären.",
       "k": "1"
      },
      {
       "t": "Ich habe schon 25 Überstunden, deshalb brauche ich Unterstützung.",
       "k": "1"
      }
     ]
    },
    {
     "id": "gutger3",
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
     "id": "gutger4",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "digita1",
     "typ": "wahl",
     "titel": "Wortschatz: Nomen-Verb",
     "minuten": 3,
     "anleitung": "Welches Verb gehört zum Ausdruck?",
     "items": [
      {
       "f": "auf etwas Bezug … → ?",
       "o": [
        "nehmen",
        "unterbreiten",
        "setzen",
        "erteilen"
       ]
      },
      {
       "f": "etwas in Erfahrung … → ?",
       "o": [
        "bringen",
        "erteilen",
        "nehmen",
        "kommen"
       ]
      },
      {
       "f": "einen Auftrag … → ?",
       "o": [
        "erteilen",
        "kommen",
        "setzen",
        "unterbreiten"
       ]
      },
      {
       "f": "sich mit jemandem in Verbindung … → ?",
       "o": [
        "setzen",
        "bringen",
        "kommen",
        "nehmen"
       ]
      },
      {
       "f": "in Betracht … → ?",
       "o": [
        "kommen",
        "nehmen",
        "unterbreiten",
        "setzen"
       ]
      },
      {
       "f": "jemandem einen Vorschlag … → ?",
       "o": [
        "unterbreiten",
        "nehmen",
        "kommen",
        "erteilen"
       ]
      }
     ]
    },
    {
     "id": "digita2",
     "typ": "sortieren",
     "titel": "Passt die Aussage zum Autor des Blogs?",
     "minuten": 4,
     "anleitung": "Passt die Aussage zum Autor des Blogs?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "passt"
      },
      {
       "k": "1",
       "t": "passt nicht"
      }
     ],
     "items": [
      {
       "t": "Je öfter ich das Handy ausschalte, desto entspannter lebe ich.",
       "k": "0"
      },
      {
       "t": "Je mehr Nachrichten ich bekomme, umso besser fühle ich mich.",
       "k": "1"
      },
      {
       "t": "Je häufiger ich auf das Internet verzichte, umso mehr Zeit habe ich für andere Sachen.",
       "k": "0"
      },
      {
       "t": "Je länger ich ohne Handy lebe, desto unglücklicher werde ich.",
       "k": "1"
      }
     ]
    },
    {
     "id": "digita3",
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
     "id": "digita4",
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
   "minuten": 28,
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
     "minuten": 8,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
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
       "f": "Für Nachbesserungen ist die den Auftrag ___ Firma zuständig.",
       "o": [
        "ausführende",
        "ausgeführte",
        "ausführenden",
        "ausführen"
       ]
      },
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
       "f": "Neue Kunden kann man nicht gewinnen, ___ Werbung zu machen.",
       "o": [
        "ohne",
        "ohne dass",
        "indem",
        "damit"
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
       "f": "Ich benutze ein Küchenmesser, um Kartoffeln ___.",
       "o": [
        "zu schälen",
        "schälen",
        "zum Schälen",
        "geschält"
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
       "f": "Der Auftrag wurde geändert, ___ wir informiert wurden.",
       "o": [
        "ohne dass",
        "ohne zu",
        "indem",
        "um"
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
       "f": "Eine schwangere Lagerarbeiterin …",
       "o": [
        "darf bestimmte schwere Arbeiten nicht mehr machen.",
        "muss das Arbeitsverhältnis sofort kündigen.",
        "bekommt ab sofort keinen Lohn mehr.",
        "muss in der Schwangerschaft mehr Überstunden machen."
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
       "f": "64 % – das ist …",
       "o": [
        "ungefähr zwei Drittel.",
        "ungefähr ein Viertel.",
        "etwa die Hälfte.",
        "fast alle."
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
     "minuten": 8,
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
       "f": "Er hat die Seite freigeschaltet, ___ sie zu testen.",
       "o": [
        "ohne",
        "ohne dass",
        "indem",
        "statt dass"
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
       "f": "Wir suchen einen kompetent___ Koch.",
       "o": [
        "en",
        "er",
        "e",
        "es"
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
       "f": "Welcher Satz drückt **Bedenken** aus?",
       "o": [
        "Ich sehe die Gefahr, dass private Daten öffentlich werden.",
        "Die Ideen der Autorin finde ich wirklich super.",
        "Ein Bekannter hat so eine tolle Stelle gefunden.",
        "Ich habe die gleiche Erfahrung gemacht wie sie."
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
       "f": "Wir haben ein großes Projekt bekommen. Das hat zur ___, dass wir viele Überstunden machen müssen.",
       "o": [
        "Folge",
        "Wirkung",
        "Ursache",
        "Frage"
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
       "f": "Für einen guten Internetauftritt muss man die ___ gut kennen.",
       "o": [
        "Zielgruppe",
        "Währung",
        "Marktlücke",
        "Produktion"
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
   "minuten": 20,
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
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Wörter?",
     "items": [
      {
       "f": "die Sprachbarriere → ?",
       "o": [
        "Probleme, weil man die Sprache nicht gut kann",
        "sich gegenseitig verstehen",
        "die Zeit, in der man etwas Neues lernt",
        "etwas geben und bekommen, z. B. Ideen"
       ]
      },
      {
       "f": "die Vielfalt → ?",
       "o": [
        "viele verschiedene Formen",
        "sich gegenseitig verstehen",
        "Probleme, weil man die Sprache nicht gut kann",
        "etwas geben und bekommen, z. B. Ideen"
       ]
      },
      {
       "f": "die Verständigung → ?",
       "o": [
        "sich gegenseitig verstehen",
        "viele verschiedene Formen",
        "Probleme, weil man die Sprache nicht gut kann",
        "die Zeit, in der man etwas Neues lernt"
       ]
      },
      {
       "f": "die Trennung → ?",
       "o": [
        "Menschen leben nicht mehr zusammen",
        "etwas geben und bekommen, z. B. Ideen",
        "viele verschiedene Formen",
        "Probleme, weil man die Sprache nicht gut kann"
       ]
      },
      {
       "f": "der Austausch → ?",
       "o": [
        "etwas geben und bekommen, z. B. Ideen",
        "viele verschiedene Formen",
        "sich gegenseitig verstehen",
        "Menschen leben nicht mehr zusammen"
       ]
      },
      {
       "f": "der Lernprozess → ?",
       "o": [
        "die Zeit, in der man etwas Neues lernt",
        "sich gegenseitig verstehen",
        "viele verschiedene Formen",
        "Probleme, weil man die Sprache nicht gut kann"
       ]
      }
     ]
    },
    {
     "id": "ankomm2",
     "typ": "sortieren",
     "titel": "Welcher Konnektor passt? Achten Sie auf die Stellung des Ver",
     "minuten": 4,
     "anleitung": "Welcher Konnektor passt? Achten Sie auf die Stellung des Verbs.",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "sodass"
      },
      {
       "k": "1",
       "t": "folglich"
      }
     ],
     "items": [
      {
       "t": "In einem neuen Land ist vieles ungewohnt, ___ man für viele Dinge mehr Zeit braucht.",
       "k": "0"
      },
      {
       "t": "Man kann nicht alles wissen, ___ braucht man Hilfe.",
       "k": "1"
      },
      {
       "t": "Die Arbeitswelt ändert sich sehr schnell, ___ muss man ständig dazulernen.",
       "k": "1"
      },
      {
       "t": "Ich habe Überstunden abgebaut, ___ ich jetzt mehr Zeit für mich habe.",
       "k": "0"
      },
      {
       "t": "Der Mentor hat alles gut erklärt, ___ ich mich schnell zurechtgefunden habe.",
       "k": "0"
      },
      {
       "t": "Die Firma ist international, ___ ist Englisch sehr wichtig.",
       "k": "1"
      }
     ]
    },
    {
     "id": "ankomm3",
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
     "id": "ankomm4",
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
   "minuten": 16,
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
    }
   ],
   "aufgaben": [
    {
     "id": "techni1",
     "typ": "wahl",
     "titel": "Wortschatz: Berufssprache",
     "minuten": 3,
     "anleitung": "Was bedeutet das?",
     "items": [
      {
       "f": "das Backup → ?",
       "o": [
        "Kopie der Daten, z. B. in der Cloud",
        "angeschlossen, nicht im Gerät eingebaut",
        "eine Festplatte für die Speicherung vorbereiten",
        "Ein Programm funktioniert plötzlich nicht mehr."
       ]
      },
      {
       "f": "einfrieren → ?",
       "o": [
        "Das Bild auf dem Bildschirm ändert sich nicht mehr.",
        "Kopie der Daten, z. B. in der Cloud",
        "eine Festplatte für die Speicherung vorbereiten",
        "Ein Programm funktioniert plötzlich nicht mehr."
       ]
      },
      {
       "f": "formatieren → ?",
       "o": [
        "eine Festplatte für die Speicherung vorbereiten",
        "Ein Programm funktioniert plötzlich nicht mehr.",
        "Kopie der Daten, z. B. in der Cloud",
        "ein Programm aktualisieren"
       ]
      },
      {
       "f": "der Programmabsturz → ?",
       "o": [
        "Ein Programm funktioniert plötzlich nicht mehr.",
        "eine Festplatte für die Speicherung vorbereiten",
        "Kopie der Daten, z. B. in der Cloud",
        "angeschlossen, nicht im Gerät eingebaut"
       ]
      },
      {
       "f": "das Update → ?",
       "o": [
        "ein Programm aktualisieren",
        "eine Festplatte für die Speicherung vorbereiten",
        "angeschlossen, nicht im Gerät eingebaut",
        "Ein Programm funktioniert plötzlich nicht mehr."
       ]
      },
      {
       "f": "extern → ?",
       "o": [
        "angeschlossen, nicht im Gerät eingebaut",
        "ein Programm aktualisieren",
        "eine Festplatte für die Speicherung vorbereiten",
        "Kopie der Daten, z. B. in der Cloud"
       ]
      }
     ]
    },
    {
     "id": "techni2",
     "typ": "sortieren",
     "titel": "Was beschreibt der Satz – das Material, die Funktion oder ei",
     "minuten": 4,
     "anleitung": "Was beschreibt der Satz – das Material, die Funktion oder einen Pluspunkt?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Material"
      },
      {
       "k": "1",
       "t": "Funktion"
      },
      {
       "k": "2",
       "t": "Pluspunkt"
      }
     ],
     "items": [
      {
       "t": "Die Kappe besteht aus Kunststoff.",
       "k": "0"
      },
      {
       "t": "Die Hausschuhe werden aus Mikrofasern hergestellt.",
       "k": "0"
      },
      {
       "t": "Damit kann man nebenbei die Wohnung putzen.",
       "k": "1"
      },
      {
       "t": "Die Kappe dient dazu, Wespen fernzuhalten.",
       "k": "1"
      },
      {
       "t": "Das Besondere daran ist, dass jede Kette zur Brillenkette wird.",
       "k": "2"
      },
      {
       "t": "Ich würde es jedem empfehlen, der gern draußen isst.",
       "k": "2"
      }
     ]
    },
    {
     "id": "techni3",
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
   "minuten": 20,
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
    }
   ],
   "aufgaben": [
    {
     "id": "konfli1",
     "typ": "wahl",
     "titel": "Wortschatz: Konfliktsituationen",
     "minuten": 3,
     "anleitung": "Welches Problem zeigt die Situation?",
     "items": [
      {
       "f": "Die Kaffeeküche ist voller schmutziger Tassen. → ?",
       "o": [
        "Niemand räumt auf.",
        "unterschiedliches Temperaturempfinden",
        "Der Lehrling hat nicht sauber gemacht.",
        "ungleiche Verteilung der Arbeit"
       ]
      },
      {
       "f": "Eine Kollegin reißt das Fenster auf, die andere friert. → ?",
       "o": [
        "unterschiedliches Temperaturempfinden",
        "Niemand räumt auf.",
        "Der Lehrling hat nicht sauber gemacht.",
        "ungleiche Verteilung der Arbeit"
       ]
      },
      {
       "f": "Der Meister zeigt auf die unaufgeräumte Werkstatt. → ?",
       "o": [
        "Der Lehrling hat nicht sauber gemacht.",
        "unterschiedliches Temperaturempfinden",
        "Niemand räumt auf.",
        "ungleiche Verteilung der Arbeit"
       ]
      },
      {
       "f": "Eine Kellnerin trägt die Teller allein, die Kollegin schaut zu. → ?",
       "o": [
        "ungleiche Verteilung der Arbeit",
        "Niemand räumt auf.",
        "unterschiedliches Temperaturempfinden",
        "Der Lehrling hat nicht sauber gemacht."
       ]
      }
     ]
    },
    {
     "id": "konfli2",
     "typ": "sortieren",
     "titel": "Hilft das eher, einen Konflikt zu lösen, oder macht es ihn s",
     "minuten": 4,
     "anleitung": "Hilft das eher, einen Konflikt zu lösen, oder macht es ihn schlimmer?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "hilft"
      },
      {
       "k": "1",
       "t": "schadet"
      }
     ],
     "items": [
      {
       "t": "sich gegenseitig ausreden lassen",
       "k": "0"
      },
      {
       "t": "Konflikte gleich ansprechen",
       "k": "0"
      },
      {
       "t": "eine dritte Person als Streitschlichter einschalten",
       "k": "0"
      },
      {
       "t": "über die eigenen Gefühle sprechen",
       "k": "0"
      },
      {
       "t": "dem anderen alte Fehler immer wieder vorwerfen",
       "k": "1"
      },
      {
       "t": "Probleme lange in sich hineinfressen",
       "k": "1"
      },
      {
       "t": "die andere Person unterbrechen",
       "k": "1"
      }
     ]
    },
    {
     "id": "konfli3",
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
     "id": "konfli4",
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
   "minuten": 20,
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
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Begriffe?",
     "items": [
      {
       "f": "die Umschulung → ?",
       "o": [
        "eine Ausbildung für einen neuen Beruf",
        "Studium von zu Hause aus",
        "Zeugnis am Ende der Schulzeit",
        "Unterstützung von kleinen Kindern beim Lernen"
       ]
      },
      {
       "f": "das Abendgymnasium → ?",
       "o": [
        "Schule, an der Erwachsene das Abitur nachholen",
        "Unterstützung von kleinen Kindern beim Lernen",
        "Studium von zu Hause aus",
        "eine Ausbildung für einen neuen Beruf"
       ]
      },
      {
       "f": "die Fernuniversität → ?",
       "o": [
        "Studium von zu Hause aus",
        "eine Ausbildung für einen neuen Beruf",
        "Schule, an der Erwachsene das Abitur nachholen",
        "neue Qualifikationen im Beruf erwerben"
       ]
      },
      {
       "f": "der Schulabschluss → ?",
       "o": [
        "Zeugnis am Ende der Schulzeit",
        "Studium von zu Hause aus",
        "neue Qualifikationen im Beruf erwerben",
        "Unterstützung von kleinen Kindern beim Lernen"
       ]
      },
      {
       "f": "die Weiterbildung → ?",
       "o": [
        "neue Qualifikationen im Beruf erwerben",
        "Unterstützung von kleinen Kindern beim Lernen",
        "Zeugnis am Ende der Schulzeit",
        "eine Ausbildung für einen neuen Beruf"
       ]
      },
      {
       "f": "die frühkindliche Förderung → ?",
       "o": [
        "Unterstützung von kleinen Kindern beim Lernen",
        "neue Qualifikationen im Beruf erwerben",
        "Studium von zu Hause aus",
        "Schule, an der Erwachsene das Abitur nachholen"
       ]
      }
     ]
    },
    {
     "id": "manler2",
     "typ": "sortieren",
     "titel": "Spricht die Person über ihre Vergangenheit oder über ihre Pl",
     "minuten": 4,
     "anleitung": "Spricht die Person über ihre Vergangenheit oder über ihre Pläne?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Vergangenheit"
      },
      {
       "k": "1",
       "t": "Pläne"
      }
     ],
     "items": [
      {
       "t": "Mein Weg war ein bisschen kompliziert, weil ich früh Mutter wurde.",
       "k": "0"
      },
      {
       "t": "Meine Familie wollte, dass ich Ärztin werde.",
       "k": "0"
      },
      {
       "t": "Durch den Umzug nach Deutschland habe ich neu angefangen.",
       "k": "0"
      },
      {
       "t": "Nach dem Sprachkurs möchte ich eine Umschulung machen.",
       "k": "1"
      },
      {
       "t": "In zwei Jahren will ich den Meister machen.",
       "k": "1"
      }
     ]
    },
    {
     "id": "manler3",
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
     "id": "manler4",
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
   "minuten": 28,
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
     "minuten": 8,
     "fragen": 3,
     "anleitung": "Zwei Namen werden gezogen – Mikro an! 3 Fragen, alle anderen raten mit. Nach dem Auflösen lesen die beiden den Satz laut vor.",
     "pool": [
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
       "f": "Wenn mein Designer die Entwürfe früher geschickt hätte, ___",
       "o": [
        "wäre es nicht so stressig geworden.",
        "ist es nicht so stressig geworden.",
        "würde es nicht so stressig geworden.",
        "hätte es nicht so stressig geworden."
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
       "f": "Wer einen Streit schnell vergisst und sich nicht rächt, ist …",
       "o": [
        "nicht nachtragend.",
        "nicht aufmerksam.",
        "nicht respektvoll.",
        "nicht direkt."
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
       "f": "Wir empfehlen Ihnen, das Kennwort ___ zu ändern. (= bald)",
       "o": [
        "zeitnah",
        "zeitweise",
        "rechtzeitig",
        "zeitlos"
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
       "f": "„Bitte halten Sie Ihre Zugangsdaten unter Verschluss“ bedeutet:",
       "o": [
        "Niemand anders soll sie sehen.",
        "Schreiben Sie sie auf einen Zettel.",
        "Schicken Sie sie an Kollegen.",
        "Ändern Sie sie nie."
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
       "f": "Bei schweren Verstößen muss eine Firma im Extremfall bis zu 4 % ihres ___ bezahlen.",
       "o": [
        "Jahresumsatzes",
        "Gewinns pro Monat",
        "Personalbudgets",
        "Werbebudgets"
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
       "f": "Welcher Satz drückt aus, dass etwas **noch immer** schwierig ist?",
       "o": [
        "Es ist für mich bis heute schwierig, dass …",
        "Mein erster Eindruck war, dass …",
        "An … habe ich mich sehr schnell gewöhnt.",
        "Ich finde vieles gar nicht so anders."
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
       "f": "Das Gespräch über ___ Projekt dauerte zwei Stunden.",
       "o": [
        "das",
        "dem",
        "des",
        "der"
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
     "minuten": 8,
     "items": [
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
       "f": "Bei schweren Verstößen muss eine Firma im Extremfall bis zu 4 % ihres ___ bezahlen.",
       "o": [
        "Jahresumsatzes",
        "Gewinns pro Monat",
        "Personalbudgets",
        "Werbebudgets"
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
       "f": "Welcher Satz drückt aus, dass etwas **noch immer** schwierig ist?",
       "o": [
        "Es ist für mich bis heute schwierig, dass …",
        "Mein erster Eindruck war, dass …",
        "An … habe ich mich sehr schnell gewöhnt.",
        "Ich finde vieles gar nicht so anders."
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
       "f": "Das Gespräch über ___ Projekt dauerte zwei Stunden.",
       "o": [
        "das",
        "dem",
        "des",
        "der"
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
       "f": "Ein Mitarbeiter bekommt am ersten Tag eine ___ mit allen wichtigen Informationen.",
       "o": [
        "Willkommensmappe",
        "Kündigung",
        "Gehaltsabrechnung",
        "Krankmeldung"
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
       "f": "Es macht mich ___, wenn ein Programm abstürzt.",
       "o": [
        "wahnsinnig",
        "verzweifelt",
        "eingefroren",
        "vorhanden"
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
       "f": "Die Schüler stellten fest, die Lehrerin ___ zwar nicht immer die besten Noten, aber sie lache gern.",
       "o": [
        "gebe",
        "gibt",
        "gäbe",
        "geben"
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
