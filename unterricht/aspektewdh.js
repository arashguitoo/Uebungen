/* LIVE-UNTERRICHT · Aspekte Beruf B1/B2 – große Wiederholung (8 Stunden) – automatisch aus den Einzellektionen (trainings/*.json) erzeugt, Spiele + Sprechkarten ergänzt */
(function(){
window.UNTERRICHT_PLAENE = window.UNTERRICHT_PLAENE || {};
const K = (titel, a, ah, b, bh) => ({ titel, a: { t: a, hilfe: ah }, b: { t: b, hilfe: bh } });
window.UNTERRICHT_PLAENE["aspektewdh"] = {
 "id": "aspektewdh",
 "titel": "Aspekte Beruf B1/B2 – große Wiederholung (8 Stunden)",
 "minuten": 464,
 "online": true,
 "sitzungen": 4,
 "bloecke": [
  {
   "id": "neuewe1",
   "sitzung": 1,
   "icon": "🧭",
   "titel": "L1 · Neue Wege im Beruf",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Meinung und Argumente",
     "html": "<ul><li><b>Meinung:</b> Ich bin der Meinung, dass … · Meiner Ansicht nach … · Ich persönlich finde, dass …</li><li><b>Argumente:</b> Ein wichtiges Argument dafür/dagegen ist, dass … · Ein weiterer Aspekt ist, dass … · Gegen … spricht, dass …</li><li><b>Abwägen:</b> Das ist zwar …, aber … · Einerseits …, andererseits … · Es kommt darauf an, ob …</li><li><b>Hypothetisch (Konjunktiv II):</b> Ich würde … · Für mich käme … nicht in Frage. · Ich könnte mir vorstellen, …</li></ul>"
    },
    {
     "titel": "Wortstellung im Mittelfeld",
     "html": "<ul><li>Merkformel für Angaben: <b>te – ka – mo – lo</b> (Wann? – Warum? – Wie? – Wo/Wohin/Woher?)</li><li>Ich bin <b>letztes Jahr</b> (te) <b>wegen eines Projekts</b> (ka) <b>ziemlich spontan</b> (mo) <b>nach Hamburg</b> (lo) gezogen.</li><li>Angabe auf Position 1: Verb direkt danach, dann das Subjekt. <b>Letztes Jahr</b> bin ich …</li><li><b>Dativergänzung</b> meistens vor der temporalen Angabe: Ich teile <b>meinen Freunden</b> täglich alles mit.</li><li><b>Akkusativergänzung</b> hinter den Angaben te, ka, mo – vor oder hinter der lokalen Angabe.</li><li><b>Präpositionalergänzung</b> am Ende des Mittelfelds: Ich habe ständig <b>an meine Familie</b> gedacht.</li><li><b>Pronomen</b> stehen direkt hinter dem Verb, Akkusativ vor Dativ: Ich gebe <b>es ihr</b> morgen.</li></ul>"
    },
    {
     "titel": "Verben mit Präposition",
     "html": "<ul><li>denken <b>an</b> · sich gewöhnen <b>an</b> · sich wenden <b>an</b> · sich interessieren <b>für</b> · sich bewerben <b>um</b> · sich kümmern <b>um</b> · warten <b>auf</b> · sich informieren <b>über</b></li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "neuewe1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Ausdrücke?",
     "items": [
      {
       "f": "etwas in Kauf nehmen → ?",
       "o": [
        "einen Nachteil akzeptieren",
        "etwas nach einiger Zeit normal finden",
        "sich nach dem Zuhause sehnen",
        "plötzlich alles aufgeben und weggehen"
       ]
      },
      {
       "f": "alles stehen und liegen lassen → ?",
       "o": [
        "plötzlich alles aufgeben und weggehen",
        "sich nach dem Zuhause sehnen",
        "sich weiter regelmäßig melden",
        "etwas nach einiger Zeit normal finden"
       ]
      },
      {
       "f": "Heimweh haben → ?",
       "o": [
        "sich nach dem Zuhause sehnen",
        "plötzlich alles aufgeben und weggehen",
        "einen Nachteil akzeptieren",
        "etwas nach einiger Zeit normal finden"
       ]
      },
      {
       "f": "in Kontakt bleiben → ?",
       "o": [
        "sich weiter regelmäßig melden",
        "etwas nach einiger Zeit normal finden",
        "sich nach dem Zuhause sehnen",
        "einen Nachteil akzeptieren"
       ]
      },
      {
       "f": "sich an etwas gewöhnen → ?",
       "o": [
        "etwas nach einiger Zeit normal finden",
        "sich nach dem Zuhause sehnen",
        "einen Nachteil akzeptieren",
        "plötzlich alles aufgeben und weggehen"
       ]
      }
     ]
    },
    {
     "id": "neuewe2",
     "typ": "sortieren",
     "titel": "Lesen Sie die Beiträge im Forum „Für den Job umziehen?“. Wer",
     "minuten": 4,
     "anleitung": "Lesen Sie die Beiträge im Forum „Für den Job umziehen?“. Wer sagt das?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Jana"
      },
      {
       "k": "1",
       "t": "Mehmet"
      },
      {
       "k": "2",
       "t": "Kerstin"
      },
      {
       "k": "3",
       "t": "Wochenendpapa"
      }
     ],
     "items": [
      {
       "t": "… hat am Arbeitsort eine zweite Wohnung.",
       "k": "3"
      },
      {
       "t": "… nutzt die Fahrzeit für sinnvolle Dinge.",
       "k": "1"
      },
      {
       "t": "… hat vom Arbeitgeber Geld für den Umzug bekommen.",
       "k": "0"
      },
      {
       "t": "… ist nur selten persönlich am Arbeitsplatz.",
       "k": "2"
      },
      {
       "t": "… möchte die eigene Situation bald ändern.",
       "k": "3"
      },
      {
       "t": "… lehnt einen Umzug wegen der Familie ab.",
       "k": "1"
      },
      {
       "t": "… hat durch ein Hobby neue Kontakte gefunden.",
       "k": "0"
      },
      {
       "t": "… empfiehlt, Arbeit und Freizeit klar zu trennen.",
       "k": "2"
      }
     ]
    },
    {
     "id": "neuewe3",
     "typ": "wahl",
     "titel": "Grammatik: Meinung und Argumente",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Wer jeden Tag zwischen Wohnort und Arbeitsort hin- und herfährt, ___.",
       "o": [
        "pendelt",
        "zieht um",
        "wandert aus",
        "reist ab"
       ]
      },
      {
       "f": "Zwei Stunden Fahrt pro Tag? Das würde ich für einen guten Job in ___ nehmen.",
       "o": [
        "Kauf",
        "Frage",
        "Ordnung",
        "Angriff"
       ]
      },
      {
       "f": "Ein Umzug kommt für mich überhaupt nicht in ___.",
       "o": [
        "Frage",
        "Kauf",
        "Ordnung",
        "Sicht"
       ]
      },
      {
       "f": "Für eine gute Stelle ___ ich sofort in eine andere Stadt ziehen.",
       "o": [
        "würde",
        "werde",
        "wurde",
        "wäre"
       ]
      },
      {
       "f": "Ein Wechsel ___ für mich nur in Frage, wenn ich komplett im Homeoffice arbeiten könnte.",
       "o": [
        "käme",
        "kam",
        "kamen",
        "kommte"
       ]
      },
      {
       "f": "Sie möchten in einer Diskussion ein Gegenargument einleiten. Was passt?",
       "o": [
        "Auf der anderen Seite muss man bedenken, dass …",
        "Da bin ich ganz Ihrer Meinung.",
        "Vielen Dank für Ihre Aufmerksamkeit.",
        "Mit freundlichen Grüßen"
       ]
      },
      {
       "f": "Wie heißt die Merkformel für die Reihenfolge der Angaben im Mittelfeld?",
       "o": [
        "te – ka – mo – lo",
        "lo – mo – ka – te",
        "ka – te – lo – mo",
        "te – lo – ka – mo"
       ]
      }
     ]
    },
    {
     "id": "neuewe4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich",
        "würde",
        "nie",
        "wegen eines Jobs",
        "alles",
        "stehen und liegen",
        "lassen"
       ],
       "a": [
        "ich würde nie wegen eines Jobs alles stehen und liegen lassen"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "bin",
        "letztes Jahr",
        "wegen eines neuen Projekts",
        "ziemlich spontan",
        "nach Kiel",
        "gezogen"
       ],
       "a": [
        "ich bin letztes Jahr wegen eines neuen Projekts ziemlich spontan nach Kiel gezogen"
       ],
       "p": "."
      },
      {
       "w": [
        "Frau Koch",
        "fährt",
        "jeden Morgen",
        "wegen der Staus",
        "mit dem Zug",
        "ins Büro"
       ],
       "a": [
        "Frau Koch fährt jeden Morgen wegen der Staus mit dem Zug ins Büro"
       ],
       "p": "."
      },
      {
       "w": [
        "seit drei Jahren",
        "pendelt",
        "Herr Ahmadi",
        "aus beruflichen Gründen",
        "mit dem Auto",
        "nach Lübeck"
       ],
       "a": [
        "seit drei Jahren pendelt Herr Ahmadi aus beruflichen Gründen mit dem Auto nach Lübeck"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "neuewe5",
     "typ": "sortieren",
     "titel": "Wozu benutzt man diese Redemittel? Ordnen Sie zu.",
     "minuten": 4,
     "anleitung": "Wozu benutzt man diese Redemittel? Ordnen Sie zu.",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Meinung äußern"
      },
      {
       "k": "1",
       "t": "Argument nennen"
      },
      {
       "k": "2",
       "t": "abwägen"
      }
     ],
     "items": [
      {
       "t": "Ich bin der Meinung, dass …",
       "k": "0"
      },
      {
       "t": "Meiner Ansicht nach …",
       "k": "0"
      },
      {
       "t": "Ich persönlich finde, dass …",
       "k": "0"
      },
      {
       "t": "Ein wichtiges Argument dafür ist, dass …",
       "k": "1"
      },
      {
       "t": "Gegen einen Umzug spricht, dass …",
       "k": "1"
      },
      {
       "t": "Ein weiterer Aspekt ist, dass …",
       "k": "1"
      },
      {
       "t": "Das ist zwar …, aber …",
       "k": "2"
      },
      {
       "t": "Einerseits …, andererseits …",
       "k": "2"
      },
      {
       "t": "Es kommt darauf an, ob …",
       "k": "2"
      }
     ]
    },
    {
     "id": "neuewe6",
     "typ": "wahl",
     "titel": "Grammatik: Wortstellung im Mittelfeld",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Welcher Satz folgt der Regel „Die Dativergänzung steht meistens vor der temporalen Angabe“?",
       "o": [
        "Ich habe meiner Schwester gestern alle Neuigkeiten erzählt.",
        "Ich habe gestern alle Neuigkeiten meiner Schwester erzählt.",
        "Ich habe alle Neuigkeiten gestern meiner Schwester erzählt.",
        "Meiner Schwester habe ich alle Neuigkeiten erzählt gestern."
       ]
      },
      {
       "f": "Hast du Frau Svoboda den Lebenslauf geschickt? – Ja, ich habe ___ gestern geschickt.",
       "o": [
        "ihn ihr",
        "ihr ihn",
        "ihn sie",
        "ihr es"
       ]
      },
      {
       "f": "Ihr Arbeitsvertrag gilt von Anfang an nur bis zum 31. März. Er ist ___.",
       "o": [
        "befristet",
        "unbefristet",
        "verlängert",
        "gekündigt"
       ]
      },
      {
       "f": "Bitte ___ Sie sich spätestens drei Monate vor dem Ende Ihres Arbeitsvertrags arbeitssuchend.",
       "o": [
        "melden",
        "bewerben",
        "beantragen",
        "anmelden"
       ]
      },
      {
       "f": "Sie haben den Namen der Mitarbeiterin nicht verstanden. Was sagen Sie?",
       "o": [
        "Entschuldigung, könnten Sie Ihren Namen bitte buchstabieren?",
        "Wie bitte? Sprechen Sie doch deutlich!",
        "Ihr Name ist nicht so wichtig.",
        "Das hat mir sehr geholfen."
       ]
      },
      {
       "f": "Am Ende des Gesprächs möchten Sie sicher sein, dass Sie alles richtig verstanden haben. Was sagen Sie?",
       "o": [
        "Ich fasse kurz zusammen: Mein Termin ist am 10. November um 10:15 Uhr in Raum 3.12, richtig?",
        "Ich rufe an, weil ich einen Termin brauche.",
        "Guten Tag, hier spricht Ali Rezai.",
        "Können Sie bitte lauter sprechen?"
       ]
      },
      {
       "f": "Beruf + Abschluss = ?",
       "o": [
        "der Berufsabschluss",
        "das Berufsabschluss",
        "der Berufabschluss",
        "die Berufsabschluss"
       ]
      }
     ]
    },
    {
     "id": "neuewe7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich",
        "teile",
        "meinen Eltern",
        "fast täglich",
        "alle Neuigkeiten",
        "mit"
       ],
       "a": [
        "ich teile meinen Eltern fast täglich alle Neuigkeiten mit"
       ],
       "p": "."
      },
      {
       "w": [
        "Meine Freunde",
        "schicken",
        "mir",
        "jede Woche",
        "viele Fotos",
        "nach Kiel"
       ],
       "a": [
        "Meine Freunde schicken mir jede Woche viele Fotos nach Kiel"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "gebe",
        "sie",
        "ihm",
        "morgen",
        "zurück"
       ],
       "a": [
        "ich gebe sie ihm morgen zurück"
       ],
       "p": "."
      },
      {
       "w": [
        "ich",
        "habe",
        "am Anfang",
        "ständig",
        "an meine Freunde",
        "gedacht"
       ],
       "a": [
        "ich habe am Anfang ständig an meine Freunde gedacht"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "derweg1",
   "sitzung": 1,
   "icon": "🪜",
   "titel": "L2 · Der Weg zum Job",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Zweiteilige Konnektoren",
     "html": "<ul><li><b>Aufzählung:</b> nicht nur …, sondern auch … · sowohl … als auch …</li><li><b>negative Aufzählung:</b> weder … noch … (keins von beiden)</li><li><b>Vergleich:</b> je + Komparativ …, desto/umso + Komparativ … – Je mehr ich übe, <b>desto besser spreche</b> ich.</li><li><b>Alternative:</b> entweder … oder …</li><li><b>Einschränkung / Gegensatz:</b> zwar …, aber … · einerseits …, andererseits …</li><li>nicht nur … sondern auch und sowohl … als auch verbinden meistens Satzteile: Sie spricht sowohl Arabisch als auch Französisch.</li></ul>"
    },
    {
     "titel": "um … zu · ohne … zu · (an)statt … zu",
     "html": "<ul><li><b>um … zu</b> = Ziel, Absicht: Ich gehe zur Messe, <b>um</b> mich <b>zu</b> informieren.</li><li><b>ohne … zu</b> = etwas Erwartetes passiert nicht: Er bewirbt sich, <b>ohne</b> die Anzeige genau <b>zu</b> lesen.</li><li><b>(an)statt … zu</b> = etwas passiert nicht, dafür etwas anderes: <b>Statt</b> im Netz <b>zu</b> suchen, frage ich die Betriebe.</li><li>Nur bei <b>gleichem Subjekt</b>! Bei verschiedenen Subjekten: <b>damit · ohne dass · (an)statt dass</b></li><li>Firmen bieten Praktika an, <b>damit</b> junge Leute den Beruf kennenlernen.</li><li><b>wollen</b> und <b>sollen</b> fallen bei um … zu und damit weg.</li><li>Trennbare Verben: <b>zu</b> in der Mitte – dabei<b>zu</b>haben, kennen<b>zu</b>lernen.</li></ul>"
    },
    {
     "titel": "Der Lebenslauf",
     "html": "<ul><li>Tabellarisch, klar gegliedert, möglichst nicht mehr als zwei Seiten.</li><li>Die <b>aktuelle Station steht oben</b> (umgekehrt chronologisch).</li><li>Datumsangaben mit <b>Monat und Jahr</b> und <b>einheitlich</b>: 03/2021–08/2023.</li><li>Zu Berufserfahrung und Praktika: kurze <b>Beschreibung der Tätigkeiten</b> (Nominalstil: Beratung von Kunden, Erstellung von Rechnungen).</li><li><b>Sprachen</b> mit Niveau (B2, C1), <b>EDV</b> mit Programm und Niveau. Lücken kurz erklären.</li><li>Ein Foto ist in Deutschland <b>keine Pflicht</b>. Keine Tippfehler!</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "derweg1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Wer macht was? Verbinden Sie Beruf und Tätigkeit.",
     "items": [
      {
       "f": "die Zimmerin → ?",
       "o": [
        "baut Dachstühle aus Holz",
        "überträgt Gespräche mündlich in eine andere Sprache",
        "gestaltet Räume mit Stoffen und Farben",
        "untersucht Stoffe im Labor"
       ]
      },
      {
       "f": "der Physiotherapeut → ?",
       "o": [
        "behandelt Menschen nach Verletzungen",
        "plant den Transport von Waren",
        "untersucht Stoffe im Labor",
        "überträgt Gespräche mündlich in eine andere Sprache"
       ]
      },
      {
       "f": "die Speditionskauffrau → ?",
       "o": [
        "plant den Transport von Waren",
        "behandelt Menschen nach Verletzungen",
        "untersucht Stoffe im Labor",
        "baut Dachstühle aus Holz"
       ]
      },
      {
       "f": "der Chemiker → ?",
       "o": [
        "untersucht Stoffe im Labor",
        "gestaltet Räume mit Stoffen und Farben",
        "plant den Transport von Waren",
        "überträgt Gespräche mündlich in eine andere Sprache"
       ]
      },
      {
       "f": "die Dolmetscherin → ?",
       "o": [
        "überträgt Gespräche mündlich in eine andere Sprache",
        "untersucht Stoffe im Labor",
        "gestaltet Räume mit Stoffen und Farben",
        "plant den Transport von Waren"
       ]
      },
      {
       "f": "der Raumausstatter → ?",
       "o": [
        "gestaltet Räume mit Stoffen und Farben",
        "untersucht Stoffe im Labor",
        "plant den Transport von Waren",
        "baut Dachstühle aus Holz"
       ]
      }
     ]
    },
    {
     "id": "derweg2",
     "typ": "sortieren",
     "titel": "Personen korrekt benennen: Was für eine Form ist das?",
     "minuten": 4,
     "anleitung": "Personen korrekt benennen: Was für eine Form ist das?",
     "hinweis": "Alle Formen werden im Berufsleben benutzt. Viele Firmen haben eigene Regeln dafür.",
     "koerbe": [
      {
       "k": "0",
       "t": "Paarform"
      },
      {
       "k": "1",
       "t": "neutrale Form"
      },
      {
       "k": "2",
       "t": "Kurzform mit Zeichen"
      }
     ],
     "items": [
      {
       "t": "die Kolleginnen und Kollegen",
       "k": "0"
      },
      {
       "t": "die Kundinnen und Kunden",
       "k": "0"
      },
      {
       "t": "die Mitarbeitenden",
       "k": "1"
      },
      {
       "t": "die Belegschaft",
       "k": "1"
      },
      {
       "t": "die Kundschaft",
       "k": "1"
      },
      {
       "t": "die Mitarbeiter*innen",
       "k": "2"
      },
      {
       "t": "die Kolleg:innen",
       "k": "2"
      },
      {
       "t": "die Bewerber/innen",
       "k": "2"
      }
     ]
    },
    {
     "id": "derweg3",
     "typ": "wahl",
     "titel": "Grammatik: Zweiteilige Konnektoren",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Was ist der Unterschied zwischen Dolmetscher und Übersetzer?",
       "o": [
        "Ein Dolmetscher überträgt mündlich, ein Übersetzer schriftlich.",
        "Ein Dolmetscher überträgt schriftlich, ein Übersetzer mündlich.",
        "Es gibt keinen Unterschied.",
        "Ein Dolmetscher arbeitet nur vor Gericht."
       ]
      },
      {
       "f": "In meinem Beruf geht es ___ allem um eine genaue Planung.",
       "o": [
        "vor",
        "für",
        "mit",
        "über"
       ]
      },
      {
       "f": "Ich habe vor, mich ___ Sportphysiotherapie zu spezialisieren.",
       "o": [
        "auf",
        "für",
        "an",
        "in"
       ]
      },
      {
       "f": "Wenn wir im Labor nicht sorgfältig und ___ arbeiten, kann es gefährlich werden.",
       "o": [
        "gründlich",
        "grundsätzlich",
        "begründet",
        "gründend"
       ]
      },
      {
       "f": "In Stellenanzeigen steht oft „(m/w/d)“. Wofür steht das „d“?",
       "o": [
        "divers",
        "deutsch",
        "dringend",
        "Dienst"
       ]
      },
      {
       "f": "Für die Stelle sind ___ eine abgeschlossene Ausbildung ___ mehrere Jahre Berufserfahrung nötig – ohne beides geht es nicht.",
       "o": [
        "sowohl … als auch",
        "weder … noch",
        "entweder … oder",
        "je … desto"
       ]
      },
      {
       "f": "___ mehr Bewerbungen ich schrieb, ___ besser wurden meine Anschreiben.",
       "o": [
        "Je … desto",
        "Sowohl … als auch",
        "Zwar … aber",
        "Entweder … oder"
       ]
      }
     ]
    },
    {
     "id": "derweg4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ich",
        "habe",
        "mich",
        "schon in der Schulzeit",
        "für Technik",
        "interessiert"
       ],
       "a": [
        "ich habe mich schon in der Schulzeit für Technik interessiert"
       ],
       "p": "."
      },
      {
       "w": [
        "je mehr Erfahrung man hat",
        "desto leichter",
        "findet",
        "man",
        "eine Stelle"
       ],
       "a": [
        "je mehr Erfahrung man hat desto leichter findet man eine Stelle"
       ],
       "p": "."
      },
      {
       "w": [
        "Entweder",
        "mache ich",
        "eine Ausbildung",
        "oder",
        "ich studiere",
        "an der Fachhochschule"
       ],
       "a": [
        "Entweder mache ich eine Ausbildung oder ich studiere an der Fachhochschule"
       ],
       "p": "."
      },
      {
       "w": [
        "zu jeder Station",
        "gehört",
        "eine kurze Beschreibung",
        "der Tätigkeiten"
       ],
       "a": [
        "zu jeder Station gehört eine kurze Beschreibung der Tätigkeiten"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "derweg5",
     "typ": "sortieren",
     "titel": "In welche Rubrik gehört der Eintrag?",
     "minuten": 4,
     "anleitung": "In welche Rubrik gehört der Eintrag?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Berufserfahrung"
      },
      {
       "k": "1",
       "t": "Ausbildung"
      },
      {
       "k": "2",
       "t": "Weiterbildung"
      },
      {
       "k": "3",
       "t": "Sprachen"
      }
     ],
     "items": [
      {
       "t": "Verkäuferin, Modehaus Lind, 04/2020–09/2023",
       "k": "0"
      },
      {
       "t": "Aushilfe im Café Hafenblick, 2019",
       "k": "0"
      },
      {
       "t": "Abitur, 2014",
       "k": "1"
      },
      {
       "t": "Bachelor Informatik, 2015–2019",
       "k": "1"
      },
      {
       "t": "Excel-Kurs für Fortgeschrittene, Volkshochschule",
       "k": "2"
      },
      {
       "t": "Seminar „Kundenkommunikation“, 2 Tage",
       "k": "2"
      },
      {
       "t": "Englisch – C1",
       "k": "3"
      },
      {
       "t": "Arabisch – Muttersprache",
       "k": "3"
      }
     ]
    },
    {
     "id": "derweg6",
     "typ": "wahl",
     "titel": "Grammatik: um … zu · ohne … zu · (an)statt … zu",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Die Arbeit ist ___ anstrengend, ___ sie macht mir sehr viel Spaß.",
       "o": [
        "zwar … aber",
        "weder … noch",
        "je … desto",
        "sowohl … als auch"
       ]
      },
      {
       "f": "Ich habe ___ eine Einladung ___ eine Absage bekommen – einfach gar nichts.",
       "o": [
        "weder … noch",
        "sowohl … als auch",
        "entweder … oder",
        "nicht nur … sondern auch"
       ]
      },
      {
       "f": "Sie können sich ___ per E-Mail ___ über unser Online-Formular bewerben – wählen Sie einen Weg.",
       "o": [
        "entweder … oder",
        "weder … noch",
        "je … desto",
        "zwar … aber"
       ]
      },
      {
       "f": "Die neue Stelle bietet ___ ein besseres Gehalt, ___ auch mehr Urlaub.",
       "o": [
        "nicht nur … sondern",
        "je … desto",
        "weder … noch",
        "entweder … oder"
       ]
      },
      {
       "f": "Weder mein Bruder noch ich ___ bisher einen Ausbildungsplatz gefunden.",
       "o": [
        "haben",
        "hat",
        "habe",
        "hast"
       ]
      },
      {
       "f": "„Die Firma bietet gute Weiterbildungen. Sie zahlt auch ein gutes Gehalt.“ – Welcher Satz ist richtig?",
       "o": [
        "Die Firma bietet nicht nur gute Weiterbildungen, sondern zahlt auch ein gutes Gehalt.",
        "Die Firma bietet nicht nur gute Weiterbildungen, aber zahlt auch ein gutes Gehalt.",
        "Die Firma bietet weder gute Weiterbildungen, noch zahlt sie ein gutes Gehalt.",
        "Die Firma bietet nicht nur gute Weiterbildungen, sondern auch zahlt ein gutes Gehalt."
       ]
      },
      {
       "f": "„Für die Stelle braucht man keinen Führerschein. Man braucht auch keine Berufserfahrung.“ – Welcher Satz ist richtig?",
       "o": [
        "Für die Stelle braucht man weder einen Führerschein noch Berufserfahrung.",
        "Für die Stelle braucht man weder keinen Führerschein noch keine Berufserfahrung.",
        "Für die Stelle braucht man sowohl einen Führerschein als auch Berufserfahrung.",
        "Für die Stelle braucht man entweder einen Führerschein noch Berufserfahrung."
       ]
      }
     ]
    },
    {
     "id": "derweg7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Anstatt",
        "nur",
        "in der Schule",
        "zu sitzen",
        "lernt",
        "man",
        "im Betrieb",
        "die Praxis kennen"
       ],
       "a": [
        "Anstatt nur in der Schule zu sitzen lernt man im Betrieb die Praxis kennen"
       ],
       "p": "."
      },
      {
       "w": [
        "ich mache eine duale Ausbildung",
        "um",
        "Geld",
        "zu verdienen",
        "und",
        "Praxis",
        "zu sammeln"
       ],
       "a": [
        "ich mache eine duale Ausbildung um Geld zu verdienen und Praxis zu sammeln"
       ],
       "p": "."
      },
      {
       "w": [
        "statt",
        "mich",
        "nur online",
        "zu bewerben",
        "bin",
        "ich",
        "persönlich",
        "vorbeigegangen"
       ],
       "a": [
        "statt mich nur online zu bewerben bin ich persönlich vorbeigegangen"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "ankomm1",
   "sitzung": 1,
   "icon": "🏢",
   "titel": "L3 · Ankommen im Betrieb",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Über Aufgaben sprechen",
     "html": "<ul><li>Ich bin <b>für</b> … verantwortlich / zuständig. · Zu meinen Aufgaben <b>gehört</b> … · Mein Aufgabengebiet <b>umfasst</b> …</li><li>Nachfragen: <b>Wende ich mich an Sie, wenn</b> …? · Habe ich Sie richtig verstanden, dass …?</li><li>Abteilungen: Personalabteilung · Buchhaltung · Controlling · Vertrieb · Marketing · Kundenservice · IT · Produktion · Lager · Logistik · Rechtsabteilung · Forschung und Entwicklung · Geschäftsleitung</li></ul>"
    },
    {
     "titel": "Der erste Arbeitstag",
     "html": "<ul><li><b>Steuer-ID</b> (Lohnsteuer) · <b>Sozialversicherungsnummer</b> (Rente usw.) · <b>Krankenkasse</b> · <b>Bankverbindung/IBAN</b> (Gehalt) · manchmal <b>Führungszeugnis</b></li><li>Krank? Den Arbeitgeber <b>sofort</b> informieren. Die Arbeitsunfähigkeitsbescheinigung braucht man spätestens ab dem 4. Tag – manche Firmen wollen sie früher.</li><li>Pause: bei mehr als 6 Stunden Arbeit mindestens 30 Minuten, bei mehr als 9 Stunden 45 Minuten.</li><li>Urlaub: gesetzlich mindestens 20 Tage bei einer Fünf-Tage-Woche; viele Firmen geben mehr.</li></ul>"
    },
    {
     "titel": "Vergleichssätze",
     "html": "<ul><li><b>Gleichheit:</b> so / genauso + Grundform + <b>wie</b> – Die Arbeit ist genauso spannend, <b>wie</b> ich gedacht habe.</li><li><b>Ungleichheit:</b> Komparativ + <b>als</b> – Er verdient mehr, <b>als</b> er vorher verdient hat.</li><li>Nach <b>anders</b>, <b>etwas anderes</b>, <b>nichts anderes</b> steht <b>als</b>.</li><li>Im Vergleichssatz steht das Verb <b>am Ende</b>.</li><li><b>je</b> + Komparativ (Nebensatz, Verb am Ende), <b>desto/umso</b> + Komparativ + Verb (Hauptsatz): Je besser Sie das Team kennen, desto wohler fühlen Sie sich.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "ankomm1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Welche Abteilung macht was?",
     "items": [
      {
       "f": "das Controlling → ?",
       "o": [
        "plant Budgets und prüft die Wirtschaftlichkeit",
        "nimmt Waren an und bewahrt sie auf",
        "trifft die wichtigsten Entscheidungen",
        "vertritt die Interessen der Beschäftigten"
       ]
      },
      {
       "f": "die Logistik → ?",
       "o": [
        "organisiert Transporte und Lieferungen",
        "nimmt Waren an und bewahrt sie auf",
        "trifft die wichtigsten Entscheidungen",
        "entwickelt neue Produkte"
       ]
      },
      {
       "f": "das Lager → ?",
       "o": [
        "nimmt Waren an und bewahrt sie auf",
        "plant Budgets und prüft die Wirtschaftlichkeit",
        "entwickelt neue Produkte",
        "organisiert Transporte und Lieferungen"
       ]
      },
      {
       "f": "Forschung und Entwicklung → ?",
       "o": [
        "entwickelt neue Produkte",
        "plant Budgets und prüft die Wirtschaftlichkeit",
        "nimmt Waren an und bewahrt sie auf",
        "organisiert Transporte und Lieferungen"
       ]
      },
      {
       "f": "die Geschäftsleitung → ?",
       "o": [
        "trifft die wichtigsten Entscheidungen",
        "entwickelt neue Produkte",
        "plant Budgets und prüft die Wirtschaftlichkeit",
        "nimmt Waren an und bewahrt sie auf"
       ]
      },
      {
       "f": "der Betriebsrat → ?",
       "o": [
        "vertritt die Interessen der Beschäftigten",
        "trifft die wichtigsten Entscheidungen",
        "organisiert Transporte und Lieferungen",
        "entwickelt neue Produkte"
       ]
      }
     ]
    },
    {
     "id": "ankomm2",
     "typ": "sortieren",
     "titel": "Herr Sommer ist neu in der Firma. Als oder wie?",
     "minuten": 4,
     "anleitung": "Herr Sommer ist neu in der Firma. Als oder wie?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "als"
      },
      {
       "k": "1",
       "t": "wie"
      }
     ],
     "items": [
      {
       "t": "Er verdient mehr, ___ er vorher verdient hat.",
       "k": "0"
      },
      {
       "t": "Die Kollegen sind genauso nett, ___ die Chefin sie beschrieben hat.",
       "k": "1"
      },
      {
       "t": "Die Arbeit ist anders, ___ er erwartet hat.",
       "k": "0"
      },
      {
       "t": "Er hat so viele Urlaubstage, ___ es im Vertrag steht.",
       "k": "1"
      },
      {
       "t": "Die Pausen sind länger, ___ er es aus seiner alten Firma kennt.",
       "k": "0"
      },
      {
       "t": "Das Büro ist nicht so groß, ___ er gedacht hat.",
       "k": "1"
      },
      {
       "t": "Die Kantine ist besser, ___ alle sagen.",
       "k": "0"
      },
      {
       "t": "Der Weg zur Arbeit dauert genauso lange, ___ er geplant hatte.",
       "k": "1"
      }
     ]
    },
    {
     "id": "ankomm3",
     "typ": "wahl",
     "titel": "Grammatik: Über Aufgaben sprechen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ich bin verantwortlich ___ die technische Ausstattung.",
       "o": [
        "für",
        "um",
        "über",
        "an"
       ]
      },
      {
       "f": "Zu meinen Aufgaben ___ die Prüfung von Verträgen.",
       "o": [
        "gehört",
        "gehören",
        "gehöre",
        "hört"
       ]
      },
      {
       "f": "Mein Aufgabengebiet ___ die Planung aller Lieferungen.",
       "o": [
        "umfasst",
        "umfassen",
        "fasst um",
        "umgefasst"
       ]
      },
      {
       "f": "Sie möchten wissen, ob Frau Aydın bei Computerproblemen die richtige Ansprechpartnerin ist. Was fragen Sie?",
       "o": [
        "Wende ich mich an Sie, wenn mein Computer nicht funktioniert?",
        "Wenden Sie sich bitte an mich!",
        "Bin ich für die Computer verantwortlich?",
        "Zu meinen Aufgaben gehört der Computer."
       ]
      },
      {
       "f": "Welche Notiz zum Gespräch ist am übersichtlichsten?",
       "o": [
        "Chipkarte → morgens + abends · Pause 30 Min. (automatisch)",
        "Ich muss mit einer Chipkarte morgens und abends meine Arbeitszeit erfassen und die Pause wird automatisch abgezogen.",
        "die Chipkarte, der Morgen, der Abend, die Pause",
        "Karte??? Pause???"
       ]
      },
      {
       "f": "Die Bescheinigung vom Arzt, dass man krank ist und nicht arbeiten kann, heißt …",
       "o": [
        "Arbeitsunfähigkeitsbescheinigung.",
        "Arbeitsbescheinigung.",
        "Krankenversicherungskarte.",
        "Führungszeugnis."
       ]
      },
      {
       "f": "Wer mehr als sechs Stunden arbeitet, muss laut Gesetz mindestens ___ Pause machen.",
       "o": [
        "30 Minuten",
        "10 Minuten",
        "eine Stunde",
        "zwei Stunden"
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
        "Für Fragen zum Urlaub",
        "ist",
        "bei uns",
        "die Personalabteilung",
        "zuständig"
       ],
       "a": [
        "Für Fragen zum Urlaub ist bei uns die Personalabteilung zuständig"
       ],
       "p": "."
      },
      {
       "w": [
        "Halten Sie",
        "die Chipkarte",
        "morgens und abends",
        "an das Gerät",
        "neben der Tür"
       ],
       "a": [
        "Halten Sie die Chipkarte morgens und abends an das Gerät neben der Tür"
       ],
       "p": "."
      },
      {
       "w": [
        "in der neuen Firma",
        "verdient",
        "Herr Sommer",
        "mehr",
        "als",
        "er",
        "vorher",
        "verdient hat"
       ],
       "a": [
        "in der neuen Firma verdient Herr Sommer mehr als er vorher verdient hat"
       ],
       "p": "."
      },
      {
       "w": [
        "die Kolleginnen sind",
        "genauso freundlich",
        "wie",
        "die Chefin",
        "sie",
        "beschrieben hat"
       ],
       "a": [
        "die Kolleginnen sind genauso freundlich wie die Chefin sie beschrieben hat"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "ankomm5",
     "typ": "sortieren",
     "titel": "Was drückt man damit aus?",
     "minuten": 4,
     "anleitung": "Was drückt man damit aus?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Verstehen"
      },
      {
       "k": "1",
       "t": "Nichtverstehen"
      },
      {
       "k": "2",
       "t": "Nachfragen"
      }
     ],
     "items": [
      {
       "t": "Ah ja, das ist klar.",
       "k": "0"
      },
      {
       "t": "Ach so, ich verstehe.",
       "k": "0"
      },
      {
       "t": "Ja, das kenne ich auch so.",
       "k": "0"
      },
      {
       "t": "Entschuldigung, das habe ich nicht ganz verstanden.",
       "k": "1"
      },
      {
       "t": "Mir ist nicht ganz klar, wie das funktioniert.",
       "k": "1"
      },
      {
       "t": "Unklar ist mir noch Folgendes: …",
       "k": "1"
      },
      {
       "t": "Habe ich richtig verstanden, dass …?",
       "k": "2"
      },
      {
       "t": "Könnten Sie das noch einmal wiederholen?",
       "k": "2"
      }
     ]
    },
    {
     "id": "ankomm6",
     "typ": "wahl",
     "titel": "Grammatik: Der erste Arbeitstag",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Bei einer Fünf-Tage-Woche hat man in Deutschland gesetzlich mindestens ___ Urlaubstage im Jahr.",
       "o": [
        "20",
        "10",
        "15",
        "35"
       ]
      },
      {
       "f": "Die neue Software ist viel ___, als wir gedacht haben.",
       "o": [
        "einfacher",
        "einfach",
        "am einfachsten",
        "so einfach"
       ]
      },
      {
       "f": "Die Einarbeitung war nicht so ___, wie ich befürchtet hatte.",
       "o": [
        "schwierig",
        "schwieriger",
        "am schwierigsten",
        "schwierigste"
       ]
      },
      {
       "f": "Heute hat sie länger gearbeitet, ___ sie wollte.",
       "o": [
        "als",
        "wie",
        "wenn",
        "dass"
       ]
      },
      {
       "f": "Welcher Satz ist richtig?",
       "o": [
        "Je mehr ich übe, desto sicherer werde ich.",
        "Je mehr ich übe, desto ich werde sicherer.",
        "Je ich mehr übe, desto sicherer werde ich.",
        "Je mehr übe ich, desto sicherer werde ich."
       ]
      },
      {
       "f": "Eine Kollegin erklärt Ihnen die Parkregeln. Sie sind nicht sicher, ob Sie alles richtig verstanden haben. Was sagen Sie?",
       "o": [
        "Habe ich richtig verstanden, dass ich den Ausweis ins Auto legen muss?",
        "Das habe ich mir schon gedacht.",
        "Ja, das kenne ich auch so.",
        "Ach so, alles klar."
       ]
      },
      {
       "f": "Welche Nummer wählt man in Deutschland bei einem medizinischen Notfall oder Feuer?",
       "o": [
        "112",
        "110",
        "115",
        "911"
       ]
      }
     ]
    },
    {
     "id": "ankomm7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "je offener Sie sind",
        "desto schneller",
        "lernen",
        "Sie",
        "die Kollegen kennen"
       ],
       "a": [
        "je offener Sie sind desto schneller lernen Sie die Kollegen kennen"
       ],
       "p": "."
      },
      {
       "w": [
        "Beim Small Talk",
        "über Politik",
        "zu sprechen",
        "sollte",
        "man",
        "vermeiden"
       ],
       "a": [
        "Beim Small Talk über Politik zu sprechen sollte man vermeiden"
       ],
       "p": "."
      },
      {
       "w": [
        "dass",
        "man",
        "im Gespräch",
        "positiv",
        "bleibt",
        "ist",
        "wichtig"
       ],
       "a": [
        "dass man im Gespräch positiv bleibt ist wichtig"
       ],
       "p": "."
      },
      {
       "w": [
        "je genauer",
        "Sie die Regeln kennen",
        "desto sicherer",
        "arbeiten",
        "Sie"
       ],
       "a": [
        "je genauer Sie die Regeln kennen desto sicherer arbeiten Sie"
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
       "f": "Ich ___ meine Zeugnisse von einer vereidigten Übersetzerin übersetzen.",
       "o": [
        "lasse",
        "lässt",
        "habe",
        "werde gelassen"
       ]
      },
      {
       "f": "Sie möchten sich zu einem Seminar anmelden. Welcher Betreff passt am besten?",
       "o": [
        "Anmeldung zum Seminar „Bewerbungstraining“ am 12. März",
        "Hallo!!!",
        "Frage",
        "Ich bin Samira und möchte etwas fragen"
       ]
      },
      {
       "f": "Die Arbeit ist ___ anstrengend, ___ sie macht mir sehr viel Spaß.",
       "o": [
        "zwar … aber",
        "weder … noch",
        "je … desto",
        "sowohl … als auch"
       ]
      },
      {
       "f": "Weder mein Bruder noch ich ___ bisher einen Ausbildungsplatz gefunden.",
       "o": [
        "haben",
        "hat",
        "habe",
        "hast"
       ]
      },
      {
       "f": "Wer jeden Tag zwischen Wohnort und Arbeitsort hin- und herfährt, ___.",
       "o": [
        "pendelt",
        "zieht um",
        "wandert aus",
        "reist ab"
       ]
      },
      {
       "f": "„Einen Termin ausmachen“ bedeutet …",
       "o": [
        "einen Termin vereinbaren.",
        "einen Termin absagen.",
        "einen Termin vergessen.",
        "einen Termin beenden."
       ]
      },
      {
       "f": "Um als Lehrerin arbeiten zu dürfen, braucht sie die ___ ihres Abschlusses.",
       "o": [
        "Anerkennung",
        "Erkennung",
        "Bekennung",
        "Kenntnis"
       ]
      },
      {
       "f": "Nach drei Monaten bekam er den ___ über die Gleichwertigkeit seiner Ausbildung.",
       "o": [
        "Bescheid",
        "Beschluss",
        "Bestand",
        "Befund"
       ]
      },
      {
       "f": "Eine Kollegin erklärt Ihnen die Parkregeln. Sie sind nicht sicher, ob Sie alles richtig verstanden haben. Was sagen Sie?",
       "o": [
        "Habe ich richtig verstanden, dass ich den Ausweis ins Auto legen muss?",
        "Das habe ich mir schon gedacht.",
        "Ja, das kenne ich auch so.",
        "Ach so, alles klar."
       ]
      },
      {
       "f": "Anschreiben, Lebenslauf und Zeugnisse zusammen nennt man …",
       "o": [
        "die Bewerbungsunterlagen.",
        "die Bewerbungsfrist.",
        "den Bewerbungsweg.",
        "das Bewerbungsgespräch."
       ]
      },
      {
       "f": "Sie möchten einen Termin verschieben. Was ist höflich?",
       "o": [
        "Wäre es möglich, den Termin auf Donnerstag zu verlegen?",
        "Ich komme am Mittwoch nicht. Tschüss.",
        "Der Termin passt mir nicht, machen Sie einen neuen.",
        "Mittwoch geht nicht, Donnerstag!"
       ]
      },
      {
       "f": "Was ist der Unterschied zwischen Dolmetscher und Übersetzer?",
       "o": [
        "Ein Dolmetscher überträgt mündlich, ein Übersetzer schriftlich.",
        "Ein Dolmetscher überträgt schriftlich, ein Übersetzer mündlich.",
        "Es gibt keinen Unterschied.",
        "Ein Dolmetscher arbeitet nur vor Gericht."
       ]
      },
      {
       "f": "Sie können sich ___ per E-Mail ___ über unser Online-Formular bewerben – wählen Sie einen Weg.",
       "o": [
        "entweder … oder",
        "weder … noch",
        "je … desto",
        "zwar … aber"
       ]
      },
      {
       "f": "Wie heißt die Merkformel für die Reihenfolge der Angaben im Mittelfeld?",
       "o": [
        "te – ka – mo – lo",
        "lo – mo – ka – te",
        "ka – te – lo – mo",
        "te – lo – ka – mo"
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
     "karten": [K("Pendeln oder umziehen?", "Du hast eine Stelle 80 km entfernt bekommen. Erkläre deiner Partnerin/deinem Partner, warum du umziehen möchtest.", ["Einerseits …, andererseits …", "Für einen Umzug spricht, dass …", "Ich hätte dann mehr Zeit für …"], "Du möchtest lieber, dass ihr nicht umzieht. Nenne Gegenargumente und einen Kompromiss.", ["Ich finde es wichtig, dass …", "Wäre es nicht besser, …?", "Wie wäre es, wenn du …?"]),
K("Anfrage bei der Agentur für Arbeit", "Du möchtest wissen, wie dein Abschluss anerkannt wird. Stell Fragen bei der Beratung.", ["Ich würde gern wissen, ob …", "Welche Unterlagen brauche ich?", "Wie lange dauert …?"], "Du bist Berater/in. Erkläre die nächsten Schritte.", ["Zuerst müssen Sie …", "Dafür brauchen Sie …", "Das dauert ungefähr …"]),
K("Small Talk am ersten Arbeitstag", "Du bist neu. Begrüße eine Kollegin in der Kaffeeküche und mach Small Talk.", ["Hallo, ich bin neu hier …", "Wie lange arbeiten Sie schon hier?", "Ist es hier immer so …?"], "Du arbeitest schon lange hier. Gib Tipps zu Regeln im Betrieb.", ["Willkommen!", "Hier ist es üblich, dass …", "Am besten fragst du …"])]
    },
    {
     "id": "sp1c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 8,
     "items": [
      {
       "f": "„Die Firma bietet gute Weiterbildungen. Sie zahlt auch ein gutes Gehalt.“ – Welcher Satz ist richtig?",
       "o": [
        "Die Firma bietet nicht nur gute Weiterbildungen, sondern zahlt auch ein gutes Gehalt.",
        "Die Firma bietet nicht nur gute Weiterbildungen, aber zahlt auch ein gutes Gehalt.",
        "Die Firma bietet weder gute Weiterbildungen, noch zahlt sie ein gutes Gehalt.",
        "Die Firma bietet nicht nur gute Weiterbildungen, sondern auch zahlt ein gutes Gehalt."
       ]
      },
      {
       "f": "Sie haben den Namen der Mitarbeiterin nicht verstanden. Was sagen Sie?",
       "o": [
        "Entschuldigung, könnten Sie Ihren Namen bitte buchstabieren?",
        "Wie bitte? Sprechen Sie doch deutlich!",
        "Ihr Name ist nicht so wichtig.",
        "Das hat mir sehr geholfen."
       ]
      },
      {
       "f": "„Ich habe eine Zusage bekommen und fange nächsten Montag an.“ – „Glückwunsch! Dann wünsche ich Ihnen ___ für den neuen Job.“",
       "o": [
        "viel Erfolg",
        "gute Besserung",
        "guten Appetit",
        "herzliches Beileid"
       ]
      },
      {
       "f": "„Es ist wichtig, dass man Small Talk übt.“ – Der dass-Satz steht jetzt auf Position 1:",
       "o": [
        "Dass man Small Talk übt, ist wichtig.",
        "Dass man Small Talk übt, ist es wichtig.",
        "Dass man Small Talk übt, es ist wichtig.",
        "Es dass man Small Talk übt, ist wichtig."
       ]
      },
      {
       "f": "„Für die Stelle braucht man keinen Führerschein. Man braucht auch keine Berufserfahrung.“ – Welcher Satz ist richtig?",
       "o": [
        "Für die Stelle braucht man weder einen Führerschein noch Berufserfahrung.",
        "Für die Stelle braucht man weder keinen Führerschein noch keine Berufserfahrung.",
        "Für die Stelle braucht man sowohl einen Führerschein als auch Berufserfahrung.",
        "Für die Stelle braucht man entweder einen Führerschein noch Berufserfahrung."
       ]
      },
      {
       "f": "Ich habe ___ eine Einladung ___ eine Absage bekommen – einfach gar nichts.",
       "o": [
        "weder … noch",
        "sowohl … als auch",
        "entweder … oder",
        "nicht nur … sondern auch"
       ]
      },
      {
       "f": "Er hat eine Zusage bekommen. Das heißt …",
       "o": [
        "er bekommt die Stelle.",
        "er bekommt die Stelle nicht.",
        "er muss noch einmal anrufen.",
        "er hat einen neuen Termin."
       ]
      },
      {
       "f": "___ mehr Bewerbungen ich schrieb, ___ besser wurden meine Anschreiben.",
       "o": [
        "Je … desto",
        "Sowohl … als auch",
        "Zwar … aber",
        "Entweder … oder"
       ]
      },
      {
       "f": "Mein Aufgabengebiet ___ die Planung aller Lieferungen.",
       "o": [
        "umfasst",
        "umfassen",
        "fasst um",
        "umgefasst"
       ]
      },
      {
       "f": "Welcher Satz ist richtig?",
       "o": [
        "Je mehr ich übe, desto sicherer werde ich.",
        "Je mehr ich übe, desto ich werde sicherer.",
        "Je ich mehr übe, desto sicherer werde ich.",
        "Je mehr übe ich, desto sicherer werde ich."
       ]
      },
      {
       "f": "Anerkennung + Verfahren = ?",
       "o": [
        "das Anerkennungsverfahren",
        "die Anerkennungsverfahren",
        "das Anerkennungverfahren",
        "der Anerkennungsverfahren"
       ]
      },
      {
       "f": "Welche Notiz zum Gespräch ist am übersichtlichsten?",
       "o": [
        "Chipkarte → morgens + abends · Pause 30 Min. (automatisch)",
        "Ich muss mit einer Chipkarte morgens und abends meine Arbeitszeit erfassen und die Pause wird automatisch abgezogen.",
        "die Chipkarte, der Morgen, der Abend, die Pause",
        "Karte??? Pause???"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "zusamm2",
   "sitzung": 2,
   "icon": "🤝",
   "titel": "L4 · Zusammenarbeit im Team",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Relativsätze mit wer",
     "html": "<ul><li>Relativsätze mit <b>wer</b> beschreiben eine <b>unbestimmte Person</b> näher: Wer … = jeder, der …</li><li>Der <b>Nebensatz</b> beginnt mit <b>wer / wen / wem</b>, der <b>Hauptsatz</b> mit <b>der / den / dem</b>.</li><li>Den <b>Kasus</b> bestimmt das Verb im jeweiligen Satz: <b>Wem</b> etwas nicht klar ist (unklar sein + Dativ), <b>der</b> (fragen + Nom.) sollte nachfragen.</li><li>Sind beide Pronomen im <b>gleichen Kasus</b> (meist wer – der), kann <b>der</b> entfallen: Wer zu spät kommt, (der) entschuldigt sich.</li><li>Verb im wer-Satz am <b>Ende</b>, im Hauptsatz steht das Verb direkt nach dem Komma: Wer …, <b>der kann</b> …</li></ul>"
    },
    {
     "titel": "Effektive Besprechungen",
     "html": "<ul><li><b>Vorher:</b> Tagesordnung festlegen, Ziele und Zeit pro Punkt planen, Unterlagen vorab verschicken, nur Beteiligte einladen</li><li><b>Währenddessen:</b> pünktlich beginnen und enden, ausreden lassen, sachlich bleiben, Handy weg</li><li><b>Online:</b> Mikrofon stumm schalten, ruhiger Hintergrund, Kamera auf Augenhöhe</li><li><b>Danach:</b> Ergebnisse und nächste Schritte notieren, Protokoll an alle verschicken</li></ul>"
    },
    {
     "titel": "Konfliktgespräche führen",
     "html": "<ul><li><b>Problem ansprechen:</b> Können wir mal kurz unter vier Augen reden? · Mir ist aufgefallen, dass … · Es ist ein paar Mal vorgekommen, dass …</li><li><b>Auswirkungen erklären:</b> Für mich ist das unangenehm, weil … · Das Problem ist, dass …</li><li><b>Verhalten erklären / sich entschuldigen:</b> Das tut mir leid. · Ich wusste nicht, dass … · Ich kann gut nachvollziehen, dass …</li><li><b>Lösungen vorschlagen:</b> Was halten Sie davon, wenn …? · Wie wäre es, wenn …? · Ich würde mir wünschen, dass …</li><li><b>Ich-Botschaften</b> statt Vorwürfe: „Ich bin verunsichert, wenn …“ statt „Du machst immer …“</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "zusamm1",
     "typ": "wahl",
     "titel": "Wortschatz: Nomen-Verb-Verbindungen",
     "minuten": 3,
     "anleitung": "Welches Verb passt zum Nomen?",
     "items": [
      {
       "f": "eine Entscheidung → ?",
       "o": [
        "treffen",
        "stellen",
        "nehmen",
        "machen"
       ]
      },
      {
       "f": "sich Sorgen → ?",
       "o": [
        "machen",
        "treffen",
        "stellen",
        "üben"
       ]
      },
      {
       "f": "eine Frage → ?",
       "o": [
        "stellen",
        "nehmen",
        "haben",
        "üben"
       ]
      },
      {
       "f": "Verspätung → ?",
       "o": [
        "haben",
        "stellen",
        "treffen",
        "machen"
       ]
      },
      {
       "f": "Rücksicht → ?",
       "o": [
        "nehmen",
        "machen",
        "stellen",
        "treffen"
       ]
      },
      {
       "f": "Kritik → ?",
       "o": [
        "üben",
        "stellen",
        "nehmen",
        "haben"
       ]
      }
     ]
    },
    {
     "id": "zusamm2",
     "typ": "sortieren",
     "titel": "Wann ist dieser Tipp wichtig?",
     "minuten": 4,
     "anleitung": "Wann ist dieser Tipp wichtig?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "vor dem Meeting"
      },
      {
       "k": "1",
       "t": "während des Meetings"
      },
      {
       "k": "2",
       "t": "nach dem Meeting"
      }
     ],
     "items": [
      {
       "t": "eine Tagesordnung festlegen",
       "k": "0"
      },
      {
       "t": "Unterlagen an alle verschicken",
       "k": "0"
      },
      {
       "t": "die richtigen Personen einladen",
       "k": "0"
      },
      {
       "t": "andere ausreden lassen",
       "k": "1"
      },
      {
       "t": "das Handy weglegen",
       "k": "1"
      },
      {
       "t": "Ergebnisse für alle sichtbar notieren",
       "k": "1"
      },
      {
       "t": "das Protokoll an alle schicken",
       "k": "2"
      },
      {
       "t": "die vereinbarten Aufgaben erledigen",
       "k": "2"
      }
     ]
    },
    {
     "id": "zusamm3",
     "typ": "wahl",
     "titel": "Grammatik: Relativsätze mit wer",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Die Liste der Themen, über die in einer Besprechung gesprochen wird, heißt …",
       "o": [
        "Tagesordnung.",
        "Protokoll.",
        "Einladung.",
        "Zeitplan."
       ]
      },
      {
       "f": "Im Meeting wird sachlich diskutiert. Das heißt …",
       "o": [
        "man bleibt beim Thema und wird nicht persönlich.",
        "man spricht nur über Sachen.",
        "man diskutiert sehr laut.",
        "man darf keine Meinung haben."
       ]
      },
      {
       "f": "Wer das Meeting organisiert, ___ legt vorab eine Tagesordnung fest.",
       "o": [
        "der",
        "den",
        "dem",
        "wer"
       ]
      },
      {
       "f": "___ Themen nicht betreffen, dem nutzt die Teilnahme nicht.",
       "o": [
        "Wen",
        "Wer",
        "Wem",
        "Den"
       ]
      },
      {
       "f": "___ etwas nicht klar ist, der kann gezielt nachfragen.",
       "o": [
        "Wem",
        "Wer",
        "Wen",
        "Dem"
       ]
      },
      {
       "f": "Wer zu spät kommt, ___ fehlen wichtige Informationen.",
       "o": [
        "dem",
        "der",
        "den",
        "wem"
       ]
      },
      {
       "f": "Wer im Meeting ständig unterbricht, ___ nimmt bald niemand mehr ernst.",
       "o": [
        "den",
        "der",
        "dem",
        "wen"
       ]
      }
     ]
    },
    {
     "id": "zusamm4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "die Unterlagen",
        "werden",
        "vor dem Termin",
        "an alle Teilnehmenden",
        "verschickt"
       ],
       "a": [
        "die Unterlagen werden vor dem Termin an alle Teilnehmenden verschickt"
       ],
       "p": "."
      },
      {
       "w": [
        "wer",
        "rechtzeitig",
        "informiert wurde",
        "der",
        "kann sich",
        "gut vorbereiten"
       ],
       "a": [
        "wer rechtzeitig informiert wurde der kann sich gut vorbereiten"
       ],
       "p": "."
      },
      {
       "w": [
        "Wem",
        "eine Aufgabe",
        "übertragen wurde",
        "der",
        "findet",
        "alle Fristen",
        "im Protokoll"
       ],
       "a": [
        "Wem eine Aufgabe übertragen wurde der findet alle Fristen im Protokoll"
       ],
       "p": "."
      },
      {
       "w": [
        "Mir",
        "ist aufgefallen",
        "dass",
        "die Übergaben",
        "in letzter Zeit",
        "oft",
        "zu kurz",
        "sind"
       ],
       "a": [
        "Mir ist aufgefallen dass die Übergaben in letzter Zeit oft zu kurz sind"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "zusamm5",
     "typ": "sortieren",
     "titel": "Professionell in Videokonferenzen?",
     "minuten": 4,
     "anleitung": "Professionell in Videokonferenzen?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "professionell"
      },
      {
       "k": "1",
       "t": "unprofessionell"
      }
     ],
     "items": [
      {
       "t": "Ich schalte das Mikrofon stumm, wenn ich nicht spreche.",
       "k": "0"
      },
      {
       "t": "Im Hintergrund läuft der Fernseher.",
       "k": "1"
      },
      {
       "t": "Die Kamera ist auf Augenhöhe.",
       "k": "0"
      },
      {
       "t": "Ich esse während der Konferenz mein Mittagessen.",
       "k": "1"
      },
      {
       "t": "Ich sitze an einem aufgeräumten Platz.",
       "k": "0"
      },
      {
       "t": "Ich schreibe nebenbei private Nachrichten.",
       "k": "1"
      }
     ]
    },
    {
     "id": "zusamm6",
     "typ": "wahl",
     "titel": "Grammatik: Effektive Besprechungen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Jeder, der an einem Projekt beteiligt ist, sollte zum Meeting kommen.“ – Mit wer:",
       "o": [
        "Wer an einem Projekt beteiligt ist, sollte zum Meeting kommen.",
        "Wer ist an einem Projekt beteiligt, sollte zum Meeting kommen.",
        "Wem an einem Projekt beteiligt ist, sollte zum Meeting kommen.",
        "Wer an einem Projekt beteiligt ist, der zum Meeting kommen sollte."
       ]
      },
      {
       "f": "Welcher Satz ist eine Ich-Botschaft?",
       "o": [
        "Ich bin unsicher, wenn ich die Informationen erst kurz vorher bekomme.",
        "Du informierst mich immer zu spät!",
        "Sie machen das ständig falsch.",
        "Typisch, dass das wieder passiert."
       ]
      },
      {
       "f": "Eine Kollegin gibt einen Fehler zu und sagt „Entschuldigung“. Was ist eine konstruktive Reaktion?",
       "o": [
        "Danke, Entschuldigung angenommen. Wie lösen wir das jetzt?",
        "Das hätte ich mir denken können.",
        "Das sage ich dem Chef.",
        "Egal, ich mache das ab jetzt allein."
       ]
      },
      {
       "f": "„Wir haben uns in der Mitte getroffen.“ Das bedeutet: Wir haben …",
       "o": [
        "einen Kompromiss gefunden.",
        "uns im Flur getroffen.",
        "uns gestritten.",
        "das Problem ignoriert."
       ]
      },
      {
       "f": "„Die Leitung hat gestern eine Entscheidung getroffen.“ – Mit Verb:",
       "o": [
        "Die Leitung hat gestern entschieden.",
        "Die Leitung hat gestern getroffen.",
        "Die Leitung hat sich gestern entschieden getroffen.",
        "Die Leitung hat gestern eine Entscheidung."
       ]
      },
      {
       "f": "„Wir stehen diese Woche sehr unter Druck.“ Das bedeutet:",
       "o": [
        "Wir sind diese Woche sehr gestresst.",
        "Wir drücken diese Woche viel.",
        "Wir stehen diese Woche oft.",
        "Wir haben diese Woche frei."
       ]
      },
      {
       "f": "Was steht in einem Ergebnisprotokoll?",
       "o": [
        "nur Ergebnisse, Beschlüsse, Aufgaben und Verantwortliche",
        "jedes Wort, das gesagt wurde",
        "nur die Namen der Teilnehmenden",
        "die persönliche Meinung der Protokollantin"
       ]
      }
     ]
    },
    {
     "id": "zusamm7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "bitte",
        "geben Sie",
        "mir",
        "rechtzeitig",
        "Bescheid",
        "wenn",
        "die Lieferung",
        "kommt"
       ],
       "a": [
        "bitte geben Sie mir rechtzeitig Bescheid wenn die Lieferung kommt"
       ],
       "p": "."
      },
      {
       "w": [
        "Ab Juli",
        "wird",
        "in zwei Schichten",
        "gearbeitet"
       ],
       "a": [
        "Ab Juli wird in zwei Schichten gearbeitet"
       ],
       "p": "."
      },
      {
       "w": [
        "dann",
        "sind",
        "also alle",
        "damit einverstanden",
        "dass",
        "wir",
        "einen DJ",
        "buchen"
       ],
       "a": [
        "dann sind also alle damit einverstanden dass wir einen DJ buchen"
       ],
       "p": "."
      },
      {
       "w": [
        "Wem",
        "eine Frist",
        "unklar ist",
        "der",
        "fragt",
        "am besten",
        "direkt",
        "nach"
       ],
       "a": [
        "Wem eine Frist unklar ist der fragt am besten direkt nach"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "dasunt2",
   "sitzung": 2,
   "icon": "📊",
   "titel": "L5 · Das Unternehmen präsentieren",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Passiv",
     "html": "<ul><li><b>Präsens:</b> werden + Partizip II – Heute <b>werden</b> 2.000 Menschen <b>beschäftigt</b>.</li><li><b>Präteritum:</b> wurde + Partizip II – Die Firma <b>wurde</b> 1921 <b>gegründet</b>.</li><li><b>Perfekt:</b> sein + Partizip II + <b>worden</b> – Es <b>sind</b> viele Lampen <b>verkauft worden</b>.</li><li><b>mit Modalverb:</b> Modalverb + Partizip II + <b>werden</b> – Es <b>konnten</b> keine Gewinne <b>gemacht werden</b>.</li><li>Wer etwas tut, steht mit <b>von</b> + Dativ: Die Firma wurde <b>von</b> Greta Holm gegründet.</li></ul>"
    },
    {
     "titel": "Ersatzformen für das Passiv",
     "html": "<ul><li><b>man:</b> Man hat die Firma in vier Bereiche aufgeteilt. (= Die Firma ist … aufgeteilt worden.)</li><li><b>sein + zu + Infinitiv:</b> Die Umsätze <b>sind zu steigern</b>. (= müssen / können / sollen gesteigert werden)</li><li><b>sich lassen + Infinitiv:</b> Die Kosten <b>lassen sich senken</b>. (= können gesenkt werden)</li><li><b>-bar / -lich:</b> Das Produkt ist <b>realisierbar</b> / nicht <b>verkäuflich</b>. (= kann (nicht) realisiert / verkauft werden)</li></ul>"
    },
    {
     "titel": "Indefinitpronomen",
     "html": "<ul><li><b>Personen:</b> man · jemand · einer/eine · irgendwer → verneint: niemand · keiner</li><li><b>Dinge:</b> etwas · irgendetwas · eins → verneint: nichts · keins</li><li><b>Orte:</b> irgendwo · irgendwohin · irgendwoher → verneint: nirgendwo / nirgends · nirgendwohin · nirgendwoher</li><li><b>Zeiten:</b> irgendwann → verneint: nie · niemals</li><li><b>jemand:</b> Akk. jemanden · Dat. jemandem · <b>niemand:</b> niemanden · niemandem · <b>irgendwer:</b> irgendwen · irgendwem</li><li><b>man</b> gibt es nur im Nominativ; im Akk. / Dat. nimmt man <b>einen / einem</b>.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "dasunt1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Ausdrücke?",
     "items": [
      {
       "f": "die Unternehmerin → ?",
       "o": [
        "eine Person, der eine Firma gehört",
        "etwas wird plötzlich erfolgreich",
        "das Geld, das eine Firma durch Verkäufe einnimmt",
        "miteinander verbunden sein"
       ]
      },
      {
       "f": "an Plänen festhalten → ?",
       "o": [
        "ein Ziel weiterverfolgen",
        "etwas wird plötzlich erfolgreich",
        "miteinander verbunden sein",
        "eine international tätige große Firma"
       ]
      },
      {
       "f": "der Durchbruch gelingt → ?",
       "o": [
        "etwas wird plötzlich erfolgreich",
        "eine international tätige große Firma",
        "miteinander verbunden sein",
        "ein Ziel weiterverfolgen"
       ]
      },
      {
       "f": "der Weltkonzern → ?",
       "o": [
        "eine international tätige große Firma",
        "das Geld, das eine Firma durch Verkäufe einnimmt",
        "miteinander verbunden sein",
        "etwas wird plötzlich erfolgreich"
       ]
      },
      {
       "f": "vernetzt sein → ?",
       "o": [
        "miteinander verbunden sein",
        "eine Person, der eine Firma gehört",
        "eine international tätige große Firma",
        "das Geld, das eine Firma durch Verkäufe einnimmt"
       ]
      },
      {
       "f": "der Umsatz → ?",
       "o": [
        "das Geld, das eine Firma durch Verkäufe einnimmt",
        "etwas wird plötzlich erfolgreich",
        "ein Ziel weiterverfolgen",
        "miteinander verbunden sein"
       ]
      }
     ]
    },
    {
     "id": "dasunt2",
     "typ": "sortieren",
     "titel": "Welche Überschrift passt zu welcher Information aus dem Port",
     "minuten": 4,
     "anleitung": "Welche Überschrift passt zu welcher Information aus dem Porträt?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Geschichte der Firma"
      },
      {
       "k": "1",
       "t": "die Firma heute"
      },
      {
       "k": "2",
       "t": "Struktur des Konzerns"
      },
      {
       "k": "3",
       "t": "Ziele"
      }
     ],
     "items": [
      {
       "t": "1928 gelang der Durchbruch.",
       "k": "0"
      },
      {
       "t": "Gegründet wurde die Firma in einem Hinterhof.",
       "k": "0"
      },
      {
       "t": "Rund 6.500 Menschen arbeiten für Holm Licht.",
       "k": "1"
      },
      {
       "t": "Der Umsatz liegt bei 1,8 Milliarden Euro.",
       "k": "1"
      },
      {
       "t": "Es gibt die Bereiche Mobility, City und Home.",
       "k": "2"
      },
      {
       "t": "Bis 2030 sollen alle Produkte aus recycelten Materialien sein.",
       "k": "3"
      }
     ]
    },
    {
     "id": "dasunt3",
     "typ": "wahl",
     "titel": "Grammatik: Passiv",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Die Firma ist in der ___ Medizintechnik tätig.",
       "o": [
        "Branche",
        "Brache",
        "Abteilung",
        "Bereichung"
       ]
      },
      {
       "f": "In unserer Firma ___ jedes Jahr neue Produkte entwickelt.",
       "o": [
        "werden",
        "wird",
        "wurden",
        "worden"
       ]
      },
      {
       "f": "Die erste Werkstatt ___ 1921 von Greta Holm eröffnet.",
       "o": [
        "wurde",
        "wird",
        "ist",
        "worden"
       ]
      },
      {
       "f": "Bis heute sind über zehn Millionen Lampen verkauft ___.",
       "o": [
        "worden",
        "geworden",
        "werden",
        "wurden"
       ]
      },
      {
       "f": "In den ersten Jahren konnten kaum Gewinne gemacht ___.",
       "o": [
        "werden",
        "worden",
        "wurden",
        "geworden"
       ]
      },
      {
       "f": "Die Anlage wurde ___ unseren Technikern installiert.",
       "o": [
        "von",
        "durch den",
        "mit",
        "bei"
       ]
      },
      {
       "f": "Aktiv: „Die Firma stellt Leuchten für Büros her.“ – Passiv Präsens:",
       "o": [
        "Leuchten für Büros werden von der Firma hergestellt.",
        "Leuchten für Büros wurden von der Firma hergestellt.",
        "Leuchten für Büros werden von der Firma herstellen.",
        "Leuchten für Büros sind von der Firma hergestellt worden."
       ]
      }
     ]
    },
    {
     "id": "dasunt4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Trotz",
        "der Probleme",
        "hielt",
        "die Gründerin",
        "an ihrer Idee",
        "fest"
       ],
       "a": [
        "Trotz der Probleme hielt die Gründerin an ihrer Idee fest"
       ],
       "p": "."
      },
      {
       "w": [
        "im letzten Jahr",
        "sind",
        "zwei neue Standorte",
        "eröffnet",
        "worden"
       ],
       "a": [
        "im letzten Jahr sind zwei neue Standorte eröffnet worden"
       ],
       "p": "."
      },
      {
       "w": [
        "die Produkte",
        "müssen",
        "regelmäßig",
        "weiterentwickelt",
        "werden"
       ],
       "a": [
        "die Produkte müssen regelmäßig weiterentwickelt werden"
       ],
       "p": "."
      },
      {
       "w": [
        "Nicht alle Projekte",
        "lassen",
        "sich",
        "finanzieren"
       ],
       "a": [
        "Nicht alle Projekte lassen sich finanzieren"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "dasunt5",
     "typ": "sortieren",
     "titel": "In welcher Zeitform steht das Passiv?",
     "minuten": 4,
     "anleitung": "In welcher Zeitform steht das Passiv?",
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
      },
      {
       "k": "3",
       "t": "mit Modalverb"
      }
     ],
     "items": [
      {
       "t": "Heute werden 6.500 Menschen beschäftigt.",
       "k": "0"
      },
      {
       "t": "Die Lampen werden in Lübeck produziert.",
       "k": "0"
      },
      {
       "t": "Die Firma wurde 1921 gegründet.",
       "k": "1"
      },
      {
       "t": "Schon 1928 wurden 30.000 Lampen verkauft.",
       "k": "1"
      },
      {
       "t": "Es sind neue Standorte eröffnet worden.",
       "k": "2"
      },
      {
       "t": "Die Anlage ist letzte Woche installiert worden.",
       "k": "2"
      },
      {
       "t": "Am Anfang konnten keine Gewinne gemacht werden.",
       "k": "3"
      },
      {
       "t": "Die Kosten müssen gesenkt werden.",
       "k": "3"
      }
     ]
    },
    {
     "id": "dasunt6",
     "typ": "wahl",
     "titel": "Grammatik: Ersatzformen für das Passiv",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Aktiv: „Wir haben die Kunden überzeugt.“ – Passiv Perfekt:",
       "o": [
        "Die Kunden sind überzeugt worden.",
        "Die Kunden haben überzeugt worden.",
        "Die Kunden sind überzeugt geworden.",
        "Die Kunden wurden überzeugt worden."
       ]
      },
      {
       "f": "„Die Gewinne können maximiert werden.“ = Die Gewinne ___.",
       "o": [
        "lassen sich maximieren",
        "lassen maximieren",
        "lassen sich maximiert",
        "sind sich zu maximieren"
       ]
      },
      {
       "f": "„Die Unterlagen müssen bis Freitag abgegeben werden.“ = Die Unterlagen sind bis Freitag ___.",
       "o": [
        "abzugeben",
        "zu abgeben",
        "abgegeben zu",
        "abgeben"
       ]
      },
      {
       "f": "„Die Lampe kann recycelt werden.“ = Die Lampe ist ___.",
       "o": [
        "recycelbar",
        "recyclich",
        "recycelt",
        "zu recyceln bar"
       ]
      },
      {
       "f": "„Diesen Text kann man nicht verstehen.“ = Der Text ist ___.",
       "o": [
        "unverständlich",
        "unverstehbar",
        "nicht verständig",
        "unverstanden"
       ]
      },
      {
       "f": "„Die Aktivitäten sind in drei Bereiche aufgeteilt worden.“ – Mit man:",
       "o": [
        "Man hat die Aktivitäten in drei Bereiche aufgeteilt.",
        "Man ist die Aktivitäten in drei Bereiche aufgeteilt.",
        "Man hat in drei Bereiche aufgeteilt worden.",
        "Man wurde die Aktivitäten aufgeteilt."
       ]
      },
      {
       "f": "Kleine Geschenke, die Firmen an Besucher verteilen (Kugelschreiber, Taschen …), heißen …",
       "o": [
        "Give-aways",
        "Prospekte",
        "Proben",
        "Messestände"
       ]
      }
     ]
    },
    {
     "id": "dasunt7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "hat",
        "jemand",
        "am Bahnsteig 3",
        "ein schwarzes Handy",
        "gefunden"
       ],
       "a": [
        "hat jemand am Bahnsteig 3 ein schwarzes Handy gefunden"
       ],
       "p": "?"
      },
      {
       "w": [
        "ich",
        "möchte",
        "noch einmal",
        "besonders",
        "betonen",
        "dass",
        "die Lampe",
        "sehr wenig Energie",
        "verbraucht"
       ],
       "a": [
        "ich möchte noch einmal besonders betonen dass die Lampe sehr wenig Energie verbraucht"
       ],
       "p": "."
      },
      {
       "w": [
        "die Anlage",
        "wird",
        "einmal im Jahr",
        "von einem Techniker",
        "gewartet"
       ],
       "a": [
        "die Anlage wird einmal im Jahr von einem Techniker gewartet"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "gutesk2",
   "sitzung": 2,
   "icon": "🌤️",
   "titel": "L6 · Gutes Klima im Team",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Irreale Vergleiche: als, als ob, als wenn",
     "html": "<ul><li>Sie drücken einen <b>irrealen</b> Vergleich aus – deshalb steht der <b>Konjunktiv II</b>.</li><li>Nach <b>als</b> steht das Verb <b>auf Position 2</b>: Er tut so, <b>als wäre</b> er der Chef.</li><li>Nach <b>als ob / als wenn</b> steht das Verb <b>am Ende</b>: Er tut so, <b>als ob</b> er der Chef <b>wäre</b>.</li><li>Typische Einleitungen: Ich habe das Gefühl, … · Es kommt mir so vor, … · Es sieht so aus, … · Er benimmt sich, … · Sie tut so, … · Es scheint, …</li></ul>"
    },
    {
     "titel": "Gefallen und Missfallen",
     "html": "<ul><li><b>Gefallen:</b> Mir gefällt besonders, dass … · Positiv ist … · Sehr zufrieden bin ich mit …</li><li><b>Missfallen:</b> Nicht so gut gefällt mir, dass … · Negativ ist … · Ich komme nicht so gut damit klar, dass … · … ist nicht ideal.</li></ul>"
    },
    {
     "titel": "Telefonieren",
     "html": "<ul><li><b>Begrüßen:</b> Firma …, mein Name ist …, was kann ich für Sie tun?</li><li><b>Verbinden:</b> Könnten Sie mich bitte mit … verbinden? · Einen Augenblick, ich stelle Sie durch.</li><li><b>Falsch verbunden:</b> Entschuldigung, bin ich bei Ihnen richtig? · Da sind Sie bei mir leider nicht richtig.</li><li><b>Nachricht:</b> Möchten Sie eine Nachricht hinterlassen? · Soll ich Frau … etwas ausrichten?</li><li><b>Sich vergewissern:</b> Könnten Sie das bitte wiederholen? · Sie meinen also, …</li><li><b>Zusammenfassen:</b> Wir verbleiben also so: … · <b>Beenden:</b> Ich hoffe, ich konnte Ihnen weiterhelfen. Auf Wiederhören.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "gutesk1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Welche Eigenschaft ist gemeint?",
     "items": [
      {
       "f": "Hilfsbereitschaft → ?",
       "o": [
        "Man unterstützt andere gern.",
        "Man kann Kritik annehmen und sachlich kritisieren.",
        "Man zeigt anderen, dass man ihre Arbeit schätzt.",
        "Man gibt auch bei Schwierigkeiten nicht auf."
       ]
      },
      {
       "f": "Kritikfähigkeit → ?",
       "o": [
        "Man kann Kritik annehmen und sachlich kritisieren.",
        "Man zeigt anderen, dass man ihre Arbeit schätzt.",
        "Man kennt sich in seinem Beruf gut aus.",
        "Man hört genau zu und fragt nach."
       ]
      },
      {
       "f": "Durchhaltevermögen → ?",
       "o": [
        "Man gibt auch bei Schwierigkeiten nicht auf.",
        "Man kann Kritik annehmen und sachlich kritisieren.",
        "Man unterstützt andere gern.",
        "Man hört genau zu und fragt nach."
       ]
      },
      {
       "f": "Wertschätzung → ?",
       "o": [
        "Man zeigt anderen, dass man ihre Arbeit schätzt.",
        "Man gibt auch bei Schwierigkeiten nicht auf.",
        "Man kann Kritik annehmen und sachlich kritisieren.",
        "Man kennt sich in seinem Beruf gut aus."
       ]
      },
      {
       "f": "Fachkompetenz → ?",
       "o": [
        "Man kennt sich in seinem Beruf gut aus.",
        "Man zeigt anderen, dass man ihre Arbeit schätzt.",
        "Man hört genau zu und fragt nach.",
        "Man gibt auch bei Schwierigkeiten nicht auf."
       ]
      },
      {
       "f": "aktives Zuhören → ?",
       "o": [
        "Man hört genau zu und fragt nach.",
        "Man kennt sich in seinem Beruf gut aus.",
        "Man kann Kritik annehmen und sachlich kritisieren.",
        "Man zeigt anderen, dass man ihre Arbeit schätzt."
       ]
      }
     ]
    },
    {
     "id": "gutesk2",
     "typ": "sortieren",
     "titel": "Lesen Sie die Tipps. Welche Überschrift passt?",
     "minuten": 4,
     "anleitung": "Lesen Sie die Tipps. Welche Überschrift passt?",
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
       "t": "Freundlich miteinander umgehen",
       "k": "1"
      },
      {
       "t": "Fair kritisieren",
       "k": "2"
      },
      {
       "t": "Persönlich kommunizieren",
       "k": "0"
      },
      {
       "t": "Leistungen würdigen",
       "k": "3"
      }
     ]
    },
    {
     "id": "gutesk3",
     "typ": "wahl",
     "titel": "Grammatik: Irreale Vergleiche: als, als ob, als wenn",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Das Arbeitsklima“ meint …",
       "o": [
        "die Stimmung zwischen den Beschäftigten.",
        "die Temperatur im Büro.",
        "das Wetter am Arbeitsort.",
        "die Klimaanlage."
       ]
      },
      {
       "f": "Die Kollegen tun ständig so, als ob sie alle perfekt ___.",
       "o": [
        "wären",
        "sind",
        "waren",
        "sein"
       ]
      },
      {
       "f": "Es kommt mir so vor, als ___ ich nicht in dieses Team passen.",
       "o": [
        "würde",
        "werde",
        "ob würde",
        "wenn"
       ]
      },
      {
       "f": "Welcher Satz ist richtig?",
       "o": [
        "Er behandelt uns, als wären wir gleichberechtigte Partner.",
        "Er behandelt uns, als wir gleichberechtigte Partner wären.",
        "Er behandelt uns, als ob wären wir gleichberechtigte Partner.",
        "Er behandelt uns, als wenn wären wir Partner."
       ]
      },
      {
       "f": "Sie haben die Telefonnummer nicht richtig verstanden. Was sagen Sie?",
       "o": [
        "Könnten Sie die Nummer bitte noch einmal wiederholen?",
        "Was? Noch mal!",
        "Das ist falsch.",
        "Ich verbinde Sie."
       ]
      },
      {
       "f": "Ein Anrufer möchte Frau Brandt sprechen, aber sie ist heute nicht da. Was sagen Sie?",
       "o": [
        "Frau Brandt ist heute leider nicht im Haus. Kann ich ihr etwas ausrichten?",
        "Die ist nicht da. Tschüss.",
        "Rufen Sie nie wieder an.",
        "Bin ich bei Ihnen richtig?"
       ]
      },
      {
       "f": "Die direkte Telefonnummer einer Person in der Firma heißt …",
       "o": [
        "Durchwahl.",
        "Durchsage.",
        "Vorwahl.",
        "Zentrale."
       ]
      }
     ]
    },
    {
     "id": "gutesk4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "ein kurzer Dank",
        "ist",
        "ein einfaches Mittel",
        "um",
        "Respekt",
        "zu zeigen"
       ],
       "a": [
        "ein kurzer Dank ist ein einfaches Mittel um Respekt zu zeigen"
       ],
       "p": "."
      },
      {
       "w": [
        "Frau Kern",
        "verhält sich",
        "manchmal so",
        "als ob",
        "sie",
        "die Chefin",
        "wäre"
       ],
       "a": [
        "Frau Kern verhält sich manchmal so als ob sie die Chefin wäre"
       ],
       "p": "."
      },
      {
       "w": [
        "Herr Lenz",
        "wirkt oft so",
        "als",
        "würden",
        "ihn",
        "die anderen",
        "nicht interessieren"
       ],
       "a": [
        "Herr Lenz wirkt oft so als würden ihn die anderen nicht interessieren"
       ],
       "p": "."
      },
      {
       "w": [
        "Könnten Sie",
        "mich",
        "bitte",
        "mit Frau Lenz",
        "aus der Buchhaltung",
        "verbinden"
       ],
       "a": [
        "Könnten Sie mich bitte mit Frau Lenz aus der Buchhaltung verbinden"
       ],
       "p": "?"
      }
     ]
    },
    {
     "id": "gutesk5",
     "typ": "sortieren",
     "titel": "Was passt in die Lücke?",
     "minuten": 4,
     "anleitung": "Was passt in die Lücke?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "als"
      },
      {
       "k": "1",
       "t": "als ob"
      }
     ],
     "items": [
      {
       "t": "Sie tut immer so, ___ wüsste sie alles.",
       "k": "0"
      },
      {
       "t": "Sie tut immer so, ___ sie alles wüsste.",
       "k": "1"
      },
      {
       "t": "Es sieht so aus, ___ wir beste Freunde wären.",
       "k": "1"
      },
      {
       "t": "Er verhält sich, ___ wäre das Büro sein Zuhause.",
       "k": "0"
      },
      {
       "t": "Ich habe das Gefühl, ___ mich niemand verstehen würde.",
       "k": "1"
      },
      {
       "t": "Es scheint, ___ hätte sie keine Lust.",
       "k": "0"
      }
     ]
    },
    {
     "id": "gutesk6",
     "typ": "wahl",
     "titel": "Grammatik: Gefallen und Missfallen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Wie bereitet man sich am besten auf ein wichtiges Telefonat auf Deutsch vor?",
       "o": [
        "Man notiert vorher Redemittel, Fragen und wichtige Wörter.",
        "Man ruft spontan an und improvisiert.",
        "Man spricht möglichst schnell.",
        "Man schreibt lieber eine SMS."
       ]
      },
      {
       "f": "Wir können anfangen: Die Zutaten ___ schon geschnitten.",
       "o": [
        "sind",
        "werden",
        "wurden",
        "haben"
       ]
      },
      {
       "f": "Als wir ankamen, ___ die Würstchen schon gegrillt.",
       "o": [
        "waren",
        "wurden",
        "sind",
        "werden"
       ]
      },
      {
       "f": "Die Bewirtung der Gäste bedeutet …",
       "o": [
        "die Gäste mit Essen und Getränken versorgen.",
        "die Gäste begrüßen.",
        "die Rechnung schreiben.",
        "die Zimmer putzen."
       ]
      },
      {
       "f": "Vielleicht muss der Toner ___ werden?",
       "o": [
        "ausgewechselt",
        "auswechseln",
        "ausgewechselt worden",
        "gewechselt aus"
       ]
      },
      {
       "f": "Wasserkocher und Kaffeemaschinen müssen regelmäßig ___ werden.",
       "o": [
        "entkalkt",
        "entstaubt",
        "entsorgt",
        "entfernt"
       ]
      },
      {
       "f": "Ihr Kind kommt während der Konferenz ins Zimmer. Was machen Sie?",
       "o": [
        "Kurz Bescheid sagen, Kamera und Mikro ausschalten und gleich zurückkommen.",
        "Einfach weitermachen und laut mit dem Kind sprechen.",
        "Den Laptop zuklappen, ohne etwas zu sagen.",
        "Das Meeting für alle beenden."
       ]
      }
     ]
    },
    {
     "id": "gutesk7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Schalten Sie",
        "zuerst",
        "das Gerät",
        "aus",
        "und",
        "reinigen Sie",
        "den Filter"
       ],
       "a": [
        "Schalten Sie zuerst das Gerät aus und reinigen Sie den Filter"
       ],
       "p": "."
      },
      {
       "w": [
        "es",
        "kommt",
        "mir",
        "so vor",
        "als",
        "hätte",
        "niemand",
        "meine Mail",
        "gelesen"
       ],
       "a": [
        "es kommt mir so vor als hätte niemand meine Mail gelesen"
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
       "f": "„Das Arbeitsklima“ meint …",
       "o": [
        "die Stimmung zwischen den Beschäftigten.",
        "die Temperatur im Büro.",
        "das Wetter am Arbeitsort.",
        "die Klimaanlage."
       ]
      },
      {
       "f": "Die Bewirtung der Gäste bedeutet …",
       "o": [
        "die Gäste mit Essen und Getränken versorgen.",
        "die Gäste begrüßen.",
        "die Rechnung schreiben.",
        "die Zimmer putzen."
       ]
      },
      {
       "f": "___ etwas nicht klar ist, der kann gezielt nachfragen.",
       "o": [
        "Wem",
        "Wer",
        "Wen",
        "Dem"
       ]
      },
      {
       "f": "Den Vorschlag halte ich für gut, die Nachteile nehme ich gern in ___.",
       "o": [
        "Kauf",
        "Angriff",
        "Frage",
        "Druck"
       ]
      },
      {
       "f": "Welcher Satz ist eine Ich-Botschaft?",
       "o": [
        "Ich bin unsicher, wenn ich die Informationen erst kurz vorher bekomme.",
        "Du informierst mich immer zu spät!",
        "Sie machen das ständig falsch.",
        "Typisch, dass das wieder passiert."
       ]
      },
      {
       "f": "Wer zu spät kommt, ___ fehlen wichtige Informationen.",
       "o": [
        "dem",
        "der",
        "den",
        "wem"
       ]
      },
      {
       "f": "Eine Kollegin gibt einen Fehler zu und sagt „Entschuldigung“. Was ist eine konstruktive Reaktion?",
       "o": [
        "Danke, Entschuldigung angenommen. Wie lösen wir das jetzt?",
        "Das hätte ich mir denken können.",
        "Das sage ich dem Chef.",
        "Egal, ich mache das ab jetzt allein."
       ]
      },
      {
       "f": "Ich suche die Toilette. Ich muss ___ fragen.",
       "o": [
        "irgendwen",
        "irgendwem",
        "irgendwer",
        "irgendwas"
       ]
      },
      {
       "f": "Hier hört wieder ___ zu, wenn die Durchsage kommt!",
       "o": [
        "keiner",
        "keins",
        "nichts",
        "nirgends"
       ]
      },
      {
       "f": "Die Kollegen tun ständig so, als ob sie alle perfekt ___.",
       "o": [
        "wären",
        "sind",
        "waren",
        "sein"
       ]
      },
      {
       "f": "Aktiv: „Die Firma stellt Leuchten für Büros her.“ – Passiv Präsens:",
       "o": [
        "Leuchten für Büros werden von der Firma hergestellt.",
        "Leuchten für Büros wurden von der Firma hergestellt.",
        "Leuchten für Büros werden von der Firma herstellen.",
        "Leuchten für Büros sind von der Firma hergestellt worden."
       ]
      },
      {
       "f": "Wie bereitet man sich am besten auf ein wichtiges Telefonat auf Deutsch vor?",
       "o": [
        "Man notiert vorher Redemittel, Fragen und wichtige Wörter.",
        "Man ruft spontan an und improvisiert.",
        "Man spricht möglichst schnell.",
        "Man schreibt lieber eine SMS."
       ]
      },
      {
       "f": "Hier wird ___ wirklich gut beraten.",
       "o": [
        "man",
        "einen",
        "einem",
        "jemanden"
       ]
      },
      {
       "f": "„Das Gerät kann leicht bedient werden.“ = Das Gerät ist leicht ___.",
       "o": [
        "bedienbar",
        "bedienlich",
        "bedient",
        "zu bedient"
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
     "karten": [K("Konfliktgespräch im Team", "Deine Kollegin hält sich nicht an die Übergabezeiten. Sprich das Problem an.", ["Ich möchte etwas ansprechen: …", "Wer zu spät übergibt, …", "Können wir uns darauf einigen, dass …?"], "Du bist die Kollegin. Erkläre deine Gründe und finde eine Lösung.", ["Das war mir nicht bewusst.", "Bei mir ist das Problem, dass …", "Einverstanden, ab sofort …"]),
K("Am Messestand", "Du stehst am Messestand deiner Firma. Präsentiere ein Produkt.", ["Darf ich Ihnen unser neues … zeigen?", "Es wird vor allem … verwendet.", "Ein großer Vorteil ist …"], "Du bist Besucher/in. Stell kritische Fragen zu Preis und Lieferung.", ["Wie teuer ist …?", "Wie schnell können Sie liefern?", "Gibt es das auch in …?"]),
K("Einen Defekt melden", "Im Hotel, in dem du arbeitest, ist die Heizung in Zimmer 12 kaputt. Ruf beim Hausmeister an.", ["Ich rufe an, weil …", "Es sieht so aus, als ob …", "Könnten Sie bitte so schnell wie möglich …?"], "Du bist Hausmeister/in. Frag nach Details und nenn einen Termin.", ["Seit wann ist das so?", "Ich komme dann um …", "Ist der Gast schon informiert?"])]
    },
    {
     "id": "sp2c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 8,
     "items": [
      {
       "f": "Was steht in einem Ergebnisprotokoll?",
       "o": [
        "nur Ergebnisse, Beschlüsse, Aufgaben und Verantwortliche",
        "jedes Wort, das gesagt wurde",
        "nur die Namen der Teilnehmenden",
        "die persönliche Meinung der Protokollantin"
       ]
      },
      {
       "f": "Wir können anfangen: Die Zutaten ___ schon geschnitten.",
       "o": [
        "sind",
        "werden",
        "wurden",
        "haben"
       ]
      },
      {
       "f": "„Die Unterlagen müssen bis Freitag abgegeben werden.“ = Die Unterlagen sind bis Freitag ___.",
       "o": [
        "abzugeben",
        "zu abgeben",
        "abgegeben zu",
        "abgeben"
       ]
      },
      {
       "f": "Die Firma ist in der ___ Medizintechnik tätig.",
       "o": [
        "Branche",
        "Brache",
        "Abteilung",
        "Bereichung"
       ]
      },
      {
       "f": "Die Liste der Themen, über die in einer Besprechung gesprochen wird, heißt …",
       "o": [
        "Tagesordnung.",
        "Protokoll.",
        "Einladung.",
        "Zeitplan."
       ]
      },
      {
       "f": "Welcher Satz drückt höflich Widerspruch aus?",
       "o": [
        "Das stimmt zwar, aber wir sollten auch die Kosten bedenken.",
        "Das ist Quatsch.",
        "Da kann ich nur zustimmen.",
        "Ich fasse kurz zusammen."
       ]
      },
      {
       "f": "In den ersten Jahren konnten kaum Gewinne gemacht ___.",
       "o": [
        "werden",
        "worden",
        "wurden",
        "geworden"
       ]
      },
      {
       "f": "Bis heute sind über zehn Millionen Lampen verkauft ___.",
       "o": [
        "worden",
        "geworden",
        "werden",
        "wurden"
       ]
      },
      {
       "f": "Sie können hereinkommen, die Tür ___ geöffnet.",
       "o": [
        "ist",
        "wird",
        "hat",
        "wurde"
       ]
      },
      {
       "f": "Wer im Meeting ständig unterbricht, ___ nimmt bald niemand mehr ernst.",
       "o": [
        "den",
        "der",
        "dem",
        "wen"
       ]
      },
      {
       "f": "Es kommt mir so vor, als ___ ich nicht in dieses Team passen.",
       "o": [
        "würde",
        "werde",
        "ob würde",
        "wenn"
       ]
      },
      {
       "f": "Aktiv: „Wir haben die Kunden überzeugt.“ – Passiv Perfekt:",
       "o": [
        "Die Kunden sind überzeugt worden.",
        "Die Kunden haben überzeugt worden.",
        "Die Kunden sind überzeugt geworden.",
        "Die Kunden wurden überzeugt worden."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "derkun3",
   "sitzung": 3,
   "icon": "🎯",
   "titel": "L7 · Der Kunde im Mittelpunkt",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Mails an Kunden",
     "html": "<ul><li><b>Betreff:</b> kurz und prägnant, Stichworte statt Sätze; neues Thema = neue Mail mit neuem Betreff</li><li><b>Anrede:</b> „Guten Tag, Frau …“ wirkt persönlicher als „Sehr geehrte …“; „Hallo“ nur in bestimmten Fällen</li><li><b>Gruß passt zur Anrede:</b> „Mit freundlichen Grüßen“ zu „Sehr geehrte …“ · freundlicher: „Herzliche Grüße aus Kiel“</li><li><b>Inhalt:</b> kurz und klar, pro Satz eine Information, logische Reihenfolge, Absätze</li><li><b>Stil:</b> keine Floskeln wie „Bezugnehmend auf …“ – lieber persönlich: „Haben Sie noch Fragen? Rufen Sie mich gern an.“</li><li><b>Vor dem Absenden korrigieren!</b> · Small Talk: Ich hoffe, Sie hatten erholsame Feiertage. · Einen guten Start in die Woche!</li></ul>"
    },
    {
     "titel": "Textzusammenhang",
     "html": "<ul><li>Sätze werden logisch verbunden durch:</li><li><b>Artikelwörter:</b> das, dieser, diese … · <b>Pronomen:</b> er, es, sie, ihn …</li><li><b>Orts- und Zeitangaben:</b> heute, hier, dort, danach … · <b>Konnektoren:</b> denn, deshalb, aber, sondern …</li><li><b>Präpositionaladverbien:</b> darauf, damit, dafür … · <b>Synonyme:</b> lang = endlos, Mail = Nachricht</li><li>Statt: „Ich habe Ihren Artikel gelesen. Der Artikel gefällt mir.“ → „Ich habe Ihren Artikel gelesen. <b>Er</b> gefällt mir sehr.“</li></ul>"
    },
    {
     "titel": "Modalsätze mit dadurch, dass und indem",
     "html": "<ul><li>Modalsätze sagen, <b>wie</b> (auf welche Art, mit welchem Mittel) etwas geschieht.</li><li><b>dadurch, dass</b> hat <b>zwei Teile</b>: <b>dadurch</b> steht im <b>Hauptsatz</b>, <b>dass</b> leitet den <b>Nebensatz</b> ein.</li><li>Wir halten die Kosten niedrig, <b>dadurch, dass</b> wir direkt beim Hersteller kaufen. · <b>Dadurch, dass</b> wir direkt kaufen, sind die Kosten niedrig.</li><li><b>dadurch, dass</b> hat oft auch <b>kausale</b> Bedeutung (= weil): Dadurch, dass das Material gut ist, hält es lange.</li><li><b>indem</b> leitet einen modalen <b>Nebensatz</b> ein und nennt das <b>Mittel</b>: Stärken Sie Ihren Rücken, <b>indem</b> Sie täglich trainieren.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "derkun1",
     "typ": "wahl",
     "titel": "Wortschatz: Anrede und Gruß",
     "minuten": 3,
     "anleitung": "Welche Grußformel passt zur Anrede?",
     "items": [
      {
       "f": "Sehr geehrte Frau Lindner, → ?",
       "o": [
        "Mit freundlichen Grüßen",
        "Herzliche Grüße aus Kiel",
        "Mit freundlichen Grüßen, i. A. Tom Berg",
        "Liebe Grüße"
       ]
      },
      {
       "f": "Guten Tag, Herr Hoek, → ?",
       "o": [
        "Herzliche Grüße aus Kiel",
        "Liebe Grüße",
        "Mit freundlichen Grüßen",
        "Mit freundlichen Grüßen, i. A. Tom Berg"
       ]
      },
      {
       "f": "Liebe Anna, → ?",
       "o": [
        "Liebe Grüße",
        "Herzliche Grüße aus Kiel",
        "Mit freundlichen Grüßen",
        "Mit freundlichen Grüßen, i. A. Tom Berg"
       ]
      },
      {
       "f": "Sehr geehrte Damen und Herren, → ?",
       "o": [
        "Mit freundlichen Grüßen, i. A. Tom Berg",
        "Herzliche Grüße aus Kiel",
        "Liebe Grüße",
        "Mit freundlichen Grüßen"
       ]
      }
     ]
    },
    {
     "id": "derkun2",
     "typ": "sortieren",
     "titel": "Leider nicht zuständig: Ist die Reaktion höflich oder unhöfl",
     "minuten": 4,
     "anleitung": "Leider nicht zuständig: Ist die Reaktion höflich oder unhöflich?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "höflich"
      },
      {
       "k": "1",
       "t": "unhöflich"
      }
     ],
     "items": [
      {
       "t": "Da bin ich leider nicht zuständig. Aber fragen Sie gern meine Kollegin an der Kasse.",
       "k": "0"
      },
      {
       "t": "Dabei kann ich Ihnen echt nicht helfen.",
       "k": "1"
      },
      {
       "t": "Das tut mir leid. Ich sehe mal nach, wer Ihnen helfen kann.",
       "k": "0"
      },
      {
       "t": "Sind Sie sicher, dass das Problem auf unserer Seite liegt?",
       "k": "1"
      },
      {
       "t": "Darum kann sich meine Kollegin kümmern. Ich hole sie schnell.",
       "k": "0"
      },
      {
       "t": "Das kann nicht sein, da müssen Sie einen Fehler gemacht haben.",
       "k": "1"
      },
      {
       "t": "Mit dem Problem würde ich Sie gern an unseren Kundenservice verweisen.",
       "k": "0"
      },
      {
       "t": "Fragen Sie am besten mal irgendwen aus der Technikabteilung.",
       "k": "1"
      }
     ]
    },
    {
     "id": "derkun3",
     "typ": "wahl",
     "titel": "Grammatik: Mails an Kunden",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ein Kunde möchte einen Fernseher kaufen und fragt nach einem Rabatt. Sie dürfen auf ältere Modelle Nachlass geben. Was sagen Sie?",
       "o": [
        "Auf dieses Modell leider nicht, aber das Vorjahresmodell kann ich Ihnen 15 % günstiger anbieten.",
        "Rabatt? Das gibt es bei uns nicht.",
        "Kaufen Sie doch im Internet.",
        "Fragen Sie morgen noch mal."
       ]
      },
      {
       "f": "Ein Kunde hat sich lange beraten lassen, kann sich aber noch nicht entscheiden. Was ist eine gute Reaktion?",
       "o": [
        "Kein Problem. Hier ist meine Karte – melden Sie sich gern, wenn Sie Fragen haben.",
        "Dann haben Sie meine Zeit verschwendet.",
        "Sie müssen sich jetzt entscheiden.",
        "Dann gehen Sie bitte."
       ]
      },
      {
       "f": "Eine Kundin hat eine Frage zu einem Gerät, aber Sie kennen sich damit nicht aus. Was ist am besten?",
       "o": [
        "Ich hole Ihnen gern einen Kollegen, der sich damit genau auskennt.",
        "Das weiß ich nicht.",
        "Lesen Sie doch die Anleitung.",
        "Ich rate einfach mal: Ja."
       ]
      },
      {
       "f": "Sie haben einen Termin mit einer Kundin. Welcher Grund für eine Absage ist professionell?",
       "o": [
        "Leider bin ich heute krank geworden. Können wir einen neuen Termin vereinbaren?",
        "Ich habe keine Lust.",
        "Das Wetter ist zu schlecht.",
        "Ich habe den Termin vergessen, egal."
       ]
      },
      {
       "f": "Welcher Satz ist freundlich und nicht floskelhaft?",
       "o": [
        "Haben Sie noch Fragen? Dann rufen Sie mich gern unter 0431-2210 an.",
        "Bezugnehmend auf Ihr Schreiben teilen wir Ihnen mit, …",
        "Bei Rückfragen stehen wir Ihnen selbstverständlich jederzeit zur Verfügung.",
        "Wir verbleiben hochachtungsvoll."
       ]
      },
      {
       "f": "Welcher Satz folgt der Regel „pro Satz eine Information“?",
       "o": [
        "Herzlichen Dank für Ihre Mail vom 18.8. Wir liefern selbstverständlich auch in die Schweiz.",
        "Sie haben uns ja letzte Woche eine Mail, die ich leider erst heute lesen konnte, weil ich in Urlaub war, geschrieben, in der Sie wissen wollten, ob wir auch in die Schweiz liefern.",
        "Mail, Schweiz, Lieferung, ja.",
        "Ich war im Urlaub und deshalb und weil es so viele Mails gab, habe ich Ihre Frage nicht gelesen."
       ]
      },
      {
       "f": "Wir haben Ihre Bestellung erhalten. Wir kümmern uns sofort ___.",
       "o": [
        "darum",
        "dafür",
        "daran",
        "davon"
       ]
      }
     ]
    },
    {
     "id": "derkun4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Da",
        "bin",
        "ich",
        "leider",
        "nicht zuständig",
        "aber",
        "meine Kollegin",
        "hilft Ihnen",
        "gern"
       ],
       "a": [
        "Da bin ich leider nicht zuständig aber meine Kollegin hilft Ihnen gern"
       ],
       "p": "."
      },
      {
       "w": [
        "leider",
        "können wir",
        "den Workshop",
        "nicht durchführen",
        "denn",
        "wir sind",
        "im September",
        "ausgebucht"
       ],
       "a": [
        "leider können wir den Workshop nicht durchführen denn wir sind im September ausgebucht"
       ],
       "p": "."
      },
      {
       "w": [
        "Meine Rückenschmerzen",
        "bekämpfe",
        "ich",
        "indem",
        "ich",
        "regelmäßig",
        "trainiere"
       ],
       "a": [
        "Meine Rückenschmerzen bekämpfe ich indem ich regelmäßig trainiere"
       ],
       "p": "."
      },
      {
       "w": [
        "als Entschädigung",
        "können",
        "wir",
        "Ihnen",
        "einen Gutschein",
        "über 50 Euro",
        "anbieten"
       ],
       "a": [
        "als Entschädigung können wir Ihnen einen Gutschein über 50 Euro anbieten"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "derkun5",
     "typ": "sortieren",
     "titel": "Lesen Sie die Tipps einer Kommunikationstrainerin. Welche Üb",
     "minuten": 4,
     "anleitung": "Lesen Sie die Tipps einer Kommunikationstrainerin. Welche Überschrift passt?",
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
       "t": "Betreff",
       "k": "0"
      },
      {
       "t": "Anrede und Gruß",
       "k": "1"
      },
      {
       "t": "Inhalt",
       "k": "2"
      },
      {
       "t": "Stil",
       "k": "3"
      }
     ]
    },
    {
     "id": "derkun6",
     "typ": "wahl",
     "titel": "Grammatik: Textzusammenhang",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Dieser Satz ist lang, umständlich und …“ – Welches Synonym für „lang“ passt?",
       "o": [
        "endlos",
        "kurz",
        "knapp",
        "klar"
       ]
      },
      {
       "f": "„Ich kann Ihnen keine verbindliche Auskunft geben.“ Das bedeutet:",
       "o": [
        "Ich kann noch nichts Sicheres sagen.",
        "Ich darf nicht mit Ihnen sprechen.",
        "Die Auskunft kostet Geld.",
        "Ich weiß es ganz genau."
       ]
      },
      {
       "f": "Ich trainiere meine Ausdauer, ___ ich jeden Tag mit dem Rad zur Arbeit fahre.",
       "o": [
        "indem",
        "dadurch",
        "damit",
        "ohne"
       ]
      },
      {
       "f": "___, dass ich kein Fleisch esse, ernähre ich mich gesünder.",
       "o": [
        "Dadurch",
        "Indem",
        "Damit",
        "Davon"
       ]
      },
      {
       "f": "Ich entspanne mich ___, dass ich abends spazieren gehe.",
       "o": [
        "dadurch",
        "indem",
        "dafür",
        "deshalb"
       ]
      },
      {
       "f": "„Weil wir hochwertige Materialien verwenden, halten die Boards lange.“ – Mit dadurch, dass:",
       "o": [
        "Dadurch, dass wir hochwertige Materialien verwenden, halten die Boards lange.",
        "Dadurch, dass wir verwenden hochwertige Materialien, halten die Boards lange.",
        "Dadurch wir hochwertige Materialien verwenden, dass die Boards lange halten.",
        "Indem dass wir hochwertige Materialien verwenden, halten die Boards lange."
       ]
      },
      {
       "f": "Ein Lieferant hat nicht genug Ware und kann nicht liefern. Er hat einen …",
       "o": [
        "Lieferengpass.",
        "Lieferschein.",
        "Liefertermin.",
        "Lieferwagen."
       ]
      }
     ]
    },
    {
     "id": "derkun7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Dadurch",
        "dass",
        "wir",
        "schnell",
        "reagiert haben",
        "ist",
        "die Kundin",
        "zufrieden"
       ],
       "a": [
        "Dadurch dass wir schnell reagiert haben ist die Kundin zufrieden"
       ],
       "p": "."
      }
     ]
    }
   ]
  },
  {
   "id": "sicher3",
   "sitzung": 3,
   "icon": "🦺",
   "titel": "L8 · Sicher und gut informiert",
   "minuten": 29,
   "tafel": [
    {
     "titel": "Schilder am Arbeitsplatz",
     "html": "<ul><li><b>Warnzeichen</b> (gelbes Dreieck): Achtung, Gefahr! – z. B. Rutschgefahr, Gabelstapler</li><li><b>Verbotszeichen</b> (roter Kreis, durchgestrichen): Das ist nicht erlaubt. – z. B. Zutritt verboten, Handy verboten</li><li><b>Gebotszeichen</b> (blauer Kreis): Das muss man tun. – z. B. Sicherheitsschuhe tragen, Hände waschen</li><li><b>Rettungszeichen</b> (grün): Notausgang, Fluchtweg, Erste Hilfe, Defibrillator</li><li><b>Brandschutzzeichen</b> (rot): Feuerlöscher, Brandmelder</li></ul>"
    },
    {
     "titel": "Nomen, Verben und Adjektive mit Präposition",
     "html": "<ul><li>die Hilfe <b>bei</b> + D · helfen <b>bei</b> + D</li><li>der Antrag <b>auf</b> + A · beantragen (ohne Präp.) · die Antwort <b>auf</b> + A · antworten <b>auf</b> + A</li><li>die Suche <b>nach</b> + D · suchen <b>nach</b> + D · die Angst <b>vor</b> + D · Angst haben <b>vor</b> + D</li><li>die Bitte <b>um</b> + A · bitten <b>um</b> + A · das Recht <b>auf</b> + A</li><li>das Interesse <b>an</b> + D / <b>für</b> + A · sich interessieren <b>für</b> + A · interessiert <b>an</b> + D</li><li>die Teilnahme <b>an</b> + D · teilnehmen <b>an</b> + D · die Neugier <b>auf</b> + A · neugierig <b>auf</b> + A</li><li>sich entscheiden <b>für</b> + A · abhängen <b>von</b> + D · abhängig <b>von</b> + D · sich freuen <b>über</b> (Vergangenes) / <b>auf</b> (Zukünftiges) + A</li></ul>"
    },
    {
     "titel": "Geräte erklären",
     "html": "<ul><li><b>Nutzen:</b> Wir brauchen …, um … · Man verwendet es für/bei … · Das Gute daran ist, dass … · … ist besonders nützlich für …</li><li><b>Bedienung:</b> Man schaltet es ein, indem … · Zunächst einmal muss man … · Als nächsten Schritt betätigt man … · Wenn … erscheint, muss man … · Man darf nicht vergessen, …</li><li><b>Tipps für Anleitungen:</b> Schritt für Schritt (zuerst, dann, danach), nur das Wichtigste, einfache Wörter, Imperativ oder Modalverben, Hauptsätze</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "sicher1",
     "typ": "wahl",
     "titel": "Wortschatz: Bedeutung",
     "minuten": 3,
     "anleitung": "Was bedeutet das Schild?",
     "items": [
      {
       "f": "Rutschgefahr → ?",
       "o": [
        "Vorsicht, der Boden kann nass oder glatt sein.",
        "Im Notfall kann man hier über eine Leiter hinaus.",
        "Hier können Rollstuhlfahrer ohne Hindernisse hinein.",
        "Der Bereich wird mit Kameras beobachtet."
       ]
      },
      {
       "f": "Zutritt für Unbefugte verboten → ?",
       "o": [
        "Nur Mitarbeitende mit Erlaubnis dürfen hinein.",
        "Vorsicht, der Boden kann nass oder glatt sein.",
        "Im Notfall kann man hier über eine Leiter hinaus.",
        "Der Bereich wird mit Kameras beobachtet."
       ]
      },
      {
       "f": "Fußschutz benutzen → ?",
       "o": [
        "Hier muss man Sicherheitsschuhe tragen.",
        "Hier können Rollstuhlfahrer ohne Hindernisse hinein.",
        "Der Bereich wird mit Kameras beobachtet.",
        "Vorsicht, der Boden kann nass oder glatt sein."
       ]
      },
      {
       "f": "Videoüberwachung → ?",
       "o": [
        "Der Bereich wird mit Kameras beobachtet.",
        "Hier muss man Sicherheitsschuhe tragen.",
        "Im Notfall kann man hier über eine Leiter hinaus.",
        "Hier können Rollstuhlfahrer ohne Hindernisse hinein."
       ]
      },
      {
       "f": "Rollstuhlgerecht → ?",
       "o": [
        "Hier können Rollstuhlfahrer ohne Hindernisse hinein.",
        "Hier muss man Sicherheitsschuhe tragen.",
        "Der Bereich wird mit Kameras beobachtet.",
        "Im Notfall kann man hier über eine Leiter hinaus."
       ]
      },
      {
       "f": "Notausstieg mit Fluchtleiter → ?",
       "o": [
        "Im Notfall kann man hier über eine Leiter hinaus.",
        "Vorsicht, der Boden kann nass oder glatt sein.",
        "Der Bereich wird mit Kameras beobachtet.",
        "Hier können Rollstuhlfahrer ohne Hindernisse hinein."
       ]
      }
     ]
    },
    {
     "id": "sicher2",
     "typ": "sortieren",
     "titel": "Zu welcher Frage gehört die Information?",
     "minuten": 4,
     "anleitung": "Zu welcher Frage gehört die Information?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Wie bekommt man Elterngeld?"
      },
      {
       "k": "1",
       "t": "Wie lange bekommt man es?"
      },
      {
       "k": "2",
       "t": "Was muss man bei der Elternzeit beachten?"
      }
     ],
     "items": [
      {
       "t": "Antrag bei der Elterngeldstelle, oft auch online",
       "k": "0"
      },
      {
       "t": "Geburtsbescheinigung und Einkommensnachweise beilegen",
       "k": "0"
      },
      {
       "t": "ein Elternteil: 2 bis 12 Monate",
       "k": "1"
      },
      {
       "t": "mit ElterngeldPlus doppelt so lange",
       "k": "1"
      },
      {
       "t": "spätestens sieben Wochen vorher schriftlich beim Arbeitgeber",
       "k": "2"
      },
      {
       "t": "Eingang schriftlich bestätigen lassen",
       "k": "2"
      }
     ]
    },
    {
     "id": "sicher3",
     "typ": "wahl",
     "titel": "Grammatik: Schilder am Arbeitsplatz",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ein Unfall bei der Arbeit oder auf dem Weg zur Arbeit heißt …",
       "o": [
        "Arbeitsunfall.",
        "Arbeitsfall.",
        "Unfallarbeit.",
        "Werkunfall."
       ]
      },
      {
       "f": "Was ist eine Mindmap?",
       "o": [
        "eine Skizze mit Stichwörtern um ein zentrales Thema",
        "ein Antrag bei einer Behörde",
        "eine Landkarte",
        "ein langer Fließtext"
       ]
      },
      {
       "f": "Ob ich die Stelle bekomme, hängt ___ meinen Deutschkenntnissen ab.",
       "o": [
        "von",
        "an",
        "mit",
        "für"
       ]
      },
      {
       "f": "Viele Kollegen sind sehr interessiert ___ der neuen Regelung.",
       "o": [
        "an",
        "für",
        "auf",
        "über"
       ]
      },
      {
       "f": "Wir freuen uns schon ___ das Sommerfest nächste Woche.",
       "o": [
        "auf",
        "über",
        "an",
        "für"
       ]
      },
      {
       "f": "Die Kinder sind sehr neugierig ___ den Ausflug.",
       "o": [
        "auf",
        "an",
        "nach",
        "für"
       ]
      },
      {
       "f": "Hast du schon eine Antwort ___ deine Bewerbung bekommen?",
       "o": [
        "auf",
        "an",
        "für",
        "zu"
       ]
      }
     ]
    },
    {
     "id": "sicher4",
     "typ": "bauen",
     "titel": "Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "im ganzen Lager",
        "muss",
        "man",
        "Sicherheitsschuhe",
        "tragen"
       ],
       "a": [
        "im ganzen Lager muss man Sicherheitsschuhe tragen"
       ],
       "p": "."
      },
      {
       "w": [
        "man",
        "schaltet",
        "das Gerät",
        "ein",
        "indem",
        "man",
        "den blauen Knopf",
        "drückt"
       ],
       "a": [
        "man schaltet das Gerät ein indem man den blauen Knopf drückt"
       ],
       "p": "."
      },
      {
       "w": [
        "der Betriebsrat",
        "erklärte",
        "jeder",
        "habe",
        "ein Recht",
        "auf",
        "Pausen"
       ],
       "a": [
        "der Betriebsrat erklärte jeder habe ein Recht auf Pausen"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "sicher5",
     "typ": "sortieren",
     "titel": "Dativ oder Akkusativ?",
     "minuten": 4,
     "anleitung": "Dativ oder Akkusativ?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Dativ"
      },
      {
       "k": "1",
       "t": "Akkusativ"
      }
     ],
     "items": [
      {
       "t": "die Hilfe bei",
       "k": "0"
      },
      {
       "t": "der Antrag auf",
       "k": "1"
      },
      {
       "t": "die Suche nach",
       "k": "0"
      },
      {
       "t": "die Angst vor",
       "k": "0"
      },
      {
       "t": "die Bitte um",
       "k": "1"
      },
      {
       "t": "das Recht auf",
       "k": "1"
      },
      {
       "t": "die Teilnahme an",
       "k": "0"
      },
      {
       "t": "sich entscheiden für",
       "k": "1"
      }
     ]
    },
    {
     "id": "sicher6",
     "typ": "wahl",
     "titel": "Grammatik: Nomen, Verben und Adjektive mit Präposition",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Ich habe keine Zeit.“ → Er sagte, er ___ keine Zeit.",
       "o": [
        "habe",
        "hat",
        "hätte gehabt",
        "haben"
       ]
      },
      {
       "f": "„Das System ist zu kompliziert.“ → Sie meinte, das System ___ zu kompliziert.",
       "o": [
        "sei",
        "ist",
        "wäre gewesen",
        "seien"
       ]
      },
      {
       "f": "„Ich habe mehrfach um Änderungen gebeten.“ → Sie kritisierte, sie ___ mehrfach um Änderungen gebeten.",
       "o": [
        "habe",
        "sei",
        "hatte",
        "würde"
       ]
      },
      {
       "f": "„Die Vorgesetzten haben die Regeln zu schnell gemacht.“ → Sie sagte, die Vorgesetzten ___ die Regeln zu schnell gemacht.",
       "o": [
        "hätten",
        "haben",
        "habe",
        "seien"
       ]
      },
      {
       "f": "„Die Bewohner profitieren nicht davon.“ → Er meinte, die Bewohner ___ nicht davon profitieren.",
       "o": [
        "würden",
        "profitieren",
        "werden",
        "würde"
       ]
      },
      {
       "f": "Wo verwendet man den Konjunktiv I vor allem?",
       "o": [
        "in Zeitungsartikeln, Berichten und Nachrichten",
        "im Gespräch mit Freunden",
        "in SMS",
        "beim Einkaufen"
       ]
      },
      {
       "f": "Ein Unfall auf dem Weg zur Arbeit oder nach Hause heißt …",
       "o": [
        "Wegeunfall.",
        "Unterwegsunfall.",
        "Arbeitswegunfall.",
        "Straßenfall."
       ]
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
       "f": "Was macht der Betriebsrat?",
       "o": [
        "Er vertritt die Interessen der Beschäftigten.",
        "Er zahlt die Gehälter aus.",
        "Er stellt neue Mitarbeitende ein.",
        "Er leitet die Firma."
       ]
      },
      {
       "f": "Ich habe einen Antrag ___ Elterngeld gestellt.",
       "o": [
        "auf",
        "für",
        "nach",
        "um"
       ]
      },
      {
       "f": "Ein Kunde hat sich lange beraten lassen, kann sich aber noch nicht entscheiden. Was ist eine gute Reaktion?",
       "o": [
        "Kein Problem. Hier ist meine Karte – melden Sie sich gern, wenn Sie Fragen haben.",
        "Dann haben Sie meine Zeit verschwendet.",
        "Sie müssen sich jetzt entscheiden.",
        "Dann gehen Sie bitte."
       ]
      },
      {
       "f": "Wir haben Ihre Bestellung erhalten. Wir kümmern uns sofort ___.",
       "o": [
        "darum",
        "dafür",
        "daran",
        "davon"
       ]
      },
      {
       "f": "„Die Bewohner profitieren nicht davon.“ → Er meinte, die Bewohner ___ nicht davon profitieren.",
       "o": [
        "würden",
        "profitieren",
        "werden",
        "würde"
       ]
      },
      {
       "f": "Welcher Satz folgt der Regel „pro Satz eine Information“?",
       "o": [
        "Herzlichen Dank für Ihre Mail vom 18.8. Wir liefern selbstverständlich auch in die Schweiz.",
        "Sie haben uns ja letzte Woche eine Mail, die ich leider erst heute lesen konnte, weil ich in Urlaub war, geschrieben, in der Sie wissen wollten, ob wir auch in die Schweiz liefern.",
        "Mail, Schweiz, Lieferung, ja.",
        "Ich war im Urlaub und deshalb und weil es so viele Mails gab, habe ich Ihre Frage nicht gelesen."
       ]
      },
      {
       "f": "Ob ich die Stelle bekomme, hängt ___ meinen Deutschkenntnissen ab.",
       "o": [
        "von",
        "an",
        "mit",
        "für"
       ]
      },
      {
       "f": "„Dieser Satz ist lang, umständlich und …“ – Welches Synonym für „lang“ passt?",
       "o": [
        "endlos",
        "kurz",
        "knapp",
        "klar"
       ]
      },
      {
       "f": "Wir sparen Versandkosten, ___ wir Lieferungen bündeln.",
       "o": [
        "indem",
        "dadurch",
        "sodass",
        "obwohl"
       ]
      },
      {
       "f": "___, dass ich kein Fleisch esse, ernähre ich mich gesünder.",
       "o": [
        "Dadurch",
        "Indem",
        "Damit",
        "Davon"
       ]
      },
      {
       "f": "Ein Unfall auf dem Weg zur Arbeit oder nach Hause heißt …",
       "o": [
        "Wegeunfall.",
        "Unterwegsunfall.",
        "Arbeitswegunfall.",
        "Straßenfall."
       ]
      },
      {
       "f": "Viele Kollegen sind sehr interessiert ___ der neuen Regelung.",
       "o": [
        "an",
        "für",
        "auf",
        "über"
       ]
      },
      {
       "f": "Ich trainiere meine Ausdauer, ___ ich jeden Tag mit dem Rad zur Arbeit fahre.",
       "o": [
        "indem",
        "dadurch",
        "damit",
        "ohne"
       ]
      },
      {
       "f": "Eine Kundin hat eine Frage zu einem Gerät, aber Sie kennen sich damit nicht aus. Was ist am besten?",
       "o": [
        "Ich hole Ihnen gern einen Kollegen, der sich damit genau auskennt.",
        "Das weiß ich nicht.",
        "Lesen Sie doch die Anleitung.",
        "Ich rate einfach mal: Ja."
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
     "karten": [K("Eine Reklamation bearbeiten", "Ein Kunde ruft an: Die bestellte Ware ist beschädigt. Du nimmst die Reklamation an.", ["Das tut mir sehr leid.", "Dadurch, dass … , ist …", "Wir können Ihnen anbieten, …"], "Du bist der Kunde. Du bist verärgert und möchtest schnell Ersatz.", ["Ich habe … bestellt und …", "Ich erwarte, dass …", "Bis wann bekomme ich …?"]),
K("Ein Gerät erklären", "Erkläre einem neuen Kollegen, wie die Kaffeemaschine/der Drucker im Büro funktioniert.", ["Zuerst musst du …", "Dann wird … gedrückt.", "Achtung: Man darf nie …"], "Du bist neu. Frag nach, wenn etwas unklar ist, und wiederhole mit eigenen Worten.", ["Habe ich richtig verstanden, dass …?", "Was passiert, wenn …?", "Also, zuerst …"]),
K("Was hat die Chefin gesagt?", "Du warst nicht in der Besprechung. Frag deine Kollegin, was die Chefin zum Dienstplan gesagt hat.", ["Was hat sie zum Dienstplan gesagt?", "Hat sie gesagt, ob …?", "Und was ist mit …?"], "Berichte in indirekter Rede.", ["Sie hat gesagt, der Plan sei …", "Wir müssten …", "Sie wolle …"])]
    },
    {
     "id": "sp3c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 8,
     "items": [
      {
       "f": "„Weil wir hochwertige Materialien verwenden, halten die Boards lange.“ – Mit dadurch, dass:",
       "o": [
        "Dadurch, dass wir hochwertige Materialien verwenden, halten die Boards lange.",
        "Dadurch, dass wir verwenden hochwertige Materialien, halten die Boards lange.",
        "Dadurch wir hochwertige Materialien verwenden, dass die Boards lange halten.",
        "Indem dass wir hochwertige Materialien verwenden, halten die Boards lange."
       ]
      },
      {
       "f": "„Die Vorgesetzten haben die Regeln zu schnell gemacht.“ → Sie sagte, die Vorgesetzten ___ die Regeln zu schnell gemacht.",
       "o": [
        "hätten",
        "haben",
        "habe",
        "seien"
       ]
      },
      {
       "f": "Ein Kunde möchte einen Fernseher kaufen und fragt nach einem Rabatt. Sie dürfen auf ältere Modelle Nachlass geben. Was sagen Sie?",
       "o": [
        "Auf dieses Modell leider nicht, aber das Vorjahresmodell kann ich Ihnen 15 % günstiger anbieten.",
        "Rabatt? Das gibt es bei uns nicht.",
        "Kaufen Sie doch im Internet.",
        "Fragen Sie morgen noch mal."
       ]
      },
      {
       "f": "„Das System ist zu kompliziert.“ → Sie meinte, das System ___ zu kompliziert.",
       "o": [
        "sei",
        "ist",
        "wäre gewesen",
        "seien"
       ]
      },
      {
       "f": "Die Kinder sind sehr neugierig ___ den Ausflug.",
       "o": [
        "auf",
        "an",
        "nach",
        "für"
       ]
      },
      {
       "f": "Die Chefin sagte, sie ___ morgen nicht im Büro.",
       "o": [
        "sei",
        "ist gewesen",
        "seien",
        "wäre gewesen"
       ]
      },
      {
       "f": "Ein Unfall bei der Arbeit oder auf dem Weg zur Arbeit heißt …",
       "o": [
        "Arbeitsunfall.",
        "Arbeitsfall.",
        "Unfallarbeit.",
        "Werkunfall."
       ]
      },
      {
       "f": "Welcher Satz ist freundlich und nicht floskelhaft?",
       "o": [
        "Haben Sie noch Fragen? Dann rufen Sie mich gern unter 0431-2210 an.",
        "Bezugnehmend auf Ihr Schreiben teilen wir Ihnen mit, …",
        "Bei Rückfragen stehen wir Ihnen selbstverständlich jederzeit zur Verfügung.",
        "Wir verbleiben hochachtungsvoll."
       ]
      },
      {
       "f": "„Ich habe keine Zeit.“ → Er sagte, er ___ keine Zeit.",
       "o": [
        "habe",
        "hat",
        "hätte gehabt",
        "haben"
       ]
      },
      {
       "f": "Ein Lieferant hat nicht genug Ware und kann nicht liefern. Er hat einen …",
       "o": [
        "Lieferengpass.",
        "Lieferschein.",
        "Liefertermin.",
        "Lieferwagen."
       ]
      },
      {
       "f": "Ein blaues rundes Schild mit Sicherheitsschuhen bedeutet:",
       "o": [
        "Hier muss man Sicherheitsschuhe tragen.",
        "Hier sind Schuhe verboten.",
        "Hier kann man Schuhe kaufen.",
        "Achtung, Schuhe können rutschen."
       ]
      },
      {
       "f": "Was ist eine Mindmap?",
       "o": [
        "eine Skizze mit Stichwörtern um ein zentrales Thema",
        "ein Antrag bei einer Behörde",
        "eine Landkarte",
        "ein langer Fließtext"
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "gesund4",
   "sitzung": 4,
   "icon": "💚",
   "titel": "L9 · Gesund und zufrieden im Job",
   "minuten": 29,
   "tafel": [
    {
     "titel": "Nominalisierung von Verben",
     "html": "<ul><li><b>Verb ohne Endung</b> (mit/ohne Vokaländerung): ausbauen → der Ausbau · auswählen → die Auswahl</li><li><b>das + Infinitiv:</b> fehlen → das Fehlen · essen → das Essen</li><li><b>die + -ung:</b> fördern → die Förderung · optimieren → die Optimierung</li><li><b>der/die + -er/-erin:</b> mitarbeiten → der Mitarbeiter / die Mitarbeiterin</li><li><b>die/der + -e:</b> folgen → die Folge · helfen → die Hilfe</li><li><b>die/das + -(t)nis:</b> erkennen → die Erkenntnis · ergeben → das Ergebnis</li><li><b>die + -(t)ion:</b> motivieren → die Motivation</li><li><b>Akkusativergänzung</b> wird zum <b>Genitiv</b>: Die Firma führt einen Gesundheitstag ein. → die Einführung <b>eines Gesundheitstages</b> durch die Firma</li><li><b>Ohne Artikelwort</b> → <b>von + D</b>: Referenten vermitteln Strategien. → die Vermittlung <b>von Strategien</b> durch Referenten</li></ul>"
    },
    {
     "titel": "Einen Vortrag halten",
     "html": "<ul><li><b>Einleitung:</b> Ich spreche über das Thema … · Mein Thema lautet … · Bei mir geht es um …</li><li><b>Hauptteil:</b> Das ist für mich besonders wichtig, weil … · Ich brauche unbedingt … · Ohne … könnte ich nicht gut arbeiten. · Für mich gehört … auf jeden Fall dazu.</li><li><b>Schluss:</b> Zusammenfassend möchte ich sagen, … · Abschließend möchte ich noch erwähnen, dass … · Lassen Sie mich zum Schluss noch sagen: …</li></ul>"
    },
    {
     "titel": "Modalpartikeln",
     "html": "<ul><li>Typisch für die <b>gesprochene</b> Sprache. Sie <b>verstärken</b> oder schwächen Gefühle und Absichten ab. Meist stehen sie <b>nach dem Verb</b>; die Bedeutung hängt vom <b>Kontext</b> und von der <b>Betonung</b> ab.</li><li><b>aber:</b> Freundlichkeit (Das ist aber schön!) · Überraschung (Das ist aber ungewöhnlich.)</li><li><b>doch:</b> Freundlichkeit (Das mache ich doch gerne.) · Empörung (Das ist doch unmöglich!) · Vorschlag/Ermunterung (Sprich doch mal mit dem Chef!)</li><li><b>ja:</b> Freundlichkeit (Das ist ja toll.) · Überraschung (Hier sind ja die Verträge!) · Empörung (Das ist ja gemein!)</li><li><b>mal:</b> freundliche Aufforderung (Geben Sie mir bitte mal die Zange.)</li><li><b>denn:</b> Freundlichkeit/Interesse in Fragen (Was gibt's denn Neues?) · Überraschung (Wo kommst du denn jetzt her?)</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "gesund1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Ausdrücke?",
     "items": [
      {
       "f": "genervt sein → ?",
       "o": [
        "sich über etwas ärgern, keine Geduld mehr haben",
        "nervös und unruhig sein",
        "traurig sein, weil etwas nicht so ist wie erwartet",
        "ruhig bleiben, auch wenn es Probleme gibt"
       ]
      },
      {
       "f": "erleichtert sein → ?",
       "o": [
        "froh sein, dass etwas Schweres vorbei ist",
        "ruhig bleiben, auch wenn es Probleme gibt",
        "traurig sein, weil etwas nicht so ist wie erwartet",
        "sich über etwas ärgern, keine Geduld mehr haben"
       ]
      },
      {
       "f": "angespannt sein → ?",
       "o": [
        "nervös und unruhig sein",
        "ruhig bleiben, auch wenn es Probleme gibt",
        "froh sein, dass etwas Schweres vorbei ist",
        "traurig sein, weil etwas nicht so ist wie erwartet"
       ]
      },
      {
       "f": "gelassen bleiben → ?",
       "o": [
        "ruhig bleiben, auch wenn es Probleme gibt",
        "nervös und unruhig sein",
        "froh sein, dass etwas Schweres vorbei ist",
        "traurig sein, weil etwas nicht so ist wie erwartet"
       ]
      },
      {
       "f": "enttäuscht sein → ?",
       "o": [
        "traurig sein, weil etwas nicht so ist wie erwartet",
        "froh sein, dass etwas Schweres vorbei ist",
        "sich über etwas ärgern, keine Geduld mehr haben",
        "ruhig bleiben, auch wenn es Probleme gibt"
       ]
      }
     ]
    },
    {
     "id": "gesund2",
     "typ": "sortieren",
     "titel": "Zu welchem Vorschlag gehört das?",
     "minuten": 4,
     "anleitung": "Zu welchem Vorschlag gehört das?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Gesundheitstag"
      },
      {
       "k": "1",
       "t": "Stressseminar"
      },
      {
       "k": "2",
       "t": "Kantine"
      }
     ],
     "items": [
      {
       "t": "Übungen zum richtigen Heben und Tragen",
       "k": "0"
      },
      {
       "t": "Vorsorgeuntersuchungen",
       "k": "0"
      },
      {
       "t": "Strategien zur Stressbewältigung",
       "k": "1"
      },
      {
       "t": "praktische Übungen mit erfahrenen Referenten",
       "k": "1"
      },
      {
       "t": "ein ausgewogener Speiseplan",
       "k": "2"
      },
      {
       "t": "ein Zuschuss für besseres Essen",
       "k": "2"
      }
     ]
    },
    {
     "id": "gesund3",
     "typ": "wahl",
     "titel": "Grammatik: Nominalisierung von Verben",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ein verärgerter Fluggast schimpft am Schalter. Was ist eine professionelle Reaktion?",
       "o": [
        "Ich verstehe Ihren Ärger. Ich schaue sofort, welche Möglichkeiten es gibt.",
        "Schreien Sie nicht so!",
        "Das ist nicht mein Problem.",
        "Dann fliegen Sie eben mit einer anderen Firma."
       ]
      },
      {
       "f": "„Vorbeugen“ bedeutet …",
       "o": [
        "etwas tun, damit ein Problem gar nicht erst entsteht.",
        "sich nach vorne beugen.",
        "einen Fehler zugeben.",
        "eine Krankheit behandeln."
       ]
      },
      {
       "f": "„Die Firma führt einen Gesundheitstag ein.“ → die Einführung ___ durch die Firma",
       "o": [
        "eines Gesundheitstages",
        "einen Gesundheitstag",
        "von einen Gesundheitstag",
        "einem Gesundheitstag"
       ]
      },
      {
       "f": "„Referenten vermitteln Strategien.“ → die Vermittlung ___ durch Referenten",
       "o": [
        "von Strategien",
        "der Strategien von",
        "Strategien",
        "für Strategien"
       ]
      },
      {
       "f": "„Wir wollen die Bedingungen am Arbeitsplatz optimieren.“ – Welche Notiz passt?",
       "o": [
        "Optimierung der Bedingungen am Arbeitsplatz",
        "Optimieren Bedingungen Arbeitsplatz wollen",
        "die Bedingungen optimiert",
        "Bedingung der Optimierung"
       ]
      },
      {
       "f": "Sie sollen die Antwort einer Person zusammenfassen. Was ist richtig?",
       "o": [
        "nur die Hauptinformationen frei wiedergeben",
        "alles Wort für Wort nacherzählen",
        "die eigenen Notizen ablesen",
        "die eigene Meinung statt der Antwort sagen"
       ]
      },
      {
       "f": "Das ist ein super Job! Bewirb dich ___ einfach! (Vorschlag)",
       "o": [
        "doch",
        "denn",
        "aber",
        "ja"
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
        "ich",
        "war",
        "total erleichtert",
        "als",
        "die Kundin",
        "endlich",
        "zufrieden",
        "war"
       ],
       "a": [
        "ich war total erleichtert als die Kundin endlich zufrieden war"
       ],
       "p": "."
      },
      {
       "w": [
        "er",
        "ist",
        "der Ansicht",
        "dass",
        "auch",
        "die Mitarbeitenden",
        "für ein gutes Klima",
        "sorgen müssen"
       ],
       "a": [
        "er ist der Ansicht dass auch die Mitarbeitenden für ein gutes Klima sorgen müssen"
       ],
       "p": "."
      },
      {
       "w": [
        "Hiermit",
        "kündige",
        "ich",
        "mein Arbeitsverhältnis",
        "fristgerecht",
        "zum 30. Juni"
       ],
       "a": [
        "Hiermit kündige ich mein Arbeitsverhältnis fristgerecht zum 30. Juni"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "gesund5",
     "typ": "sortieren",
     "titel": "Zu welchem Bereich gehört das Wort?",
     "minuten": 4,
     "anleitung": "Zu welchem Bereich gehört das Wort?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Team"
      },
      {
       "k": "1",
       "t": "Bezahlung"
      },
      {
       "k": "2",
       "t": "Arbeitszeiten"
      },
      {
       "k": "3",
       "t": "Weiterbildung"
      }
     ],
     "items": [
      {
       "t": "hilfsbereit",
       "k": "0"
      },
      {
       "t": "der Zusammenhalt",
       "k": "0"
      },
      {
       "t": "die Wertschätzung",
       "k": "0"
      },
      {
       "t": "die Prämie",
       "k": "1"
      },
      {
       "t": "das Urlaubsgeld",
       "k": "1"
      },
      {
       "t": "der Tarif",
       "k": "1"
      },
      {
       "t": "die Gleitzeit",
       "k": "2"
      },
      {
       "t": "die Überstunden",
       "k": "2"
      },
      {
       "t": "der Freizeitausgleich",
       "k": "2"
      },
      {
       "t": "die Schulung",
       "k": "3"
      }
     ]
    },
    {
     "id": "gesund6",
     "typ": "wahl",
     "titel": "Grammatik: Einen Vortrag halten",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Ich finde das Vorgehen interessant. Wie macht man das ___ genau? (Interesse)",
       "o": [
        "denn",
        "doch",
        "mal",
        "aber"
       ]
      },
      {
       "f": "Ich kann das nicht allein. Hilf mir bitte ___! (freundliche Aufforderung)",
       "o": [
        "mal",
        "denn",
        "aber",
        "ja"
       ]
      },
      {
       "f": "Du willst schon wieder früher gehen? Das kannst du ___ nicht machen! (Empörung)",
       "o": [
        "doch",
        "mal",
        "denn",
        "aber gerne"
       ]
      },
      {
       "f": "Das ist ___ großartig! Danke für die tolle Vorarbeit. (Freundlichkeit)",
       "o": [
        "ja",
        "denn",
        "mal",
        "doch nicht"
       ]
      },
      {
       "f": "Sie möchten mit einem Kollegen über ein privates Problem sprechen. Was sagen Sie?",
       "o": [
        "Können wir mal unter vier Augen sprechen? Das bleibt aber bitte unter uns.",
        "Ich erzähle das gleich allen.",
        "Schreib das bitte ins Protokoll.",
        "Ruf doch die Chefin an."
       ]
      },
      {
       "f": "Lea hat vier Wochen Kündigungsfrist zum Monatsende. Sie gibt die Kündigung am 10. Mai ab. Wann endet ihr Arbeitsverhältnis frühestens?",
       "o": [
        "am 30. Juni",
        "am 31. Mai",
        "am 10. Juni",
        "am 7. Juni"
       ]
      },
      {
       "f": "Ein qualifiziertes Arbeitszeugnis …",
       "o": [
        "beschreibt auch die Leistung und das Verhalten.",
        "nennt nur die Dauer der Beschäftigung.",
        "ist eine Gehaltsabrechnung.",
        "ist eine Kündigung durch den Chef."
       ]
      }
     ]
    }
   ]
  },
  {
   "id": "arbeit4",
   "sitzung": 4,
   "icon": "🤖",
   "titel": "L10 · Arbeitswelt von morgen",
   "minuten": 33,
   "tafel": [
    {
     "titel": "Partizipien als Adjektive",
     "html": "<ul><li>Partizipien können als <b>Adjektive</b> gebraucht werden. Vor einem Nomen brauchen sie eine <b>Adjektivendung</b>.</li><li><b>Partizip I</b> (Infinitiv + d): aktiv, <b>gleichzeitig</b> – selbstfahrende Busse = Busse, die selbst fahren</li><li><b>Partizip II</b>: meist <b>passiv</b>, gleichzeitig oder <b>vorher</b> – die von Robotern unterstützten Kinder = die Kinder, die von Robotern unterstützt werden</li><li>Vor dem Partizip können <b>Erweiterungen</b> stehen: der fließend drei Sprachen sprechende Roboter</li></ul>"
    },
    {
     "titel": "Bescheide verstehen – Widerspruch einlegen",
     "html": "<ul><li>Zuerst die <b>entscheidende Information</b> suchen: Bewilligung oder Ablehnung? Oft steht sie schon im Betreff.</li><li><b>Ablehnungsbescheid:</b> Dem Antrag kann nicht entsprochen werden. = Der Antrag wird abgelehnt.</li><li><b>Rechtsbehelfsbelehrung:</b> Gegen diesen Bescheid ist der Widerspruch zulässig – schriftlich, meist <b>binnen eines Monats</b>.</li><li><b>Widerspruch:</b> Ihr Bescheid vom … · Aktenzeichen … · gegen den oben genannten Bescheid lege ich hiermit Widerspruch ein. · Begründung: … · Nachweise sind beigefügt. · Ich bitte Sie, den Bescheid nochmals zu prüfen.</li></ul>"
    },
    {
     "titel": "Der Konnektor während",
     "html": "<ul><li><b>temporal</b> (gleichzeitig): <b>Während</b> ich arbeite, höre ich Musik.</li><li><b>adversativ</b> (Gegensatz): <b>Während</b> die einen einen festen Berufswunsch haben, wissen andere es nicht.</li><li>Nebensatz – das Verb steht <b>am Ende</b>.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "arbeit1",
     "typ": "wahl",
     "titel": "Wortschatz",
     "minuten": 3,
     "anleitung": "Was bedeuten die Ausdrücke?",
     "items": [
      {
       "f": "die Umschulung → ?",
       "o": [
        "man lernt einen ganz neuen Beruf",
        "eine Person mit Berufsausbildung oder Studium",
        "auch in vielen Jahren noch gebraucht",
        "von Maschinen erledigt"
       ]
      },
      {
       "f": "die Fachkraft → ?",
       "o": [
        "eine Person mit Berufsausbildung oder Studium",
        "man lernt einen ganz neuen Beruf",
        "auch in vielen Jahren noch gebraucht",
        "ein Bereich der Wirtschaft"
       ]
      },
      {
       "f": "automatisiert → ?",
       "o": [
        "von Maschinen erledigt",
        "ein Bereich der Wirtschaft",
        "man lernt einen ganz neuen Beruf",
        "auch in vielen Jahren noch gebraucht"
       ]
      },
      {
       "f": "die Branche → ?",
       "o": [
        "ein Bereich der Wirtschaft",
        "von Maschinen erledigt",
        "eine Person mit Berufsausbildung oder Studium",
        "man lernt einen ganz neuen Beruf"
       ]
      },
      {
       "f": "zukunftssicher → ?",
       "o": [
        "auch in vielen Jahren noch gebraucht",
        "von Maschinen erledigt",
        "man lernt einen ganz neuen Beruf",
        "eine Person mit Berufsausbildung oder Studium"
       ]
      }
     ]
    },
    {
     "id": "arbeit2",
     "typ": "sortieren",
     "titel": "Lesen Sie die Texte. Welche Überschrift passt?",
     "minuten": 4,
     "anleitung": "Lesen Sie die Texte. Welche Überschrift passt?",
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
       "t": "Ersetzen Roboter unsere Jobs?",
       "k": "0"
      },
      {
       "t": "Unterwegs ohne Fahrer",
       "k": "1"
      },
      {
       "t": "Im Klassenzimmer, obwohl im Krankenhaus",
       "k": "2"
      },
      {
       "t": "Hilfe für Pflege und Betreuung",
       "k": "3"
      }
     ]
    },
    {
     "id": "arbeit3",
     "typ": "wahl",
     "titel": "Grammatik: Partizipien als Adjektive",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "Im Supermarkt gibt es immer mehr Kassen, an denen die Kunden selbst scannen. Das nennt man …",
       "o": [
        "Selbstbedienungskassen.",
        "Kassenautomaten für Mitarbeiter.",
        "Bargeldkassen.",
        "Sammelkassen."
       ]
      },
      {
       "f": "Fahrzeuge, die ohne Fahrer fahren, nennt man …",
       "o": [
        "autonom.",
        "automatisch gestartet.",
        "fahrerfreundlich.",
        "elektrisch."
       ]
      },
      {
       "f": "„Ein selbstständig denkender Roboter bringt das Essen.“ = Ein Roboter, ___, bringt das Essen.",
       "o": [
        "der selbstständig denkt",
        "der selbstständig gedacht wird",
        "den selbstständig denkt",
        "der selbstständig gedacht hat"
       ]
      },
      {
       "f": "„Die von Robotern unterstützten Kinder nehmen am Unterricht teil.“ = Die Kinder, ___, nehmen am Unterricht teil.",
       "o": [
        "die von Robotern unterstützt werden",
        "die Roboter unterstützen",
        "die von Robotern unterstützen",
        "denen von Robotern unterstützt werden"
       ]
      },
      {
       "f": "„Roboter, die Emotionen zeigen, faszinieren viele Menschen.“ →",
       "o": [
        "Emotionen zeigende Roboter faszinieren viele Menschen.",
        "Emotionen gezeigte Roboter faszinieren viele Menschen.",
        "Zeigende Emotionen Roboter faszinieren viele Menschen.",
        "Emotionen zeigenden Roboter faszinieren viele Menschen."
       ]
      },
      {
       "f": "„Ein autonomer Bus, der lange getestet wurde, wird jetzt eingesetzt.“ →",
       "o": [
        "Ein lange getesteter autonomer Bus wird jetzt eingesetzt.",
        "Ein lange testender autonomer Bus wird jetzt eingesetzt.",
        "Ein getestet langer autonomer Bus wird jetzt eingesetzt.",
        "Ein lange getestete autonomer Bus wird jetzt eingesetzt."
       ]
      },
      {
       "f": "„Geräte, die von Robotern gebaut werden, haben weniger Defekte.“ →",
       "o": [
        "Von Robotern gebaute Geräte haben weniger Defekte.",
        "Von Robotern bauende Geräte haben weniger Defekte.",
        "Robotern gebaute Geräte haben weniger Defekte.",
        "Von Robotern gebauten Geräte haben weniger Defekte."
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
        "der",
        "fließend",
        "drei Sprachen",
        "sprechende",
        "Roboter"
       ],
       "a": [
        "der fließend drei Sprachen sprechende Roboter"
       ],
       "p": "."
      },
      {
       "w": [
        "der",
        "gestern",
        "von beiden Seiten",
        "unterschriebene",
        "Vertrag"
       ],
       "a": [
        "der gestern von beiden Seiten unterschriebene Vertrag"
       ],
       "p": "."
      },
      {
       "w": [
        "Innerhalb",
        "der letzten Jahre",
        "sind",
        "viele neue Berufe",
        "entstanden"
       ],
       "a": [
        "Innerhalb der letzten Jahre sind viele neue Berufe entstanden"
       ],
       "p": "."
      },
      {
       "w": [
        "während",
        "meine Freunde",
        "eine Ausbildung",
        "machen",
        "studiere",
        "ich",
        "Informatik"
       ],
       "a": [
        "während meine Freunde eine Ausbildung machen studiere ich Informatik"
       ],
       "p": "."
      }
     ]
    },
    {
     "id": "arbeit5",
     "typ": "sortieren",
     "titel": "Vorteil oder Nachteil von Robotern?",
     "minuten": 4,
     "anleitung": "Vorteil oder Nachteil von Robotern?",
     "hinweis": "Lies jede Aussage genau.",
     "koerbe": [
      {
       "k": "0",
       "t": "Vorteil"
      },
      {
       "k": "1",
       "t": "Nachteil"
      }
     ],
     "items": [
      {
       "t": "Sie entlasten das Personal bei schweren Arbeiten.",
       "k": "0"
      },
      {
       "t": "Arbeitsplätze können wegfallen.",
       "k": "1"
      },
      {
       "t": "Sie arbeiten sehr genau und werden nicht müde.",
       "k": "0"
      },
      {
       "t": "Menschliche Nähe kann eine Maschine nicht ersetzen.",
       "k": "1"
      },
      {
       "t": "Kranke Kinder bleiben mit ihrer Klasse in Kontakt.",
       "k": "0"
      },
      {
       "t": "Die Anschaffung ist sehr teuer.",
       "k": "1"
      }
     ]
    },
    {
     "id": "arbeit6",
     "typ": "wahl",
     "titel": "Grammatik: Bescheide verstehen – Widerspruch einlegen",
     "minuten": 5,
     "anleitung": "Welche Lösung passt?",
     "items": [
      {
       "f": "„Ihrem Antrag kann nicht entsprochen werden.“ bedeutet …",
       "o": [
        "Ihr Antrag wird abgelehnt.",
        "Ihr Antrag ist angekommen.",
        "Ihr Antrag wird bewilligt.",
        "Ihr Antrag ist unvollständig."
       ]
      },
      {
       "f": "___ des hohen Gehalts sucht Abed eine neue Stelle.",
       "o": [
        "Trotz",
        "Dank",
        "Wegen",
        "Innerhalb"
       ]
      },
      {
       "f": "Dank ___ guten Ausbildung findet Lina problemlos einen Job.",
       "o": [
        "einer",
        "eine",
        "einem",
        "ein"
       ]
      },
      {
       "f": "Infolge ___ großen Belastung werden viele Mitarbeitende krank.",
       "o": [
        "der",
        "die",
        "den",
        "dem"
       ]
      },
      {
       "f": "Wegen ___ netten Chefs hat Tom viel Spaß an der Arbeit.",
       "o": [
        "des",
        "dem",
        "den",
        "der"
       ]
      },
      {
       "f": "Ein Schein, mit dem die Agentur für Arbeit einen Kurs bezahlt, heißt …",
       "o": [
        "Bildungsgutschein.",
        "Bildungsurlaub.",
        "Kursausweis.",
        "Lehrbrief."
       ]
      },
      {
       "f": "Sie möchten bei Ihrer Chefin mehr Homeoffice erreichen. Was ist am erfolgreichsten?",
       "o": [
        "eine eigene Lösung vorschlagen und begründen, warum sie gut für die Arbeit ist",
        "sich beschweren, dass das Büro zu laut ist",
        "einfach zu Hause bleiben",
        "warten, bis die Chefin selbst fragt"
       ]
      }
     ]
    },
    {
     "id": "arbeit7",
     "typ": "bauen",
     "titel": "Noch mehr Sätze bauen",
     "minuten": 4,
     "anleitung": "Bau den Satz aus den Bausteinen.",
     "hinweis": "Achte auf die Position des Verbs.",
     "items": [
      {
       "w": [
        "Gegen",
        "den Bescheid",
        "vom 2. September",
        "lege",
        "ich",
        "hiermit",
        "Widerspruch",
        "ein"
       ],
       "a": [
        "Gegen den Bescheid vom 2. September lege ich hiermit Widerspruch ein"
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
       "f": "Sie sollen die Antwort einer Person zusammenfassen. Was ist richtig?",
       "o": [
        "nur die Hauptinformationen frei wiedergeben",
        "alles Wort für Wort nacherzählen",
        "die eigenen Notizen ablesen",
        "die eigene Meinung statt der Antwort sagen"
       ]
      },
      {
       "f": "Ein verärgerter Fluggast schimpft am Schalter. Was ist eine professionelle Reaktion?",
       "o": [
        "Ich verstehe Ihren Ärger. Ich schaue sofort, welche Möglichkeiten es gibt.",
        "Schreien Sie nicht so!",
        "Das ist nicht mein Problem.",
        "Dann fliegen Sie eben mit einer anderen Firma."
       ]
      },
      {
       "f": "Im Supermarkt gibt es immer mehr Kassen, an denen die Kunden selbst scannen. Das nennt man …",
       "o": [
        "Selbstbedienungskassen.",
        "Kassenautomaten für Mitarbeiter.",
        "Bargeldkassen.",
        "Sammelkassen."
       ]
      },
      {
       "f": "Sie möchten bei Ihrer Chefin mehr Homeoffice erreichen. Was ist am erfolgreichsten?",
       "o": [
        "eine eigene Lösung vorschlagen und begründen, warum sie gut für die Arbeit ist",
        "sich beschweren, dass das Büro zu laut ist",
        "einfach zu Hause bleiben",
        "warten, bis die Chefin selbst fragt"
       ]
      },
      {
       "f": "„Vorbeugen“ bedeutet …",
       "o": [
        "etwas tun, damit ein Problem gar nicht erst entsteht.",
        "sich nach vorne beugen.",
        "einen Fehler zugeben.",
        "eine Krankheit behandeln."
       ]
      },
      {
       "f": "___ des hohen Gehalts sucht Abed eine neue Stelle.",
       "o": [
        "Trotz",
        "Dank",
        "Wegen",
        "Innerhalb"
       ]
      },
      {
       "f": "Wegen ___ netten Chefs hat Tom viel Spaß an der Arbeit.",
       "o": [
        "des",
        "dem",
        "den",
        "der"
       ]
      },
      {
       "f": "Fahrzeuge, die ohne Fahrer fahren, nennt man …",
       "o": [
        "autonom.",
        "automatisch gestartet.",
        "fahrerfreundlich.",
        "elektrisch."
       ]
      },
      {
       "f": "Eine Kollegin hat Angst vor Bewerbungsgesprächen. Was raten Sie?",
       "o": [
        "An deiner Stelle würde ich ein Bewerbungstraining machen.",
        "Bewirb dich am besten gar nicht.",
        "Das ist dein Problem.",
        "Ich bin mir nicht sicher, ob …"
       ]
      },
      {
       "f": "Lea hat vier Wochen Kündigungsfrist zum Monatsende. Sie gibt die Kündigung am 10. Mai ab. Wann endet ihr Arbeitsverhältnis frühestens?",
       "o": [
        "am 30. Juni",
        "am 31. Mai",
        "am 10. Juni",
        "am 7. Juni"
       ]
      },
      {
       "f": "Wie lange hat man normalerweise Zeit für einen Widerspruch?",
       "o": [
        "einen Monat",
        "eine Woche",
        "ein Jahr",
        "drei Tage"
       ]
      },
      {
       "f": "Das ist ___ großartig! Danke für die tolle Vorarbeit. (Freundlichkeit)",
       "o": [
        "ja",
        "denn",
        "mal",
        "doch nicht"
       ]
      },
      {
       "f": "„Die Firma führt einen Gesundheitstag ein.“ → die Einführung ___ durch die Firma",
       "o": [
        "eines Gesundheitstages",
        "einen Gesundheitstag",
        "von einen Gesundheitstag",
        "einem Gesundheitstag"
       ]
      },
      {
       "f": "„Herr Lenz, kommen Sie bitte ___ kurz in mein Büro?“",
       "o": [
        "mal",
        "denn",
        "ja",
        "aber"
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
     "karten": [K("Mitarbeitergespräch", "Du hast ein Mitarbeitergespräch. Sprich über deine Ziele und einen Wunsch (z. B. Weiterbildung).", ["Mir ist wichtig, dass …", "Ich würde gern …", "Könnte die Firma mich dabei unterstützen?"], "Du bist Vorgesetzte/r. Gib positives Feedback und einen Kritikpunkt.", ["Mir gefällt besonders, dass …", "Was ich mir wünschen würde: …", "Was brauchen Sie dafür?"]),
K("Roboter im Betrieb – ja oder nein?", "Deine Firma will Roboter im Lager einsetzen. Du bist dafür.", ["Ich bin dafür, weil …", "Die eingesetzten Roboter könnten …", "Während …, können wir …"], "Du bist dagegen. Nenne Bedenken (Arbeitsplätze, Kosten).", ["Ich habe Bedenken, weil …", "Wegen der hohen Kosten …", "Was passiert mit …?"]),
K("Widerspruch einlegen", "Du hast einen Bescheid bekommen, mit dem du nicht einverstanden bist. Besprich mit einer Beraterin, was du tun kannst.", ["Ich habe einen Bescheid bekommen, in dem …", "Ich bin nicht einverstanden, weil …", "Wie kann ich Widerspruch einlegen?"], "Du bist Beraterin. Erkläre die Frist und die nächsten Schritte.", ["Innerhalb eines Monats …", "Sie müssen schriftlich …", "Wichtig ist, dass …"])]
    },
    {
     "id": "sp4c",
     "typ": "quiz",
     "auto": 20,
     "titel": "Abschluss-Quiz",
     "minuten": 8,
     "items": [
      {
       "f": "Das ist ein super Job! Bewirb dich ___ einfach! (Vorschlag)",
       "o": [
        "doch",
        "denn",
        "aber",
        "ja"
       ]
      },
      {
       "f": "Trotz ___ Regens fand das Firmenfest draußen statt.",
       "o": [
        "des",
        "dem",
        "den",
        "die"
       ]
      },
      {
       "f": "Ich finde das Vorgehen interessant. Wie macht man das ___ genau? (Interesse)",
       "o": [
        "denn",
        "doch",
        "mal",
        "aber"
       ]
      },
      {
       "f": "„Ein Kunde hat sich beschwert, Sie seien unfreundlich gewesen.“ – Welche Reaktion ist konstruktiv?",
       "o": [
        "Ich kann gut verstehen, dass Sie das ansprechen müssen. Ich war in Eile – das tut mir leid.",
        "Der Kunde lügt.",
        "Das interessiert mich nicht.",
        "Dann suchen Sie sich doch jemand anderen."
       ]
      },
      {
       "f": "„Ein autonomer Bus, der lange getestet wurde, wird jetzt eingesetzt.“ →",
       "o": [
        "Ein lange getesteter autonomer Bus wird jetzt eingesetzt.",
        "Ein lange testender autonomer Bus wird jetzt eingesetzt.",
        "Ein getestet langer autonomer Bus wird jetzt eingesetzt.",
        "Ein lange getestete autonomer Bus wird jetzt eingesetzt."
       ]
      },
      {
       "f": "Ich kann das nicht allein. Hilf mir bitte ___! (freundliche Aufforderung)",
       "o": [
        "mal",
        "denn",
        "aber",
        "ja"
       ]
      },
      {
       "f": "Infolge ___ großen Belastung werden viele Mitarbeitende krank.",
       "o": [
        "der",
        "die",
        "den",
        "dem"
       ]
      },
      {
       "f": "Sie möchten mit einem Kollegen über ein privates Problem sprechen. Was sagen Sie?",
       "o": [
        "Können wir mal unter vier Augen sprechen? Das bleibt aber bitte unter uns.",
        "Ich erzähle das gleich allen.",
        "Schreib das bitte ins Protokoll.",
        "Ruf doch die Chefin an."
       ]
      },
      {
       "f": "Ein Schein, mit dem die Agentur für Arbeit einen Kurs bezahlt, heißt …",
       "o": [
        "Bildungsgutschein.",
        "Bildungsurlaub.",
        "Kursausweis.",
        "Lehrbrief."
       ]
      },
      {
       "f": "„Ein selbstständig denkender Roboter bringt das Essen.“ = Ein Roboter, ___, bringt das Essen.",
       "o": [
        "der selbstständig denkt",
        "der selbstständig gedacht wird",
        "den selbstständig denkt",
        "der selbstständig gedacht hat"
       ]
      },
      {
       "f": "„Roboter, die Emotionen zeigen, faszinieren viele Menschen.“ →",
       "o": [
        "Emotionen zeigende Roboter faszinieren viele Menschen.",
        "Emotionen gezeigte Roboter faszinieren viele Menschen.",
        "Zeigende Emotionen Roboter faszinieren viele Menschen.",
        "Emotionen zeigenden Roboter faszinieren viele Menschen."
       ]
      },
      {
       "f": "Die ___ Busse fahren nur auf festgelegten Strecken.",
       "o": [
        "selbstfahrenden",
        "selbstgefahrenen",
        "selbstfahrende",
        "selbstfahrend"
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
   "titel": "Finale: Aspekte-Jeopardy",
   "minuten": 30,
   "tafel": [
    {
     "titel": "🏆 Aspekte-Jeopardy",
     "html": "<p>Zum Abschluss spielen wir eine Quiz-Show mit <b>allen Lektionen</b> des Buchs: Glücksrad, Joker, alle antworten mit und können Punkte klauen.</p><p><a class=\"btn\" href=\"aspekte-jeopardy.html?show=1\" target=\"_blank\">▶ Show starten</a> &nbsp; Den TN-Link aus der Show in den Chat kopieren.</p>"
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
