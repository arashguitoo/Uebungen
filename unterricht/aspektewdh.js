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
   "minuten": 34,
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
    },
    {
     "titel": "Telefonieren",
     "html": "<ul><li><b>Begrüßen:</b> Guten Tag, hier spricht … · Mein Name ist …</li><li><b>Grund nennen:</b> Ich rufe an, weil … · Es geht um Folgendes: …</li><li><b>Fragen:</b> Ich würde gern wissen, … · Könnten Sie mir sagen, ob …?</li><li><b>Nachfragen:</b> Könnten Sie das bitte wiederholen? · Habe ich Sie richtig verstanden, dass …? · Sie meinen also, …</li><li><b>Beenden:</b> Vielen Dank für die Auskunft. · Das hat mir sehr geholfen. · Auf Wiederhören!</li></ul>"
    },
    {
     "titel": "Anerkennung – wichtige Wörter",
     "html": "<ul><li>einen Antrag <b>stellen</b> · Zeugnisse übersetzen <b>lassen</b> · Unterlagen <b>einreichen</b> · eine Prüfung <b>ablegen / bestehen</b> · einen Beruf <b>ausüben</b></li><li><b>reglementierter Beruf:</b> Man darf nur mit Anerkennung arbeiten (z. B. Ärztin, Lehrer, Pflegefachfrau).</li><li><b>nicht reglementierter Beruf:</b> Man darf auch ohne Anerkennung arbeiten (z. B. Elektroniker, Bürokauffrau) – die Anerkennung hilft aber bei der Jobsuche.</li><li><b>Bescheid:</b> schriftliche Entscheidung · <b>Anpassungslehrgang:</b> Kurs, der fehlende Inhalte ausgleicht</li><li>Perfekt mit lassen: Sie hat ihr Diplom übersetzen <b>lassen</b> (nicht: gelassen).</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "neuewe1",
     "typ": "wahl",
     "titel": "📖 Lesen: „Jetzt habe ich es schwarz auf weiß“",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "„Jetzt habe ich es schwarz auf weiß“",
      "absaetze": [
       "Tarek Mansour steht in einer Werkstatt in Neumünster und prüft eine Schaltanlage. Der 34-Jährige ist Elektroniker – und das schon seit vielen Jahren. In Ägypten hat er eine dreijährige Ausbildung gemacht und danach acht Jahre in einer Firma für Industrieanlagen gearbeitet.",
       "Als er vor vier Jahren nach Deutschland kam, fand er schnell einen Job als Helfer. „Ich durfte arbeiten, aber nur einfache Aufgaben machen. Das war frustrierend“, erzählt er. Elektroniker ist in Deutschland kein reglementierter Beruf. Man braucht also keine Anerkennung, um in diesem Beruf zu arbeiten. Viele Arbeitgeber wollen aber wissen, ob eine ausländische Ausbildung einer deutschen entspricht.",
       "Deshalb stellte Mansour mit Hilfe einer Beratungsstelle einen Antrag bei der Handwerkskammer. Er ließ seine Zeugnisse übersetzen und reichte Nachweise über seine Berufserfahrung ein. Nach drei Monaten kam der Bescheid: Seine Ausbildung ist teilweise gleichwertig. Es fehlten vor allem Kenntnisse über deutsche Sicherheitsvorschriften.",
       "Mansour machte deshalb eine sechsmonatige Anpassungsqualifizierung in seinem Betrieb. Die Kosten für das Verfahren übernahm das Jobcenter. Seit dem Frühjahr ist seine Ausbildung voll anerkannt – und Mansour arbeitet nicht mehr als Helfer, sondern als Fachkraft. „Jetzt habe ich es schwarz auf weiß“, sagt er und lacht. Sein nächstes Ziel: die Meisterprüfung."
      ]
     },
     "items": [
      {
       "f": "Warum war Tarek Mansour mit seiner ersten Stelle in Deutschland unzufrieden?",
       "o": [
        "Er durfte nur einfache Arbeiten machen.",
        "Er hat zu wenig Geld verdient.",
        "Die Firma war zu weit weg.",
        "Er durfte gar nicht arbeiten."
       ]
      },
      {
       "f": "Was bedeutet „kein reglementierter Beruf“ im Text?",
       "o": [
        "Man darf auch ohne Anerkennung in dem Beruf arbeiten.",
        "Für den Beruf gibt es keine Ausbildung.",
        "Der Beruf ist in Deutschland nicht erlaubt.",
        "Man braucht für den Beruf einen Meistertitel."
       ]
      },
      {
       "f": "Was hat Mansour für den Antrag gemacht?",
       "o": [
        "Er hat Übersetzungen und Nachweise eingereicht.",
        "Er hat eine Prüfung in Ägypten abgelegt.",
        "Er hat einen Deutschkurs auf Muttersprachniveau besucht.",
        "Er hat die Kosten selbst bezahlt."
       ]
      },
      {
       "f": "Was stand im Bescheid?",
       "o": [
        "Seine Ausbildung ist nur zum Teil gleichwertig.",
        "Seine Ausbildung wird nicht anerkannt.",
        "Er muss eine neue Ausbildung machen.",
        "Er darf sofort als Meister arbeiten."
       ]
      },
      {
       "f": "Was hat sich durch die Anerkennung für Mansour verändert?",
       "o": [
        "Er arbeitet jetzt als Fachkraft.",
        "Er hat eine eigene Firma gegründet.",
        "Er hat die Meisterprüfung bestanden.",
        "Er ist zurück nach Ägypten gegangen."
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
     "typ": "wahl",
     "titel": "📖 Lesen: Chat / Forum",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Chat / Forum",
      "absaetze": [
       "Lukas_IT: Eine Woche Homeoffice, eine Woche Büro – für mich ist das ideal. Zu Hause kann ich mich viel besser konzentrieren, weil mich niemand unterbricht. Im Büro nutze ich dann die Zeit für Besprechungen und den Austausch mit dem Team.",
       "Anja_Buchhaltung: Ich sehe das kritisch. Wenn wir uns die Arbeitsplätze teilen, habe ich keinen eigenen Schreibtisch mehr. Wo soll ich meine Unterlagen lassen? Außerdem ist meine Wohnung sehr klein – ich arbeite zu Hause am Küchentisch.",
       "Ömer_Vertrieb: Für Eltern ist die Regelung ein Gewinn. In der Homeoffice-Woche kann ich die Kinder selbst von der Kita abholen. Allerdings muss man sehr diszipliniert sein, damit Arbeit und Familie nicht durcheinanderkommen."
      ]
     },
     "items": [
      {
       "f": "Was ist für Lukas der größte Vorteil des Homeoffice?",
       "o": [
        "Er kann ungestört arbeiten.",
        "Er spart Geld.",
        "Er kann länger schlafen.",
        "Er muss keine Besprechungen machen."
       ]
      },
      {
       "f": "Was kritisiert Anja?",
       "o": [
        "Sie hätte im Büro keinen festen Arbeitsplatz mehr.",
        "Sie müsste öfter ins Büro fahren.",
        "Ihre Kollegen unterbrechen sie ständig.",
        "Sie bekommt kein Jobticket."
       ]
      },
      {
       "f": "Was sagt Ömer über die Regelung?",
       "o": [
        "Sie ist gut für Familien, verlangt aber Disziplin.",
        "Sie ist schlecht für Familien.",
        "Er möchte nur noch im Büro arbeiten.",
        "Seine Kinder gehen nicht mehr in die Kita."
       ]
      },
      {
       "f": "Wer sieht die Regelung eher negativ?",
       "o": [
        "Anja",
        "Lukas",
        "Ömer",
        "alle drei"
       ]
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
    }
   ]
  },
  {
   "id": "derweg1",
   "sitzung": 1,
   "icon": "🪜",
   "titel": "L2 · Der Weg zum Job",
   "minuten": 34,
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
    },
    {
     "titel": "Das Anschreiben",
     "html": "<ul><li>Absender – Empfänger – Ort, Datum – <b>Betreff</b> – Anrede – Einleitung – Qualifikationen – Eintrittstermin – Schlusssatz – Grußformel – Unterschrift</li><li><b>Einleitung:</b> Mit großem Interesse habe ich Ihre Anzeige … gelesen. · Sie suchen …</li><li><b>Qualifikationen:</b> In meiner jetzigen Stelle bin ich für … zuständig. · Dank meiner … bin ich in der Lage, …</li><li><b>Eintritt:</b> Ich könnte meine Stelle zum … antreten. · Ich stehe Ihnen ab sofort zur Verfügung.</li><li><b>Schluss:</b> Über eine Einladung zu einem persönlichen Gespräch freue ich mich sehr.</li></ul>"
    },
    {
     "titel": "Termine am Telefon",
     "html": "<ul><li><b>vereinbaren / ausmachen:</b> Ich hätte gern einen Termin für … · Wann hätten Sie Zeit? · Passt Ihnen Dienstag um 9:30 Uhr?</li><li><b>verschieben / verlegen:</b> Könnten wir den Termin auf Mittwoch verlegen? · Geht es auch einen Tag früher?</li><li><b>absagen:</b> Ich muss den Termin leider absagen, weil …</li><li><b>bestätigen:</b> Gut, dann notiere ich mir: Mittwoch, 10 Uhr.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "derweg1",
     "typ": "wahl",
     "titel": "📖 Lesen: Lebenslauf",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Lebenslauf",
      "absaetze": [
       "**Olena Bondar**\nHolstenstraße 12 · 24103 Kiel · olena.bondar@mail-beispiel.de",
       "**Berufserfahrung**\nseit 03/2023 – Bürokraft (Teilzeit), Sanitätshaus Meier, Kiel\n• Terminvergabe und Telefonzentrale\n• Erstellung von Rechnungen mit DATEV",
       "09/2016–02/2022 – Assistentin der Geschäftsführung, AgroTrans GmbH, Kyjiw\n• Organisation von Geschäftsreisen\n• Korrespondenz auf Ukrainisch, Englisch und Polnisch",
       "**Ausbildung**\n09/2012–06/2016 – Bachelor Betriebswirtschaft, Nationale Universität Kyjiw",
       "**Weiterbildung**\n10/2022–08/2023 – Berufssprachkurs Deutsch (Abschluss B2), Kiel",
       "**EDV-Kenntnisse**\nWord, Excel, Outlook: sehr gut · DATEV: Grundkenntnisse",
       "**Sprachen**\nUkrainisch, Russisch: Muttersprache · Englisch: C1 · Deutsch: B2 · Polnisch: B1"
      ]
     },
     "items": [
      {
       "f": "Wie ist der Lebenslauf aufgebaut?",
       "o": [
        "Die aktuelle Station steht oben.",
        "Die älteste Station steht oben.",
        "Die Stationen sind nach Wichtigkeit sortiert.",
        "Die Stationen sind alphabetisch sortiert."
       ]
      },
      {
       "f": "Wo arbeitet Frau Bondar zurzeit?",
       "o": [
        "in einem Sanitätshaus in Kiel",
        "in einer Firma in Kyjiw",
        "an einer Universität",
        "in einer Sprachschule"
       ]
      },
      {
       "f": "Für welche Stelle passt der Lebenslauf am besten?",
       "o": [
        "Kauffrau für Büromanagement",
        "Köchin",
        "Elektronikerin",
        "Busfahrerin"
       ]
      },
      {
       "f": "Welche Lücke sollte Frau Bondar im Gespräch erklären können?",
       "o": [
        "03/2022 bis 09/2022",
        "09/2012 bis 06/2016",
        "seit 03/2023",
        "10/2022 bis 08/2023"
       ]
      },
      {
       "f": "Was ist bei den EDV-Kenntnissen gut gemacht?",
       "o": [
        "Sie gibt an, wie gut sie die Programme kann.",
        "Sie nennt nur die Namen der Programme.",
        "Sie lässt die Programme ganz weg.",
        "Sie schreibt einfach: „Computer: ja“."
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
     "typ": "wahl",
     "titel": "📖 Lesen: Ausbildungstag „Zukunft Nord“",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Ausbildungstag „Zukunft Nord“",
      "absaetze": [
       "Sie wissen noch nicht, welcher Beruf zu Ihnen passt? Oder möchten Sie sich beruflich neu orientieren? Statt stundenlang im Internet zu suchen, können Sie bei uns mit über 80 Betrieben und Hochschulen direkt ins Gespräch kommen.",
       "Kommen Sie vorbei, um sich über duale Ausbildungen, Berufsfachschulen und duale Studiengänge zu informieren. Viele Betriebe bringen ihre Auszubildenden mit – so erfahren Sie aus erster Hand, wie der Alltag in der Ausbildung aussieht.",
       "Neu in Deutschland? An unserem Infostand erfahren Sie, wie Sie Ihren ausländischen Abschluss anerkennen lassen können.",
       "**14. März, 10–16 Uhr, Stadthalle** · Der Eintritt ist frei.",
       "Tipp: Bringen Sie Ihren Lebenslauf mit – einige Betriebe führen direkt vor Ort kurze Bewerbungsgespräche!"
      ]
     },
     "items": [
      {
       "f": "Was ist der Vorteil des Ausbildungstags?",
       "o": [
        "Man kann direkt mit Betrieben und Hochschulen sprechen.",
        "Man bekommt sofort einen Ausbildungsvertrag.",
        "Man kann dort eine Prüfung ablegen.",
        "Man bekommt Geld für die Fahrt."
       ]
      },
      {
       "f": "Wer erzählt vom Alltag in der Ausbildung?",
       "o": [
        "Auszubildende der Betriebe",
        "die Veranstalter",
        "Lehrkräfte der Berufsschule",
        "die Leute am Infostand"
       ]
      },
      {
       "f": "Was kann man am Infostand erfahren?",
       "o": [
        "wie man einen ausländischen Abschluss anerkennen lässt",
        "wo man günstige Tickets bekommt",
        "wie man einen Lebenslauf schreibt",
        "wo es Deutschkurse gibt"
       ]
      },
      {
       "f": "Warum sollte man einen Lebenslauf mitbringen?",
       "o": [
        "Einige Betriebe führen vor Ort Bewerbungsgespräche.",
        "Man braucht ihn als Eintrittskarte.",
        "Ohne Lebenslauf darf man nicht hinein.",
        "Man bekommt dafür ein Geschenk."
       ]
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
    }
   ]
  },
  {
   "id": "ankomm1",
   "sitzung": 1,
   "icon": "🏢",
   "titel": "L3 · Ankommen im Betrieb",
   "minuten": 34,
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
    },
    {
     "titel": "Verstehen signalisieren und nachfragen",
     "html": "<ul><li><b>Verstehen:</b> Ah ja, das ist klar. · Ach so, ich verstehe. · Ja, das kenne ich auch so.</li><li><b>Nichtverstehen:</b> Entschuldigung, das habe ich nicht ganz verstanden. · Mir ist nicht ganz klar, … · Unklar ist mir noch Folgendes: …</li><li><b>Nachfragen:</b> Habe ich richtig verstanden, dass …? · Könnten Sie das noch einmal wiederholen? · Könnten Sie mir noch mal erklären, …?</li></ul>"
    },
    {
     "titel": "Small Talk",
     "html": "<ul><li><b>Gute Themen:</b> Wetter, Wochenende, Hobbys, Urlaub, Essen, Weg zur Arbeit</li><li><b>Eher vermeiden:</b> Gehalt, Politik, Religion, Krankheiten, Klatsch über Kollegen</li><li><b>Beginnen:</b> Ganz schön kalt heute, oder? · Wie war Ihr Wochenende? · <b>Reagieren:</b> Das klingt spannend! · Ach, das wusste ich gar nicht.</li><li><b>Thema wechseln:</b> Übrigens … · Ach, da fällt mir ein: … · <b>Beenden:</b> Oh, schon so spät! Ich muss los. · Es war nett, Sie zu treffen.</li><li><b>du oder Sie?</b> Normalerweise bietet die ältere oder ranghöhere Person das „Du“ an.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "ankomm1",
     "typ": "wahl",
     "titel": "📖 Lesen: Betreff: Ihr erster Arbeitstag am 3. März",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Betreff: Ihr erster Arbeitstag am 3. März",
      "absaetze": [
       "Sehr geehrte Frau Okafor,",
       "wir freuen uns, Sie als neue Mitarbeiterin in unserem Lager begrüßen zu dürfen. Damit Ihr Start reibungslos klappt, möchten wir an Ihrem ersten Tag zunächst einige Formalitäten klären.",
       "Bitte bringen Sie folgende Unterlagen mit:\n– Ihre Steuer-Identifikationsnummer\n– Ihre Sozialversicherungsnummer\n– eine Mitgliedsbescheinigung Ihrer Krankenkasse\n– Ihre Bankverbindung (IBAN)",
       "Ich erwarte Sie um 7:30 Uhr am Empfang im Erdgeschoss. Nach unserem Gespräch zeigt Ihnen Ihr Teamleiter, Herr Brandt, Ihren Arbeitsplatz und gibt Ihnen Ihre Arbeitskleidung.",
       "Falls Sie vorher noch Fragen haben, erreichen Sie mich unter der Durchwahl -214.",
       "Mit freundlichen Grüßen\nSabine Kroll\nPersonalabteilung"
      ]
     },
     "items": [
      {
       "f": "Was passiert am ersten Arbeitstag zuerst?",
       "o": [
        "Frau Okafor klärt Formalitäten mit der Personalabteilung.",
        "Sie arbeitet sofort im Lager.",
        "Sie bekommt eine Sicherheitsschulung.",
        "Sie lernt alle Abteilungen kennen."
       ]
      },
      {
       "f": "Wo soll sich Frau Okafor melden?",
       "o": [
        "am Empfang im Erdgeschoss",
        "direkt im Lager",
        "bei Herrn Brandt im Büro",
        "in der Kantine"
       ]
      },
      {
       "f": "Wer gibt ihr die Arbeitskleidung?",
       "o": [
        "ihr Teamleiter",
        "Frau Kroll",
        "der Empfang",
        "die Krankenkasse"
       ]
      },
      {
       "f": "Was muss sie NICHT mitbringen?",
       "o": [
        "ein Führungszeugnis",
        "ihre IBAN",
        "ihre Steuer-ID",
        "ihre Sozialversicherungsnummer"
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
     "typ": "wahl",
     "titel": "📖 Lesen: Arbeiten im Großraumbüro",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Arbeiten im Großraumbüro",
      "absaetze": [
       "Damit sich alle in unserem Großraumbüro wohlfühlen, gelten einige einfache Regeln. Es gibt keine festen Arbeitsplätze: Buchen Sie Ihren Schreibtisch bitte am Vortag über die App „DeskPlan“. Am Ende des Tages muss der Tisch leer sein – persönliche Dinge bewahren Sie in Ihrem Schließfach auf.",
       "Telefonate und Videokonferenzen führen Sie bitte nicht am Schreibtisch, sondern in einem der Telefonräume im Flur. Die Räume müssen nicht reserviert werden.",
       "Das Fenster neben Ihrem Platz dürfen Sie gern öffnen, die Klimaanlage wird jedoch zentral gesteuert. Wenn es Ihnen zu warm oder zu kalt ist, wenden Sie sich bitte an die Haustechnik (Durchwahl -150).",
       "In der ersten Woche erhalten Sie außerdem einen Termin bei unserer Betriebsärztin. Die Teilnahme ist freiwillig, wird aber empfohlen."
      ]
     },
     "items": [
      {
       "f": "Die Mitarbeitenden haben einen eigenen, festen Schreibtisch.",
       "o": [
        "falsch",
        "richtig"
       ]
      },
      {
       "f": "Was sollen die Mitarbeitenden bei Telefonaten tun?",
       "o": [
        "in einen Telefonraum gehen",
        "den Telefonraum vorher reservieren",
        "leise am Schreibtisch sprechen"
       ]
      },
      {
       "f": "Wer kümmert sich um die Temperatur?",
       "o": [
        "die Haustechnik",
        "jede Person selbst",
        "die Betriebsärztin"
       ]
      },
      {
       "f": "Der Termin bei der Betriebsärztin ist Pflicht.",
       "o": [
        "falsch",
        "richtig"
       ]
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
       "f": "Sie haben inzwischen eine andere Stelle angenommen und gehen nicht zum Vorstellungsgespräch. Was sagen Sie am Telefon?",
       "o": [
        "Ich muss den Termin leider absagen, weil ich inzwischen eine Zusage bekommen habe.",
        "Können wir den Termin bitte verschieben?",
        "Ich komme ein bisschen später.",
        "Ich hätte gern einen neuen Termin."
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
       "f": "Wenn wir im Labor nicht sorgfältig und ___ arbeiten, kann es gefährlich werden.",
       "o": [
        "gründlich",
        "grundsätzlich",
        "begründet",
        "gründend"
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
       "f": "Die Bescheinigung vom Arzt, dass man krank ist und nicht arbeiten kann, heißt …",
       "o": [
        "Arbeitsunfähigkeitsbescheinigung.",
        "Arbeitsbescheinigung.",
        "Krankenversicherungskarte.",
        "Führungszeugnis."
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
       "f": "Die Einarbeitung war nicht so ___, wie ich befürchtet hatte.",
       "o": [
        "schwierig",
        "schwieriger",
        "am schwierigsten",
        "schwierigste"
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
       "f": "„Amira geht zur Messe. Sie will mit Betrieben sprechen.“ – Welcher Satz ist richtig?",
       "o": [
        "Amira geht zur Messe, um mit Betrieben zu sprechen.",
        "Amira geht zur Messe, damit sie mit Betrieben sprechen will.",
        "Amira geht zur Messe, um mit Betrieben sprechen zu wollen.",
        "Amira geht zur Messe, ohne mit Betrieben zu sprechen."
       ]
      },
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
       "f": "Ich habe vor, mich ___ Sportphysiotherapie zu spezialisieren.",
       "o": [
        "auf",
        "für",
        "an",
        "in"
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
       "f": "___ mehr Bewerbungen ich schrieb, ___ besser wurden meine Anschreiben.",
       "o": [
        "Je … desto",
        "Sowohl … als auch",
        "Zwar … aber",
        "Entweder … oder"
       ]
      },
      {
       "f": "Welche Frage hält das Gespräch am besten in Gang?",
       "o": [
        "Was machen Sie am liebsten in Ihrer Freizeit?",
        "Haben Sie Hobbys?",
        "Ist das Ihr Kaffee?",
        "Sind Sie müde?"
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
     "minuten": 6,
     "items": [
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
       "f": "„Lina hat nicht im Internet recherchiert, sondern eine Berufsberaterin gefragt.“ – Welcher Satz ist richtig?",
       "o": [
        "Anstatt im Internet zu recherchieren, hat Lina eine Berufsberaterin gefragt.",
        "Anstatt im Internet recherchieren, hat Lina eine Berufsberaterin gefragt.",
        "Um im Internet zu recherchieren, hat Lina eine Berufsberaterin gefragt.",
        "Anstatt im Internet zu recherchieren, Lina hat eine Berufsberaterin gefragt."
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
       "f": "Zwischen zwei Stellen hat sie ein halbes Jahr nicht gearbeitet. Sie hat eine ___ im Lebenslauf.",
       "o": [
        "Lücke",
        "Leere",
        "Spalte",
        "Kante"
       ]
      },
      {
       "f": "„Jonas ist zur Messe gegangen. Er hatte keinen Lebenslauf dabei.“ – Welcher Satz ist richtig?",
       "o": [
        "Jonas ist zur Messe gegangen, ohne einen Lebenslauf dabeizuhaben.",
        "Jonas ist zur Messe gegangen, um einen Lebenslauf dabeizuhaben.",
        "Jonas ist zur Messe gegangen, ohne einen Lebenslauf dabeihaben.",
        "Jonas ist zur Messe gegangen, statt einen Lebenslauf dabeizuhaben."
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
       "f": "Die Firma ___ die Umzugskosten.",
       "o": [
        "übernimmt",
        "nimmt über",
        "überzieht",
        "unternimmt"
       ]
      },
      {
       "f": "„Es hängt vom Kunden ab, ob wir den Auftrag bekommen.“ – Der ob-Satz steht jetzt auf Position 1:",
       "o": [
        "Ob wir den Auftrag bekommen, hängt vom Kunden ab.",
        "Ob wir den Auftrag bekommen, hängt es vom Kunden ab.",
        "Ob wir den Auftrag bekommen, es hängt vom Kunden ab.",
        "Ob bekommen wir den Auftrag, hängt vom Kunden ab."
       ]
      },
      {
       "f": "Sie haben nicht verstanden, wie man die Maschine startet. Was sagen Sie?",
       "o": [
        "Könnten Sie mir das noch mal erklären?",
        "Das habe ich mir schon gedacht.",
        "Ach so, klar.",
        "Ja, mache ich."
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
       "f": "Ihr Arbeitsvertrag läuft Ende Juni ___. Sie sollten sich jetzt arbeitssuchend melden.",
       "o": [
        "aus",
        "weg",
        "vor",
        "durch"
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
    }
   ]
  },
  {
   "id": "zusamm2",
   "sitzung": 2,
   "icon": "🤝",
   "titel": "L4 · Zusammenarbeit im Team",
   "minuten": 34,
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
    },
    {
     "titel": "Nomen-Verb-Verbindungen",
     "html": "<ul><li>Das <b>Verb</b> hat nur grammatische Funktion, das <b>Nomen</b> trägt die Bedeutung. Manchmal kommt eine <b>Präposition</b> dazu.</li><li>Gleiche Bedeutung wie das Verb: eine Entscheidung treffen = entscheiden · eine Frage stellen = fragen · Bescheid geben = informieren · eine Rolle spielen …</li><li>Nicht direkt ableitbar: <b>unter Druck stehen</b> = gestresst sein · <b>in Angriff nehmen</b> = beginnen · <b>eine große Rolle spielen</b> = sehr wichtig sein · <b>in Kauf nehmen</b> = akzeptieren</li><li>Weitere: sich Sorgen machen · Verspätung haben · einen Antrag stellen · zur Verfügung stellen · in Frage kommen · Kritik üben · Rücksicht nehmen</li></ul>"
    },
    {
     "titel": "Protokolle",
     "html": "<ul><li><b>Protokollkopf:</b> Datum, Uhrzeit, Ort, Anwesende, Protokollant/in</li><li><b>TOP-Übersicht:</b> welche Themen besprochen werden</li><li><b>TOPs:</b> Stand der Dinge, Beschlüsse, Aufgaben, Verantwortliche, Fristen</li><li><b>Abkürzungen:</b> TOP · To-do · Prio 1 (= sehr dringend) · asap (so schnell wie möglich) · KW (Kalenderwoche) · GF (Geschäftsführung) · HR (Personalabteilung)</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "zusamm1",
     "typ": "wahl",
     "titel": "📖 Lesen: Schluss mit Zeitfressern: So gelingen Meetings",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Schluss mit Zeitfressern: So gelingen Meetings",
      "absaetze": [
       "Viele Beschäftigte verbringen mehrere Stunden pro Woche in Besprechungen – und haben danach oft das Gefühl, nichts erreicht zu haben. Das muss nicht sein.",
       "**Gut geplant ist halb gewonnen.** Wer zu einer Besprechung einlädt, sollte vorher klären, was am Ende herauskommen soll. Eine Tagesordnung mit Zeitangaben für jeden Punkt hilft, den Überblick zu behalten. Unterlagen werden spätestens zwei Tage vorher verschickt, damit sich alle vorbereiten können. Und: Eingeladen werden nur Personen, die wirklich etwas beitragen können oder eine Entscheidung treffen müssen.",
       "**Fair diskutieren.** Pünktlich anfangen und pünktlich aufhören – das zeigt Respekt vor der Zeit der anderen. Wer eine andere Meinung hat, darf sie selbstverständlich äußern, solange die Diskussion sachlich bleibt. Am wichtigsten ist aber das Zuhören: Unterbrechungen machen jede Diskussion länger.",
       "**Online gelten eigene Regeln.** Wer gerade nicht spricht, schaltet das Mikrofon stumm. Ein ruhiger Hintergrund und eine Kamera auf Augenhöhe wirken professionell.",
       "**Nichts geht verloren.** Ergebnisse werden noch in der Besprechung für alle sichtbar festgehalten. Am Ende wird geklärt, wer bis wann was erledigt. Das Protokoll geht danach an alle Teilnehmenden."
      ]
     },
     "items": [
      {
       "f": "Was soll die einladende Person vor dem Meeting klären?",
       "o": [
        "welches Ergebnis das Meeting haben soll",
        "wer das Protokoll schreibt",
        "welcher Raum frei ist",
        "wer zu spät kommt"
       ]
      },
      {
       "f": "Warum werden Unterlagen vorher verschickt?",
       "o": [
        "damit sich alle vorbereiten können",
        "damit niemand Fragen stellt",
        "weil das Gesetz es verlangt",
        "damit das Meeting ausfallen kann"
       ]
      },
      {
       "f": "Wer soll eingeladen werden?",
       "o": [
        "nur Personen, die beitragen oder entscheiden",
        "alle Mitarbeitenden der Firma",
        "nur die Geschäftsleitung",
        "möglichst viele Gäste"
       ]
      },
      {
       "f": "Was ist laut Text in Diskussionen am wichtigsten?",
       "o": [
        "zuhören",
        "laut sprechen",
        "schnell entscheiden",
        "viele Fragen stellen"
       ]
      },
      {
       "f": "Was passiert am Ende des Meetings?",
       "o": [
        "Man klärt, wer bis wann was erledigt.",
        "Alle schreiben ein eigenes Protokoll.",
        "Man plant das nächste Meeting.",
        "Die Unterlagen werden verschickt."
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
     "typ": "wahl",
     "titel": "📖 Lesen: Im Stationszimmer",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Im Stationszimmer",
      "absaetze": [
       "**Lena:** Jonas, hast du kurz Zeit? Ich würde gern mal unter vier Augen mit dir über die Übergaben sprechen.\n**Jonas:** Klar, was ist los?\n**Lena:** Mir ist aufgefallen, dass du in letzter Zeit oft erst zehn Minuten nach Schichtbeginn kommst. Dann muss ich die Übergabe allein machen und schaffe meine eigenen Patienten nicht pünktlich.\n**Jonas:** Oh. Das tut mir leid. Ich wusste nicht, dass das für dich so ein Problem ist. Seit die Kita meines Sohnes umgezogen ist, schaffe ich den Bus nicht mehr.\n**Lena:** Das kann ich gut nachvollziehen. Aber für mich ist das trotzdem ziemlich stressig.\n**Jonas:** Verstehe. Wie wäre es, wenn ich mit der Stationsleitung spreche? Vielleicht kann ich später anfangen und dafür länger bleiben.\n**Lena:** Das wäre super. Und bis das geklärt ist: Schreib mir bitte kurz, wenn du dich verspätest.\n**Jonas:** Mache ich. Danke, dass du es direkt angesprochen hast."
      ]
     },
     "items": [
      {
       "f": "Was ist das Problem?",
       "o": [
        "Jonas kommt oft zu spät zur Schicht.",
        "Lena macht die Übergabe nicht richtig.",
        "Die Stationsleitung ist unfreundlich.",
        "Die Patienten beschweren sich."
       ]
      },
      {
       "f": "Warum kommt Jonas zu spät?",
       "o": [
        "Er schafft wegen der Kita den Bus nicht.",
        "Er verschläft oft.",
        "Er arbeitet noch in einem anderen Job.",
        "Er wusste den Schichtbeginn nicht."
       ]
      },
      {
       "f": "Welche Lösung schlägt Jonas vor?",
       "o": [
        "mit der Stationsleitung über andere Arbeitszeiten sprechen",
        "die Station wechseln",
        "früher aufstehen",
        "keine Übergaben mehr machen"
       ]
      },
      {
       "f": "Wie spricht Lena das Problem an?",
       "o": [
        "direkt, aber freundlich",
        "vor allen Kollegen",
        "per E-Mail an die Leitung",
        "gar nicht – sie ignoriert es"
       ]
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
    }
   ]
  },
  {
   "id": "dasunt2",
   "sitzung": 2,
   "icon": "📊",
   "titel": "L5 · Das Unternehmen präsentieren",
   "minuten": 34,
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
    },
    {
     "titel": "Am Messestand",
     "html": "<ul><li><b>Kunden ansprechen:</b> Kann ich Ihnen behilflich sein? · Darf ich Ihnen unser Angebot zeigen?</li><li><b>Interesse wecken:</b> Wir haben hier etwas ganz Neues. · Wir haben damit sehr gute Erfahrungen gemacht.</li><li><b>Produkt erklären:</b> Es hat den Vorteil, dass … · … zeichnet sich vor allem durch … aus.</li><li><b>Kunden binden:</b> Darf ich Ihnen Informationsmaterial zuschicken? · Dürfen wir Sie über neue Aktionen informieren?</li><li><b>Besucher – Interesse:</b> Könnten Sie mir bei … weiterhelfen? · <b>ablehnen:</b> Danke, ich sehe mich nur um.</li></ul>"
    },
    {
     "titel": "Kundenanfragen beantworten",
     "html": "<ul><li><b>Einleiten:</b> Herzlichen Dank für Ihre Mail, auf die ich Ihnen gerne antworte.</li><li><b>Bezug:</b> Zu Ihren Fragen kann ich Ihnen mitteilen, dass … · Ich kann Ihnen versichern, dass …</li><li><b>Details:</b> Dank der Ausstattung mit … ist die Anlage sehr leise. · Laut Vertrag bieten wir Ihnen eine jährliche Wartung.</li><li><b>Abschluss:</b> Für weitere Fragen stehe ich Ihnen gerne zur Verfügung.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "dasunt1",
     "typ": "wahl",
     "titel": "📖 Lesen: Vom Hinterhof zum Weltmarktführer",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Vom Hinterhof zum Weltmarktführer",
      "absaetze": [
       "Im Frühjahr 1921 gründete die junge Ingenieurin Greta Holm in einem Lübecker Hinterhof eine kleine Werkstatt für Fahrradlampen. Die ersten Jahre waren schwierig: Das Geld war knapp und die Lampen verkauften sich schlecht. Doch Holm hielt an ihrer Idee fest. 1928 gelang der Durchbruch: Sie entwickelte eine Lampe, die ohne Batterie funktionierte und ihren Strom beim Fahren selbst erzeugte. Schon im ersten Jahr wurden über 30.000 Stück verkauft.",
       "Heute ist die **Holm Licht AG** ein international tätiges Unternehmen mit rund 6.500 Beschäftigten an Standorten in zwölf Ländern. Der jährliche Umsatz liegt bei 1,8 Milliarden Euro.",
       "Das Unternehmen ist in drei Bereiche gegliedert: **Mobility** stellt Beleuchtung für Fahrräder und E-Scooter her. **City** entwickelt intelligente Straßenlaternen, die nur hell werden, wenn jemand vorbeikommt. **Home** bietet Leuchten für Wohnungen und Büros an.",
       "Das Ziel des Konzerns: Licht soll weniger Energie verbrauchen und besser vernetzt sein. Bis 2030 sollen alle Produkte aus recycelten Materialien hergestellt werden."
      ]
     },
     "items": [
      {
       "f": "Wie war der Anfang der Firma?",
       "o": [
        "schwierig – die Lampen verkauften sich schlecht",
        "sehr erfolgreich",
        "die Firma hatte sofort viele Kunden",
        "Greta Holm gab die Idee schnell auf"
       ]
      },
      {
       "f": "Was war das Besondere an der Lampe von 1928?",
       "o": [
        "Sie brauchte keine Batterie.",
        "Sie war besonders billig.",
        "Sie war aus Holz.",
        "Sie leuchtete in vielen Farben."
       ]
      },
      {
       "f": "Wofür ist der Bereich „City“ zuständig?",
       "o": [
        "für Straßenbeleuchtung",
        "für Fahrradlampen",
        "für Büroleuchten",
        "für Werbung"
       ]
      },
      {
       "f": "Welches Ziel hat das Unternehmen?",
       "o": [
        "energiesparendes, vernetztes Licht",
        "mehr Standorte in Deutschland",
        "billigere Fahrräder",
        "nur noch Lampen für Wohnungen"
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
     "typ": "wahl",
     "titel": "📖 Lesen: Chat / Forum",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Chat / Forum",
      "absaetze": [
       "Mail von Lukas Brandt: Sehr geehrte Damen und Herren, vielen Dank für die Präsentation Ihrer neuen Bürobeleuchtung „Holm Office“. Wir haben noch einige Fragen: 1. Wie oft wird die Anlage gewartet? 2. Ist die Beleuchtung im Betrieb zu hören? 3. Werden unsere Mitarbeitenden während der Installation gestört? 4. Kann man die Beleuchtung am Wochenende ausschalten? Mit freundlichen Grüßen, Lukas Brandt",
       "Auszug aus dem Vertragsangebot: § 3 Technik: Holm Office, Energieklasse A, geräuschlos, sensorgesteuert, Zeitplan per App einstellbar (z. B. Abschaltung am Wochenende). § 4 Installation: Die Arbeiten werden außerhalb der Bürozeiten an einem Samstag durchgeführt, sodass der Betrieb nicht beeinträchtigt wird. § 5 Wartung: Der Vertrag umfasst eine Wartung pro Jahr sowie eine monatliche Fernkontrolle der Anlage."
      ]
     },
     "items": [
      {
       "f": "Wie oft wird die Anlage vor Ort gewartet?",
       "o": [
        "einmal im Jahr",
        "jeden Monat",
        "jede Woche",
        "nie"
       ]
      },
      {
       "f": "Ist die Anlage im Betrieb zu hören?",
       "o": [
        "Nein, sie ist geräuschlos.",
        "Ja, aber nur leise.",
        "Ja, am Wochenende.",
        "Das steht nicht im Vertrag."
       ]
      },
      {
       "f": "Werden die Mitarbeitenden bei der Installation gestört?",
       "o": [
        "Nein, es wird an einem Samstag installiert.",
        "Ja, eine Woche lang.",
        "Ja, aber nur nachmittags.",
        "Die Mitarbeitenden müssen selbst installieren."
       ]
      },
      {
       "f": "Kann die Beleuchtung am Wochenende ausgeschaltet werden?",
       "o": [
        "Ja, per Zeitplan in der App.",
        "Nein, sie läuft immer.",
        "Nur durch einen Techniker.",
        "Nur in Energieklasse B."
       ]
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
    }
   ]
  },
  {
   "id": "gutesk2",
   "sitzung": 2,
   "icon": "🌤️",
   "titel": "L6 · Gutes Klima im Team",
   "minuten": 32,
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
    },
    {
     "titel": "Passiv mit werden und sein",
     "html": "<ul><li><b>werden</b> + Partizip II = <b>Vorgang</b>: Was passiert gerade? – Das Boot <b>wird</b> gebaut.</li><li><b>sein</b> + Partizip II = <b>Zustand / Ergebnis</b>: Das Boot <b>ist</b> gebaut. (= fertig)</li><li>Präteritum: Das Boot <b>wurde</b> gebaut. (Vorgang) · Das Boot <b>war</b> gebaut. (Zustand)</li><li>Im Alltag: Die Rechnung <b>ist</b> storniert. · Das Geschäft <b>ist</b> geschlossen. · Der Tisch <b>ist</b> gedeckt.</li></ul>"
    },
    {
     "titel": "Einen Defekt melden",
     "html": "<ul><li><b>Informieren:</b> Es gibt ein Problem mit … · … funktioniert nicht richtig. · … lässt sich nicht starten.</li><li><b>Ratschläge:</b> Vielleicht muss … gereinigt werden? · Haben Sie schon … überprüft? · Schalten Sie zuerst … aus.</li><li><b>Reagieren:</b> Okay, das probiere ich gleich aus. · Das habe ich schon versucht. · Danke für Ihre Hilfe.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "gutesk1",
     "typ": "wahl",
     "titel": "📖 Lesen: Einladung zum Team-Tag",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Einladung zum Team-Tag",
      "absaetze": [
       "Liebe Kolleginnen und Kollegen,",
       "am Freitag, den 16. Mai, tauschen wir Schreibtisch gegen Kochlöffel: Wir kochen gemeinsam ein Fünf-Gänge-Menü in der Kochschule am Hafen!",
       "Alles ist schon organisiert: Der Raum ist reserviert, die Zutaten sind bestellt und die Rezepte sind ausgewählt. In Teams zu je fünf Personen bereitet jede Gruppe einen Gang zu. Eine Köchin zeigt uns die wichtigsten Tricks. Am Abend essen wir dann alle zusammen.",
       "**Treffpunkt:** 14:00 Uhr vor dem Büro – wir fahren gemeinsam mit der Straßenbahn.\n**Bitte mitbringen:** bequeme Kleidung. Schürzen sind vorhanden.\n**Ende:** gegen 21 Uhr",
       "Bitte sagt bis zum 2. Mai Bescheid, ob ihr Allergien habt.",
       "Wir freuen uns auf einen leckeren Tag!\nEure Geschäftsleitung"
      ]
     },
     "items": [
      {
       "f": "Was ist beim Team-Tag geplant?",
       "o": [
        "gemeinsam kochen",
        "ein Boot bauen",
        "eine Wanderung",
        "ein Fußballspiel"
       ]
      },
      {
       "f": "Was müssen die Mitarbeitenden noch tun?",
       "o": [
        "Bescheid sagen, ob sie Allergien haben",
        "Zutaten kaufen",
        "den Raum reservieren",
        "Rezepte aussuchen"
       ]
      },
      {
       "f": "Was muss man mitbringen?",
       "o": [
        "bequeme Kleidung",
        "eine Schürze",
        "Geschirr",
        "ein Rezept"
       ]
      },
      {
       "f": "Wie kommen alle zur Kochschule?",
       "o": [
        "mit der Straßenbahn",
        "mit dem Bus",
        "mit dem eigenen Auto",
        "zu Fuß"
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
       "f": "Bis heute sind über zehn Millionen Lampen verkauft ___.",
       "o": [
        "worden",
        "geworden",
        "werden",
        "wurden"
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
       "f": "Die Lautsprecher sind zu laut. Ich muss das ___ sagen!",
       "o": [
        "jemandem",
        "jemand",
        "jemanden",
        "jemandes"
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
       "f": "Die Anlage wurde ___ unseren Technikern installiert.",
       "o": [
        "von",
        "durch den",
        "mit",
        "bei"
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
       "f": "Jemand stellt eine schwierige Frage und Sie brauchen kurz Zeit. Was sagen Sie?",
       "o": [
        "Das ist eine gute Frage. Moment, da muss ich kurz nachdenken.",
        "Keine Ahnung.",
        "Die Frage ist falsch.",
        "Fragen bitte erst morgen."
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
       "f": "Ein Anrufer möchte Frau Brandt sprechen, aber sie ist heute nicht da. Was sagen Sie?",
       "o": [
        "Frau Brandt ist heute leider nicht im Haus. Kann ich ihr etwas ausrichten?",
        "Die ist nicht da. Tschüss.",
        "Rufen Sie nie wieder an.",
        "Bin ich bei Ihnen richtig?"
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
       "f": "Welcher Satz ist richtig?",
       "o": [
        "Er behandelt uns, als wären wir gleichberechtigte Partner.",
        "Er behandelt uns, als wir gleichberechtigte Partner wären.",
        "Er behandelt uns, als ob wären wir gleichberechtigte Partner.",
        "Er behandelt uns, als wenn wären wir Partner."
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
     "minuten": 6,
     "items": [
      {
       "f": "Sie leiten die Besprechung und möchten das Ergebnis zusammenfassen. Was sagen Sie?",
       "o": [
        "Ich fasse kurz zusammen: Das Fest findet am 20. Juni statt.",
        "Was halten Sie davon?",
        "Ich bin anderer Meinung.",
        "Dürfte ich kurz etwas sagen?"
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
       "f": "„Jeder, der an einem Projekt beteiligt ist, sollte zum Meeting kommen.“ – Mit wer:",
       "o": [
        "Wer an einem Projekt beteiligt ist, sollte zum Meeting kommen.",
        "Wer ist an einem Projekt beteiligt, sollte zum Meeting kommen.",
        "Wem an einem Projekt beteiligt ist, sollte zum Meeting kommen.",
        "Wer an einem Projekt beteiligt ist, der zum Meeting kommen sollte."
       ]
      },
      {
       "f": "Ein Besucher möchte sich nur umsehen. Was sagen Sie?",
       "o": [
        "Sehr gern. Wenn Sie Fragen haben, bin ich hier.",
        "Dann können Sie gleich wieder gehen.",
        "Darf ich Ihnen jetzt alles zeigen?",
        "Warum interessieren Sie sich nicht?"
       ]
      },
      {
       "f": "Sie haben die falsche Nummer gewählt. Die Person am Telefon sagt:",
       "o": [
        "Da sind Sie bei mir leider nicht richtig.",
        "Ich stelle Sie durch.",
        "Wir verbleiben also so.",
        "Möchten Sie etwas ausrichten?"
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
       "f": "Im Meeting wird sachlich diskutiert. Das heißt …",
       "o": [
        "man bleibt beim Thema und wird nicht persönlich.",
        "man spricht nur über Sachen.",
        "man diskutiert sehr laut.",
        "man darf keine Meinung haben."
       ]
      },
      {
       "f": "Ein Kollege spricht gerade. Sie möchten unbedingt etwas ergänzen. Was sagen Sie?",
       "o": [
        "Entschuldigung, dass ich unterbreche, aber dazu würde ich gern etwas ergänzen.",
        "Moment, jetzt rede ich!",
        "Das ist doch falsch.",
        "Können wir bitte über etwas anderes sprechen?"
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
   "minuten": 34,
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
    },
    {
     "titel": "Eine Bestellung aufgeben",
     "html": "<ul><li>Sehr geehrte/r Frau/Herr … · wir danken Ihnen für Ihr Angebot vom …</li><li>Gerne bestellen wir zu den im Angebot genannten Bedingungen: …</li><li>Wir bitten, die Lieferzeit von … unbedingt einzuhalten. / Unser Wunschtermin für die Lieferung ist …</li><li>Bitte schicken Sie uns eine Auftragsbestätigung. · Mit freundlichen Grüßen</li></ul>"
    },
    {
     "titel": "Reklamationen",
     "html": "<ul><li><b>Käufer – Problem schildern:</b> Ich finde es sehr ärgerlich, dass … · Wir sind sehr unzufrieden, weil …</li><li><b>Käufer – Forderungen:</b> Ich bitte um eine schnelle Lösung. · Dann erwarte ich aber … · Ich gehe davon aus, dass Sie uns entgegenkommen.</li><li><b>Verkäufer – entschuldigen:</b> Das ist außerordentlich bedauerlich. · Ich entschuldige mich noch einmal für …</li><li><b>Verkäufer – erklären:</b> Der Grund dafür war … · <b>Entschädigung:</b> Als Entschädigung kann ich Ihnen … anbieten. · Wären Sie mit … als Ausgleich einverstanden?</li><li><b>Lösungen:</b> Preisnachlass · Umtausch · Gutschrift · Gutschein · kostenlose Reparatur · Geld zurück (Erstattung) · Verlängerung der Garantie</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "derkun1",
     "typ": "wahl",
     "titel": "📖 Lesen: Malerbetrieb Kroll – Angebot Nr. 24-117",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Malerbetrieb Kroll – Angebot Nr. 24-117",
      "absaetze": [
       "Büroräume 180 m² inkl. Decken\n– streichen\n– Farbe: Sandbeige",
       "Summe netto: 2.160,00 EUR\nzzgl. 19 % MwSt.: 410,40 EUR\n**Summe brutto: 2.570,40 EUR**",
       "Die Arbeiten können in der KW 42 ab dem 14.10. durchgeführt werden. Dauer: ca. 4 Arbeitstage. Das Angebot ist 30 Tage gültig."
      ]
     },
     "items": [
      {
       "f": "Wie viel kostet der Quadratmeter ohne Mehrwertsteuer?",
       "o": [
        "12 Euro",
        "14,28 Euro",
        "19 Euro",
        "2,16 Euro"
       ]
      },
      {
       "f": "Was bedeutet „zzgl.“?",
       "o": [
        "zuzüglich – dazu kommt noch",
        "zusammen gezahlt",
        "zurück gezahlt",
        "zum Teil gültig"
       ]
      },
      {
       "f": "Wann können die Arbeiten beginnen?",
       "o": [
        "am 14. Oktober",
        "sofort",
        "in 30 Tagen",
        "am 4. Oktober"
       ]
      },
      {
       "f": "Wie lange dauern die Arbeiten?",
       "o": [
        "etwa vier Tage",
        "eine Kalenderwoche plus Wochenende",
        "30 Tage",
        "einen Tag"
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
     "typ": "wahl",
     "titel": "📖 Lesen: Balance-Board „StandFit“ – Training für Rücken und Gleichgewicht",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Balance-Board „StandFit“ – Training für Rücken und Gleichgewicht",
      "absaetze": [
       "Unser Balance-Board wird von Physiotherapeutinnen und Ärzten empfohlen.",
       "**Verarbeitung:** Dadurch, dass wir nur heimisches Buchenholz und eine rutschfeste Gummifläche verwenden, ist das Board besonders stabil und langlebig.",
       "**Training:** Verbessern Sie Ihr Gleichgewicht ganz einfach im Büro, indem Sie täglich fünf Minuten auf dem Board stehen. Ihre Rückenmuskulatur wird dabei automatisch gestärkt.",
       "**Reha:** Nach Verletzungen am Knie oder Fuß eignet sich das Board dadurch, dass sich der Schwierigkeitsgrad in drei Stufen einstellen lässt."
      ]
     },
     "items": [
      {
       "f": "Warum ist das Board stabil?",
       "o": [
        "weil hochwertige Materialien verwendet werden",
        "weil es aus Kunststoff ist",
        "weil es sehr schwer ist",
        "weil es Ärzte gebaut haben"
       ]
      },
      {
       "f": "Wie verbessert man das Gleichgewicht?",
       "o": [
        "indem man täglich kurz darauf steht",
        "indem man es mit Gummi reinigt",
        "indem man es zur Physiotherapie bringt",
        "indem man es jeden Tag einstellt"
       ]
      },
      {
       "f": "Warum ist das Board für die Reha geeignet?",
       "o": [
        "Der Schwierigkeitsgrad ist einstellbar.",
        "Es ist besonders billig.",
        "Es ist sehr leicht.",
        "Man braucht keinen Therapeuten."
       ]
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
    }
   ]
  },
  {
   "id": "sicher3",
   "sitzung": 3,
   "icon": "🦺",
   "titel": "L8 · Sicher und gut informiert",
   "minuten": 34,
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
    },
    {
     "titel": "Indirekte Rede mit Konjunktiv I",
     "html": "<ul><li>Man zeigt: Das sind <b>die Worte einer anderen Person</b>, nicht meine Meinung. Typisch für Zeitungen, Berichte, Nachrichten.</li><li><b>Konjunktiv I Gegenwart:</b> Infinitivstamm + Endung, 3. Person Sg.: er/sie <b>komme, habe, müsse</b></li><li><b>sein:</b> er/sie <b>sei</b> · <b>haben:</b> er/sie <b>habe</b></li><li><b>Vergangenheit:</b> <b>habe/sei</b> + Partizip II – Sie sagte, sie <b>habe</b> schon mehrfach gefragt.</li><li>Ist der Konjunktiv I <b>gleich wie der Indikativ</b> (meist im Plural: sie haben), nimmt man den <b>Konjunktiv II</b> oder <b>würde</b> + Infinitiv.</li><li>Gesprochene Sprache: oft Indikativ (Sie hat gesagt, dass sie keine Zeit hat).</li><li><b>Einleitende Verben:</b> sagen, betonen, entgegnen, kritisieren, hinzufügen, erklären, meinen</li></ul>"
    },
    {
     "titel": "Arbeitszeit und Urlaub (Grundregeln)",
     "html": "<ul><li>Arbeitszeit pro Tag: in der Regel höchstens <b>8 Stunden</b>, in Ausnahmefällen <b>10 Stunden</b></li><li>Pausen: bei mehr als 6 bis 9 Stunden mindestens <b>30 Minuten</b>, bei mehr als 9 Stunden <b>45 Minuten</b></li><li>Ruhezeit zwischen zwei Schichten: normalerweise mindestens <b>11 Stunden</b></li><li>Mindesturlaub: <b>24 Werktage</b> bei einer Sechs-Tage-Woche, <b>20 Tage</b> bei einer Fünf-Tage-Woche – auch für Teilzeit und Aushilfen</li><li>Mehr Urlaub durch Vertrag oder Tarifvertrag ist erlaubt, weniger nicht.</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "sicher1",
     "typ": "wahl",
     "titel": "📖 Lesen: Chat / Forum",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Chat / Forum",
      "absaetze": [
       "Infotext: Das Elterngeld: Elterngeld unterstützt Eltern, die nach der Geburt weniger oder gar nicht arbeiten, um ihr Kind zu betreuen. **Basiselterngeld** beträgt in der Regel 65 % des wegfallenden Netto-Einkommens, mindestens 300 € und höchstens 1.800 € im Monat. Ein Elternteil kann es mindestens 2 und bis zu 12 Monate bekommen; nehmen beide Eltern Elterngeld, sind es zusammen bis zu 14 Monate. Statt einem Monat Basiselterngeld kann man auch zwei Monate **ElterngeldPlus** bekommen – dann ist der Betrag halb so hoch. Den Antrag stellt man bei der Elterngeldstelle des Bundeslandes, in vielen Ländern auch online.",
       "Forum – Mila_K: Wann muss ich den Antrag stellen? Und wo melde ich die Elternzeit an?",
       "Forum – Papa_Jonas: Den Antrag auf Elterngeld stellst du nach der Geburt. Warte nicht zu lange: Rückwirkend gibt es das Geld nur für die letzten drei Monate vor dem Antrag. Die Elternzeit beantragst du bei deinem Arbeitgeber – schriftlich und spätestens sieben Wochen vor dem Beginn. Lass dir am besten den Eingang bestätigen. Und frag vorher nach einem Zwischenzeugnis, das ist nie verkehrt!"
      ]
     },
     "items": [
      {
       "f": "Wie hoch ist das Basiselterngeld höchstens?",
       "o": [
        "1.800 € im Monat",
        "300 € im Monat",
        "65 % des Bruttoeinkommens",
        "900 € im Monat"
       ]
      },
      {
       "f": "Wie lange kann ein Elternteil allein Basiselterngeld bekommen?",
       "o": [
        "2 bis 12 Monate",
        "nur 2 Monate",
        "genau 14 Monate",
        "3 Jahre"
       ]
      },
      {
       "f": "Was passiert bei ElterngeldPlus?",
       "o": [
        "Man bekommt es doppelt so lange, aber nur halb so viel pro Monat.",
        "Man bekommt doppelt so viel Geld.",
        "Man muss nichts beantragen.",
        "Man bekommt es nur, wenn man nicht arbeitet."
       ]
      },
      {
       "f": "Warum soll Mila den Antrag nicht zu spät stellen?",
       "o": [
        "Rückwirkend gibt es nur Geld für drei Monate.",
        "Sonst verliert sie ihre Stelle.",
        "Die Elterngeldstelle schließt.",
        "Der Arbeitgeber braucht ihn sofort."
       ]
      },
      {
       "f": "Wo beantragt man die Elternzeit?",
       "o": [
        "beim Arbeitgeber",
        "bei der Elterngeldstelle",
        "bei der Krankenkasse",
        "beim Jobcenter"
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
     "typ": "wahl",
     "titel": "📖 Lesen: Neues Qualitätssystem in den Pflegeheimen eingeführt",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Neues Qualitätssystem in den Pflegeheimen eingeführt",
      "absaetze": [
       "Im Frühjahr hat der Trägerverband seiner acht Pflegeheime das neue Qualitätssystem „Pflege plus“ beschlossen. Alle Häuser verpflichten sich damit, ihre Arbeit regelmäßig zu überprüfen. Die Pflegeplanung jeder Bewohnerin und jedes Bewohners wird dokumentiert und mit den Angehörigen besprochen. Alle drei Monate werden die Ergebnisse ausgewertet; außerdem sind regelmäßige Fortbildungen geplant.",
       "Die Mitarbeitenden haben die Neuerungen unterschiedlich aufgenommen. Die Heimleiterin von Haus Lindenhof, Olga Weber, sagte, sie sei froh über die klaren Regeln. Man müsse mit der Zeit gehen. Pflegefachkraft Tomasz Nowak entgegnete jedoch, das System sei viel zu kompliziert. Er habe keine Zeit für noch mehr Dokumentation. Seine Kollegin Hana Sato kritisierte, einige Vorgaben seien kaum umsetzbar; sie habe schon mehrfach um Änderungen gebeten.",
       "Geschäftsführer Frank Heller betonte, die Kritik werde ernst genommen. Es würden zusätzliche Schulungen angeboten."
      ]
     },
     "items": [
      {
       "f": "Was ist „Pflege plus“?",
       "o": [
        "ein System zur Qualitätssicherung",
        "ein neues Pflegeheim",
        "eine Fortbildung für Angehörige",
        "eine Versicherung"
       ]
      },
      {
       "f": "Wie findet Olga Weber das System?",
       "o": [
        "positiv",
        "zu kompliziert",
        "nicht umsetzbar",
        "unwichtig"
       ]
      },
      {
       "f": "Was kritisiert Tomasz Nowak?",
       "o": [
        "zu viel Dokumentation",
        "zu wenige Fortbildungen",
        "zu wenige Bewohner",
        "die Heimleitung"
       ]
      },
      {
       "f": "Wie reagiert der Geschäftsführer auf die Kritik?",
       "o": [
        "Er kündigt zusätzliche Schulungen an.",
        "Er ignoriert sie.",
        "Er stoppt das System.",
        "Er entlässt Mitarbeitende."
       ]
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
       "f": "„Die Vorgesetzten haben die Regeln zu schnell gemacht.“ → Sie sagte, die Vorgesetzten ___ die Regeln zu schnell gemacht.",
       "o": [
        "hätten",
        "haben",
        "habe",
        "seien"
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
       "f": "Ein Kunde hat sich lange beraten lassen, kann sich aber noch nicht entscheiden. Was ist eine gute Reaktion?",
       "o": [
        "Kein Problem. Hier ist meine Karte – melden Sie sich gern, wenn Sie Fragen haben.",
        "Dann haben Sie meine Zeit verschwendet.",
        "Sie müssen sich jetzt entscheiden.",
        "Dann gehen Sie bitte."
       ]
      },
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
       "f": "„Ich habe keine Zeit.“ → Er sagte, er ___ keine Zeit.",
       "o": [
        "habe",
        "hat",
        "hätte gehabt",
        "haben"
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
       "f": "Sie haben einen Termin mit einer Kundin. Welcher Grund für eine Absage ist professionell?",
       "o": [
        "Leider bin ich heute krank geworden. Können wir einen neuen Termin vereinbaren?",
        "Ich habe keine Lust.",
        "Das Wetter ist zu schlecht.",
        "Ich habe den Termin vergessen, egal."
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
      },
      {
       "f": "„Wir haben einen neuen Katalog. ___ schicken wir Ihnen gern zu.“",
       "o": [
        "Den",
        "Der",
        "Dem",
        "Das"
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
      },
      {
       "f": "Ob ich die Stelle bekomme, hängt ___ meinen Deutschkenntnissen ab.",
       "o": [
        "von",
        "an",
        "mit",
        "für"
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
     "minuten": 6,
     "items": [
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
       "f": "Viele Kollegen sind sehr interessiert ___ der neuen Regelung.",
       "o": [
        "an",
        "für",
        "auf",
        "über"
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
       "f": "Ein Lieferant hat nicht genug Ware und kann nicht liefern. Er hat einen …",
       "o": [
        "Lieferengpass.",
        "Lieferschein.",
        "Liefertermin.",
        "Lieferwagen."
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
       "f": "„Die Bewohner profitieren nicht davon.“ → Er meinte, die Bewohner ___ nicht davon profitieren.",
       "o": [
        "würden",
        "profitieren",
        "werden",
        "würde"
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
       "f": "„Ich kann Ihnen keine verbindliche Auskunft geben.“ Das bedeutet:",
       "o": [
        "Ich kann noch nichts Sicheres sagen.",
        "Ich darf nicht mit Ihnen sprechen.",
        "Die Auskunft kostet Geld.",
        "Ich weiß es ganz genau."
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
   "minuten": 34,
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
    },
    {
     "titel": "Um Rat fragen und Rat geben",
     "html": "<ul><li><b>Fragen:</b> Ich bin mir nicht sicher, ob … · Was würdest du an meiner Stelle machen? · Hast du einen Tipp für mich? · Sollte ich vielleicht …?</li><li><b>Raten:</b> An deiner Stelle würde ich … · Ich kann dir nur raten, … · Vielleicht solltest du … · Frag doch mal … · Ich würde dir empfehlen, …</li><li><b>Vertraulichkeit:</b> Können wir mal unter vier Augen sprechen? · Das bleibt aber bitte unter uns. · Könnten Sie das vertraulich behandeln?</li></ul>"
    },
    {
     "titel": "Kündigung durch Arbeitnehmer",
     "html": "<ul><li>Eine Kündigung muss <b>schriftlich</b> sein, mit <b>eigenhändiger Unterschrift</b> – per Mail oder WhatsApp ist sie <b>nicht gültig</b>.</li><li>Gesetzliche Frist für Beschäftigte: <b>vier Wochen zum 15. oder zum Ende eines Monats</b>; im Vertrag kann etwas anderes stehen.</li><li>Wichtig: Absender · Empfänger (oft die <b>Personalabteilung</b>) · <b>Datum</b> · Betreff · „hiermit kündige ich …“ · Termin („fristgerecht zum …“) · Bitte um Bestätigung · Bitte um <b>qualifiziertes Arbeitszeugnis</b> · Dank · Unterschrift</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "gesund1",
     "typ": "wahl",
     "titel": "📖 Lesen: Fit im Job – eure Ideen sind gefragt!",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Fit im Job – eure Ideen sind gefragt!",
      "absaetze": [
       "Ein Unternehmen ist nur dann erfolgreich, wenn seine Beschäftigten motiviert, zufrieden und gesund sind. Betriebliche Gesundheitsförderung bedeutet: Arbeitgeber und Arbeitnehmende arbeiten zusammen, um Gesundheit und Wohlbefinden zu stärken – auch wenn die Arbeitsbelastung hoch ist. Wir vom Betriebsrat haben drei Vorschläge gesammelt, die wir an die Geschäftsleitung weitergeben möchten. Schreibt uns, was ihr davon haltet!",
       "**1. Gesundheitstag:** Wie auf einer Messe stellen sich an Ständen Angebote vor, bei denen man mitmachen kann: Vorsorgeuntersuchungen, Übungen zum richtigen Heben und Tragen, ein Entspannungstraining. Die Teilnahme ist kostenlos und freiwillig; die Krankenkassen helfen bei der Organisation.",
       "**2. Seminar gegen Stress:** Stress kann dazu führen, dass Menschen sich nicht mehr wohlfühlen oder krank werden. In einem eintägigen Seminar lernen Interessierte, wie sie besser mit der Belastung umgehen und Stress im Team gemeinsam bewältigen.",
       "**3. Gesünder essen:** Weil die Kantine kaum ausgewogene warme Gerichte anbietet, essen viele Fastfood vom Imbiss. Die Firma sollte den Betreiber zu einem gesünderen Speiseplan verpflichten und das Essen mit einem Zuschuss verbessern."
      ]
     },
     "items": [
      {
       "f": "Was ist die Voraussetzung für ein erfolgreiches Unternehmen?",
       "o": [
        "motivierte, zufriedene und gesunde Beschäftigte",
        "eine große Kantine",
        "möglichst viele Seminare",
        "eine hohe Arbeitsbelastung"
       ]
      },
      {
       "f": "Was möchte der Betriebsrat von den Mitarbeitenden?",
       "o": [
        "ihre Meinung zu den Vorschlägen",
        "Geld für den Gesundheitstag",
        "dass sie in der Kantine kochen",
        "dass sie Überstunden machen"
       ]
      },
      {
       "f": "Wer hilft beim Gesundheitstag?",
       "o": [
        "die Krankenkassen",
        "der Kantinenbetreiber",
        "die Geschäftsleitung allein",
        "ein Fitnessstudio"
       ]
      },
      {
       "f": "Was lernt man im Seminar?",
       "o": [
        "besser mit Stress umzugehen",
        "gesund zu kochen",
        "richtig zu heben",
        "Vorsorgeuntersuchungen zu machen"
       ]
      },
      {
       "f": "Warum essen viele Beschäftigte Fastfood?",
       "o": [
        "Die Kantine hat kaum gesunde warme Gerichte.",
        "Fastfood ist gesünder.",
        "Die Kantine ist zu teuer.",
        "Es gibt keine Kantine."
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
     "typ": "wahl",
     "titel": "📖 Lesen: Das Mitarbeitergespräch",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Das Mitarbeitergespräch",
      "absaetze": [
       "Mitarbeitergespräche sind strukturierte Gespräche zwischen einer Führungskraft und einem Mitarbeiter oder einer Mitarbeiterin, die meistens einmal im Jahr stattfinden. Sie sollen motivieren, Entwicklungsmöglichkeiten zeigen und Ziele vereinbaren.",
       "Viele Führungskräfte und Beschäftigte sehen das Gespräch als lästige Pflicht. Damit es seine Chancen nutzt, sollten sich beide Seiten gut vorbereiten – zum Beispiel mit einem Fragebogen. Er hilft den Mitarbeitenden, eigene Erfolge zu erkennen, die Zusammenarbeit im Team zu beurteilen, Wünsche zur Weiterentwicklung zu formulieren und Probleme zu benennen.",
       "Tipps für Führungskräfte: Sorgen Sie für eine angenehme Atmosphäre (Handy aus, Tür zu), stellen Sie Fragen und hören Sie aufmerksam zu. Vereinbaren Sie realistische Ziele und führen Sie Protokoll."
      ]
     },
     "items": [
      {
       "f": "Wie oft finden Mitarbeitergespräche meistens statt?",
       "o": [
        "einmal im Jahr",
        "jeden Monat",
        "nur bei Problemen",
        "alle fünf Jahre"
       ]
      },
      {
       "f": "Wozu dient der Fragebogen?",
       "o": [
        "zur Vorbereitung auf das Gespräch",
        "zur Bewertung der Führungskraft",
        "zur Kündigung",
        "zur Gehaltsabrechnung"
       ]
      },
      {
       "f": "Was soll die Führungskraft im Gespräch tun?",
       "o": [
        "Fragen stellen und zuhören",
        "möglichst viel selbst reden",
        "nebenbei Mails lesen",
        "die Ziele allein festlegen"
       ]
      },
      {
       "f": "Wie sehen viele das Mitarbeitergespräch?",
       "o": [
        "als lästige Pflicht",
        "als Feier",
        "als Prüfung mit Note",
        "als Freizeitaktivität"
       ]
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
   "minuten": 34,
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
    },
    {
     "titel": "Präpositionen mit Genitiv",
     "html": "<ul><li><b>Zeit:</b> innerhalb · während · außerhalb (zeitlich)</li><li><b>Ort:</b> innerhalb · außerhalb</li><li><b>Grund/Folge:</b> dank · wegen · aufgrund · infolge</li><li><b>Gegengrund:</b> trotz</li><li>Beispiel: <b>Trotz des hohen Gehalts</b> sucht er eine neue Stelle. · <b>Dank einer guten Ausbildung</b> findet sie problemlos einen Job.</li></ul>"
    },
    {
     "titel": "Argumentieren",
     "html": "<ul><li><b>Argumente nennen:</b> Ein weiterer Vorteil ist … · Es gibt noch den Aspekt, dass … · Man darf nicht vergessen, dass …</li><li><b>Zustimmen:</b> … ist sicherlich sinnvoll, da … · Ihre Argumente finde ich einleuchtend. · Da sind wir uns einig.</li><li><b>Gegenargumente:</b> Das stimmt zwar, aber … · Das kann man zwar sagen, doch … · Vielleicht ist das so, aber …</li><li><b>Nachdruck:</b> Aber das ist nicht das, was ich machen möchte. · … ist im Moment sehr gefragt. · Es ist aber auch zu bedenken, dass …</li></ul>"
    }
   ],
   "aufgaben": [
    {
     "id": "arbeit1",
     "typ": "wahl",
     "titel": "📖 Lesen: Re: Mein neues Abenteuer",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Re: Mein neues Abenteuer",
      "absaetze": [
       "Hallo Tarek,",
       "schön, von dir zu hören! Ja, seit vier Monaten bin ich offiziell meine eigene Chefin – mit meinem kleinen Kaffeefahrrad auf dem Wochenmarkt. Das ist ganz schön aufregend.",
       "Du besuchst ein Gründerseminar? Das ist ein guter Schritt. Dort lernt man zum Beispiel, wie man einen Businessplan schreibt – das war für mich ganz wichtig, um zu sehen, ob mein Plan realistisch ist. Recherchier unbedingt auch, welche Förderungen es gibt. Das Fahrrad und die Kaffeemaschine hat mir meine Schwester geliehen. Aber um sicher anfangen zu können, brauchte ich noch den Gründungszuschuss von der Agentur für Arbeit. Den gibt es für Menschen, die arbeitslos sind: sechs Monate lang das Arbeitslosengeld und zusätzlich 300 Euro im Monat. Ohne diese Hilfe hätte ich es nicht geschafft.",
       "Im Sommer verdiene ich genug. Im Winter wird es schwieriger, da muss ich mir Weihnachtsmärkte suchen. Deshalb habe ich eine Verlängerung der Förderung beantragt – die muss aber neu bewilligt werden. Drück mir die Daumen!",
       "Viel Erfolg mit deiner Idee – ein eigenes Fahrradgeschäft, toll!\nSelma"
      ]
     },
     "items": [
      {
       "f": "Wer hat Selma das Startkapital geliehen?",
       "o": [
        "ihre Schwester",
        "die Agentur für Arbeit",
        "eine Bank",
        "Tarek"
       ]
      },
      {
       "f": "Wer kann den Gründungszuschuss bekommen?",
       "o": [
        "Menschen, die arbeitslos sind",
        "alle Studierenden",
        "nur Frauen",
        "Menschen mit eigenem Laden"
       ]
      },
      {
       "f": "Warum hat Selma eine Verlängerung beantragt?",
       "o": [
        "Im Winter verdient sie weniger.",
        "Sie möchte ein zweites Fahrrad kaufen.",
        "Das Seminar ist teuer.",
        "Sie hat keine Kunden."
       ]
      },
      {
       "f": "Was ist Tareks Plan?",
       "o": [
        "ein eigenes Fahrradgeschäft",
        "ein Kaffeefahrrad",
        "ein Gründerseminar leiten",
        "bei der Agentur arbeiten"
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
     "typ": "wahl",
     "titel": "📖 Lesen: Bundesagentur für Arbeit – Gründungszuschuss, Aktenzeichen 7kq2 – Ablehnungsbescheid",
     "minuten": 6,
     "anleitung": "Lies den Text (oben) und beantworte die Fragen.",
     "lesetext": {
      "titel": "Bundesagentur für Arbeit – Gründungszuschuss, Aktenzeichen 7kq2 – Ablehnungsbescheid",
      "absaetze": [
       "Sehr geehrte Frau Arslan,",
       "Ihrem Antrag vom 12.08. auf Weitergewährung des Gründungszuschusses kann leider nicht entsprochen werden.",
       "Die Voraussetzungen sind nicht erfüllt, da Sie im Betrachtungszeitraum einen Gewinn angegeben haben, der so stabil ist, dass Ihre Selbstständigkeit aus eigener Kraft gesichert ist.",
       "Gegen diesen Bescheid ist der Widerspruch zulässig. Der Widerspruch ist schriftlich binnen eines Monats bei der Agentur für Arbeit einzureichen.",
       "Mit freundlichen Grüßen\nIm Auftrag"
      ]
     },
     "items": [
      {
       "f": "Bekommt Frau Arslan die Verlängerung?",
       "o": [
        "Nein, der Antrag wird abgelehnt.",
        "Ja, für weitere neun Monate.",
        "Ja, aber erst im Winter.",
        "Das steht nicht im Brief."
       ]
      },
      {
       "f": "Warum?",
       "o": [
        "Sie hat bisher genug verdient.",
        "Sie hat den Antrag zu spät gestellt.",
        "Sie ist nicht arbeitslos gewesen.",
        "Ihr Businessplan fehlt."
       ]
      },
      {
       "f": "Was kann sie tun?",
       "o": [
        "innerhalb eines Monats schriftlich widersprechen",
        "nichts mehr",
        "sofort telefonisch widersprechen",
        "einen neuen Antrag in einem Jahr stellen"
       ]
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
       "f": "Ich kann das nicht allein. Hilf mir bitte ___! (freundliche Aufforderung)",
       "o": [
        "mal",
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
       "f": "„Ihrem Antrag kann nicht entsprochen werden.“ bedeutet …",
       "o": [
        "Ihr Antrag wird abgelehnt.",
        "Ihr Antrag ist angekommen.",
        "Ihr Antrag wird bewilligt.",
        "Ihr Antrag ist unvollständig."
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
       "f": "___ des hohen Gehalts sucht Abed eine neue Stelle.",
       "o": [
        "Trotz",
        "Dank",
        "Wegen",
        "Innerhalb"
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
       "f": "„Ein selbstständig denkender Roboter bringt das Essen.“ = Ein Roboter, ___, bringt das Essen.",
       "o": [
        "der selbstständig denkt",
        "der selbstständig gedacht wird",
        "den selbstständig denkt",
        "der selbstständig gedacht hat"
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
       "f": "Ein Schein, mit dem die Agentur für Arbeit einen Kurs bezahlt, heißt …",
       "o": [
        "Bildungsgutschein.",
        "Bildungsurlaub.",
        "Kursausweis.",
        "Lehrbrief."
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
       "f": "„Die von Robotern unterstützten Kinder nehmen am Unterricht teil.“ = Die Kinder, ___, nehmen am Unterricht teil.",
       "o": [
        "die von Robotern unterstützt werden",
        "die Roboter unterstützen",
        "die von Robotern unterstützen",
        "denen von Robotern unterstützt werden"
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
       "f": "„Herr Lenz, kommen Sie bitte ___ kurz in mein Büro?“",
       "o": [
        "mal",
        "denn",
        "ja",
        "aber"
       ]
      },
      {
       "f": "verbessern → ?",
       "o": [
        "die Verbesserung",
        "das Verbesser",
        "der Verbesser",
        "die Verbessernis"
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
     "minuten": 6,
     "items": [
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
       "f": "Das ist ein super Job! Bewirb dich ___ einfach! (Vorschlag)",
       "o": [
        "doch",
        "denn",
        "aber",
        "ja"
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
       "f": "„Ein autonomer Bus, der lange getestet wurde, wird jetzt eingesetzt.“ →",
       "o": [
        "Ein lange getesteter autonomer Bus wird jetzt eingesetzt.",
        "Ein lange testender autonomer Bus wird jetzt eingesetzt.",
        "Ein getestet langer autonomer Bus wird jetzt eingesetzt.",
        "Ein lange getestete autonomer Bus wird jetzt eingesetzt."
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
       "f": "„Geräte, die von Robotern gebaut werden, haben weniger Defekte.“ →",
       "o": [
        "Von Robotern gebaute Geräte haben weniger Defekte.",
        "Von Robotern bauende Geräte haben weniger Defekte.",
        "Robotern gebaute Geräte haben weniger Defekte.",
        "Von Robotern gebauten Geräte haben weniger Defekte."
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
       "f": "Die ___ Busse fahren nur auf festgelegten Strecken.",
       "o": [
        "selbstfahrenden",
        "selbstgefahrenen",
        "selbstfahrende",
        "selbstfahrend"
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
       "f": "Ein verärgerter Fluggast schimpft am Schalter. Was ist eine professionelle Reaktion?",
       "o": [
        "Ich verstehe Ihren Ärger. Ich schaue sofort, welche Möglichkeiten es gibt.",
        "Schreien Sie nicht so!",
        "Das ist nicht mein Problem.",
        "Dann fliegen Sie eben mit einer anderen Firma."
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
       "f": "„Vorbeugen“ bedeutet …",
       "o": [
        "etwas tun, damit ein Problem gar nicht erst entsteht.",
        "sich nach vorne beugen.",
        "einen Fehler zugeben.",
        "eine Krankheit behandeln."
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
