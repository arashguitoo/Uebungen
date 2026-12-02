/* =========================================================
   JEOPARDY-SHOW · BSK (Berufssprachkurs B1/B2) – Fragenkatalog
   Jede Kategorie hat 10 Fragen: 2 pro Stufe (1 = leicht … 5 = schwer).
   o[0] ist immer richtig – im Spiel werden die Antworten gemischt (A–D, Bildschirm und Handy gleich).
   ========================================================= */
window.JEOPARDY_TITEL = "BSK-Jeopardy";
window.JEOPARDY_KATEGORIEN = [
  { id:"vertrag", name:"Arbeitsvertrag & Recht", icon:"📄", fragen:[
    { s:1, f:"Wie heißt die Zeit am Anfang eines Arbeitsverhältnisses, in der man leichter kündigen kann?", o:["die Probezeit","die Kündigungsfrist","die Elternzeit","die Arbeitszeit"] },
    { s:1, f:"Wer zahlt das Gehalt?", o:["der Arbeitgeber","der Arbeitnehmer","der Betriebsrat","die Krankenkasse"] },
    { s:2, f:"Wie viele Urlaubstage stehen bei einer 5-Tage-Woche gesetzlich mindestens zu?", o:["20","15","24","30"] },
    { s:2, f:"Ein Vertrag „bis zum 31.12.“ ist …", o:["befristet","unbefristet","gekündigt","ungültig"] },
    { s:3, f:"Wie muss eine Kündigung in Deutschland sein, damit sie gültig ist?", o:["schriftlich mit Unterschrift","per E-Mail mit eingescannter Unterschrift","per WhatsApp an den Chef","mündlich vor einer Zeugin"] },
    { s:3, f:"Was bekommt man am Ende eines Arbeitsverhältnisses als Bewertung seiner Arbeit?", o:["ein Arbeitszeugnis","eine Abmahnung","einen Lohnzettel","eine Kündigung"] },
    { s:4, f:"Was ist eine Abmahnung?", o:["eine offizielle Warnung wegen Fehlverhalten","eine Gehaltserhöhung","eine Einladung zum Vorstellungsgespräch","eine Krankmeldung"] },
    { s:4, f:"Wie viele Stunden darf man laut Arbeitszeitgesetz pro Werktag normalerweise höchstens arbeiten?", o:["8 (ausnahmsweise bis 10)","6 (ausnahmsweise bis 8)","12 (ausnahmsweise bis 14)","10 (ausnahmsweise bis 12)"] },
    { s:5, f:"Wie lang ist die gesetzliche Kündigungsfrist für Arbeitnehmer nach der Probezeit (Grundfrist)?", o:["4 Wochen zum 15. oder zum Monatsende","2 Wochen zum Ende der Kalenderwoche","3 Monate zum Quartalsende","6 Wochen zum Ende des Halbjahres"] },
    { s:5, f:"Wie viel Ruhezeit muss zwischen zwei Arbeitstagen in der Regel liegen?", o:["11 Stunden","6 Stunden","8 Stunden","15 Stunden"] } ] },

  { id:"bewerbung", name:"Bewerbung", icon:"📨", fragen:[
    { s:1, f:"Was gehört NICHT in eine normale Bewerbungsmappe?", o:["der Kontoauszug","der Lebenslauf","das Anschreiben","Zeugnisse"] },
    { s:1, f:"Wie heißt der Brief, in dem man erklärt, warum man die Stelle möchte?", o:["das Anschreiben","der Lebenslauf","die Kündigung","das Protokoll"] },
    { s:2, f:"Welcher Lebenslauf beginnt mit der aktuellsten Station?", o:["der umgekehrt chronologische","der ausführliche handschriftliche","der alphabetisch sortierte","der klassisch chronologische"] },
    { s:2, f:"„Initiativbewerbung“ bedeutet: Man bewirbt sich …", o:["ohne dass eine Stelle ausgeschrieben ist","nur online über ein Bewerbungsportal","auf eine Ausbildung im eigenen Betrieb","bei einer Behörde oder einem Amt"] },
    { s:3, f:"Welcher Satz passt am besten ans Ende eines Anschreibens?", o:["Über eine Einladung zu einem Gespräch freue ich mich sehr.","Ich erwarte Ihren Anruf spätestens morgen früh um 9 Uhr.","Ich hoffe sehr, dass Sie mich unbedingt nehmen.","Das war's von mir, schöne Grüße und bis bald."] },
    { s:3, f:"Was ist eine typische Frage im Vorstellungsgespräch?", o:["Wo sehen Sie sich in fünf Jahren?","Sind Sie verheiratet oder ledig?","Planen Sie in nächster Zeit Kinder?","Welche Partei wählen Sie eigentlich?"] },
    { s:4, f:"Welche Frage darf ein Arbeitgeber im Vorstellungsgespräch normalerweise NICHT stellen?", o:["Sind Sie schwanger?","Welche Sprachen sprechen Sie?","Warum möchten Sie wechseln?","Wann könnten Sie anfangen?"] },
    { s:4, f:"„Gehaltsvorstellung“ – was ist gemeint?", o:["wie viel Geld man verdienen möchte","wie man sich vorstellt","das letzte Gehalt der Firma","eine Präsentation über Gehälter"] },
    { s:5, f:"Was bedeutet im Arbeitszeugnis „stets zu unserer vollsten Zufriedenheit“?", o:["sehr gut","ausreichend","mangelhaft","befriedigend"] },
    { s:5, f:"Was ist eine „Lücke im Lebenslauf“?", o:["eine Zeit ohne Arbeit oder Ausbildung, die nicht erklärt ist","ein Rechtschreibfehler in der Liste der Arbeitgeber","ein fehlendes Bewerbungsfoto oben rechts","eine Seite, die länger als zwei Seiten ist"] } ] },

  { id:"telefon", name:"Telefon & E-Mail", icon:"📞", fragen:[
    { s:1, f:"Wie meldet man sich am Telefon in einer Firma?", o:["Firma Weber, Ali Demir, guten Tag.","Hallo, wer ist denn da bitte?","Ja, hallo? Wer spricht denn da?","Was wollen Sie denn von uns?"] },
    { s:1, f:"Welche Anrede ist in einer formellen E-Mail richtig, wenn man den Namen nicht kennt?", o:["Sehr geehrte Damen und Herren,","Hallo liebe Leute vom Team,","Liebe Firma und Mitarbeitende,","Hi zusammen,"] },
    { s:2, f:"Was sagt man, wenn die Person nicht da ist?", o:["Kann ich etwas ausrichten?","Rufen Sie nie wieder an.","Keine Ahnung, wo sie ist.","Tschüss."] },
    { s:2, f:"Welcher Gruß passt am Ende einer formellen E-Mail?", o:["Mit freundlichen Grüßen","Bis dann","Liebe Grüße und Küsse","Ciao"] },
    { s:3, f:"Sie haben die Person nicht verstanden. Was ist höflich?", o:["Könnten Sie das bitte wiederholen?","Was haben Sie gesagt? Nochmal!","Sprechen Sie doch richtiges Deutsch!","Hä? Das versteht doch keiner."] },
    { s:3, f:"Was bedeutet „CC“ in einer E-Mail?", o:["Die Person bekommt eine Kopie.","Die E-Mail ist vertraulich.","Die E-Mail ist dringend.","Die Person muss antworten."] },
    { s:4, f:"„Ich verbinde Sie.“ bedeutet:", o:["Ich stelle Sie zu einer anderen Person durch.","Ich beende das Gespräch jetzt leider.","Ich rufe Sie später noch einmal zurück.","Ich schicke Ihnen die Infos per E-Mail."] },
    { s:4, f:"Welcher Betreff ist für eine E-Mail an die Personalabteilung am besten?", o:["Urlaubsantrag 4.–8. März","Hallo, ich habe eine Frage!!!","Bitte schnell lesen – wichtig","Eine kleine Frage von mir"] },
    { s:5, f:"Was ist eine Telefonnotiz?", o:["eine kurze Nachricht über einen Anruf für jemand anderen","ein Vertrag für ein Diensthandy","eine Liste aller Telefonnummern der Firma","ein ausführliches Protokoll einer Sitzung"] },
    { s:5, f:"Welche Formulierung ist in einer Beschwerde-E-Mail sachlich?", o:["Leider ist die Lieferung unvollständig.","Ihre Firma ist wirklich eine einzige Katastrophe!","Sie haben schon wieder alles falsch gemacht.","Ich bin total sauer und will mein Geld zurück!!!"] } ] },

  { id:"nvv", name:"Nomen-Verb-Verbindungen", icon:"🔗", fragen:[
    { s:1, f:"eine Entscheidung …", o:["treffen","machen","stellen","nehmen"] },
    { s:1, f:"eine Frage …", o:["stellen","legen","treffen","bringen"] },
    { s:2, f:"Rücksicht auf jemanden …", o:["nehmen","geben","treffen","stellen"] },
    { s:2, f:"einen Antrag …", o:["stellen","treffen","nehmen","führen"] },
    { s:3, f:"etwas in Anspruch …", o:["nehmen","stellen","bringen","setzen"] },
    { s:3, f:"„zur Verfügung stellen“ bedeutet:", o:["bereitstellen","verbieten","kontrollieren","teuer verkaufen"] },
    { s:4, f:"Kritik an etwas …", o:["üben","machen","treffen","nehmen"] },
    { s:4, f:"„etwas zum Ausdruck bringen“ bedeutet:", o:["etwas sagen / zeigen","etwas ausdrucken","etwas wegbringen","etwas vergessen"] },
    { s:5, f:"Maßnahmen …", o:["ergreifen","greifen","fangen","halten"] },
    { s:5, f:"„etwas in Kauf nehmen“ bedeutet:", o:["einen Nachteil akzeptieren","etwas günstig kaufen","etwas Gekauftes zurückgeben","etwas schnell verkaufen"] } ] },

  { id:"praep", name:"Verben mit Präposition", icon:"🧲", fragen:[
    { s:1, f:"Ich warte … den Bus.", o:["auf","für","an","nach"] },
    { s:1, f:"Ich interessiere mich … die Stelle.", o:["für","auf","an","über"] },
    { s:2, f:"Wir müssen uns … die neue Software gewöhnen.", o:["an","auf","mit","für"] },
    { s:2, f:"Ich bewerbe mich … eine Stelle als Lagerist.", o:["um","für","auf","an"] },
    { s:3, f:"Die Kollegin beschwert sich … den Lärm.", o:["über","auf","an","von"] },
    { s:3, f:"Das Team besteht … fünf Personen.", o:["aus","von","mit","in"] },
    { s:4, f:"Ich bin … dem Ergebnis zufrieden.", o:["mit","über","von","an"] },
    { s:4, f:"Die Firma ist … ausländische Fachkräfte angewiesen.", o:["auf","an","für","zu"] },
    { s:5, f:"Wir haben uns … eine Lösung geeinigt.", o:["auf","über","mit","für"] },
    { s:5, f:"Wegen des Personalmangels hat er … seinen Urlaub verzichtet.", o:["auf","für","an","von"] } ] },

  { id:"konnektoren", name:"Konnektoren", icon:"🔀", fragen:[
    { s:1, f:"Ich komme heute später, … der Bus Verspätung hat.", o:["weil","deshalb","trotzdem","aber"] },
    { s:1, f:"Ich bin krank. … bleibe ich zu Hause.", o:["Deshalb","Weil","Obwohl","Damit"] },
    { s:2, f:"… es regnet, fahre ich mit dem Fahrrad zur Arbeit.", o:["Obwohl","Weil","Deshalb","Trotzdem"] },
    { s:2, f:"Sie macht einen Kurs, … sie bessere Chancen hat.", o:["damit","um","weil","sodass"] },
    { s:3, f:"… ich mehr Erfahrung habe, desto mehr verdiene ich.", o:["Je","Desto","Als","Wenn"] },
    { s:3, f:"Die Maschine war kaputt, … wir nicht arbeiten konnten.", o:["sodass","damit","obwohl","trotzdem"] },
    { s:4, f:"… ich in Rente gehe, möchte ich noch eine Weiterbildung machen.", o:["Bevor","Nachdem","Seitdem","Während"] },
    { s:4, f:"Er arbeitet nicht nur im Lager, … auch im Büro.", o:["sondern","aber","oder","und"] },
    { s:5, f:"Die Bezahlung ist gut. … ist die Arbeitszeit sehr lang.", o:["Allerdings","Weil","Sodass","Damit"] },
    { s:5, f:"… wir den Auftrag bekommen, brauchen wir mehr Personal.", o:["Falls","Obwohl","Trotzdem","Seit"] } ] },

  { id:"passiv", name:"Passiv", icon:"⚙️", fragen:[
    { s:1, f:"Die Pakete … jeden Morgen geliefert.", o:["werden","sind","haben","wird"] },
    { s:1, f:"Das Büro … jeden Abend geputzt.", o:["wird","werden","ist","hat"] },
    { s:2, f:"Passiv Präteritum: Die Ware … gestern verschickt.", o:["wurde","wird","worden","war gewesen"] },
    { s:2, f:"Der Antrag ist schon … worden.", o:["bearbeitet","bearbeiten","bearbeitete","zu bearbeiten"] },
    { s:3, f:"Welcher Satz ist Passiv Perfekt?", o:["Der Vertrag ist unterschrieben worden.","Der Vertrag wurde unterschrieben.","Der Vertrag wird unterschrieben.","Der Vertrag hat unterschrieben."] },
    { s:3, f:"Aktiv: „Man repariert die Heizung.“ – Passiv?", o:["Die Heizung wird repariert.","Die Heizung repariert.","Die Heizung hat repariert.","Die Heizung ist reparieren."] },
    { s:4, f:"Passiv mit Modalverb: Die Rechnung muss bis Freitag …", o:["bezahlt werden","bezahlen werden","bezahlt worden","werden bezahlt"] },
    { s:4, f:"Zustandspassiv: Das Lager … schon aufgeräumt.", o:["ist","wird","wurde","worden"] },
    { s:5, f:"Ersatzform: „Das Formular ist leicht auszufüllen.“ bedeutet:", o:["Das Formular kann leicht ausgefüllt werden.","Das Formular muss ausgefüllt werden.","Das Formular ist ausgefüllt worden.","Das Formular wird nicht ausgefüllt."] },
    { s:5, f:"„Das Problem lässt sich lösen.“ bedeutet:", o:["Das Problem kann gelöst werden.","Das Problem muss gelöst werden.","Das Problem darf nicht gelöst werden.","Das Problem wurde gelöst."] } ] },

  { id:"hoeflich", name:"Höflich & Konjunktiv II", icon:"🎩", fragen:[
    { s:1, f:"Was ist am höflichsten?", o:["Könnten Sie mir bitte helfen?","Helfen Sie mir jetzt sofort!","Hilf mir mal schnell, ja?","Sie müssen mir jetzt helfen."] },
    { s:1, f:"Ich … gern einen Termin vereinbaren.", o:["würde","werde","wurde","wäre"] },
    { s:2, f:"… Sie so freundlich, mir das Formular zu schicken?", o:["Wären","Würden","Hätten","Sind"] },
    { s:2, f:"Ich … eine Frage zum Dienstplan.", o:["hätte","wäre","würde","habe gehabt"] },
    { s:3, f:"Wenn ich mehr Zeit …, würde ich einen Kurs machen.", o:["hätte","habe","hatte","wäre"] },
    { s:3, f:"Ein höflicher Vorschlag:", o:["Wir könnten das Meeting verschieben.","Wir verschieben das Meeting jetzt einfach.","Das Meeting ist jetzt am Donnerstag, basta.","Verschieben Sie das Meeting auf Donnerstag!"] },
    { s:4, f:"Welche Bitte ist am formellsten?", o:["Dürfte ich Sie um eine Antwort bitten?","Antworten Sie mir bitte bis spätestens morgen.","Schreib mir doch bitte bis morgen zurück.","Kannst du mir vielleicht bis morgen antworten?"] },
    { s:4, f:"Irrealer Wunsch: Wenn ich doch nur früher Deutsch gelernt …!", o:["hätte","habe","würde","wäre"] },
    { s:5, f:"Vergangenheit: Wenn der Zug pünktlich gewesen wäre, … ich nicht zu spät gekommen.", o:["wäre","hätte","würde","war"] },
    { s:5, f:"Ratschlag: „An deiner Stelle … ich mit dem Chef sprechen.“", o:["würde","werde","wurde","hätte"] } ] },

  { id:"lohn", name:"Lohn & Versicherung", icon:"💶", fragen:[
    { s:1, f:"Wie heißt der Lohn vor den Abzügen?", o:["Bruttolohn","Nettolohn","Mindestlohn","Urlaubsgeld"] },
    { s:1, f:"Was bekommt man auf das Konto überwiesen?", o:["den Nettolohn","den Bruttolohn","die Steuer","den Beitrag"] },
    { s:2, f:"Welche Versicherung zahlt, wenn man arbeitslos wird?", o:["die Arbeitslosenversicherung","die Haftpflichtversicherung","die Unfallversicherung","die Hausratversicherung"] },
    { s:2, f:"Wo steht, wie viel Steuern und Beiträge abgezogen wurden?", o:["auf der Lohnabrechnung","im unterschriebenen Arbeitsvertrag","im Arbeitszeugnis vom letzten Job","in der Bestätigung der Krankenkasse"] },
    { s:3, f:"Wer zahlt die Beiträge zur gesetzlichen Unfallversicherung für Arbeitsunfälle?", o:["allein der Arbeitgeber","allein der Arbeitnehmer","beide je zur Hälfte","der Staat"] },
    { s:3, f:"Was ist die Steuer-ID?", o:["eine persönliche Nummer für das Finanzamt","die Nummer des eigenen Bankkontos","die Personalnummer in der eigenen Firma","die Versichertennummer der Krankenkasse"] },
    { s:4, f:"Wie lange zahlt der Arbeitgeber bei Krankheit normalerweise den Lohn weiter?", o:["bis zu 6 Wochen","bis zu 2 Wochen","bis zu 6 Monaten","gar nicht"] },
    { s:4, f:"Was ist die Lohnsteuerklasse für Ledige ohne Kinder?", o:["Klasse I","Klasse III","Klasse V","Klasse VI"] },
    { s:5, f:"Zu den fünf Säulen der Sozialversicherung gehört NICHT …", o:["die Kfz-Versicherung","die Pflegeversicherung","die Rentenversicherung","die Krankenversicherung"] },
    { s:5, f:"Was ist ein Minijob?", o:["ein Job mit geringem Monatsverdienst","ein Job nur für Jugendliche unter 18 Jahren","eine Arbeit ohne Vertrag und ohne Anmeldung","ein Praktikum während der Ausbildung"] } ] },

  { id:"sicherheit", name:"Arbeitsschutz & Gesundheit", icon:"🦺", fragen:[
    { s:1, f:"Was trägt man auf einer Baustelle auf dem Kopf?", o:["einen Schutzhelm","eine warme Wollmütze","eine Baseballkappe","einen Sonnenhut"] },
    { s:1, f:"Was macht man zuerst, wenn man krank ist und nicht arbeiten kann?", o:["den Arbeitgeber sofort informieren","nichts sagen","morgen kommen","eine E-Mail an Kollegen schreiben"] },
    { s:2, f:"Wo findet man Pflaster und Verbandsmaterial im Betrieb?", o:["im Erste-Hilfe-Kasten","im Feuerlöscher","im Spind","im Pausenraum-Kühlschrank"] },
    { s:2, f:"Was ist ein Notausgang?", o:["ein Ausgang für den Notfall","der Haupteingang für Kunden und Besucher","eine Tür zum Lager, nur für Mitarbeitende","ein Fahrstuhl, den man bei Feuer benutzt"] },
    { s:3, f:"Welche Farbe haben Rettungszeichen (z. B. Notausgang) meistens?", o:["grün","rot","blau","gelb"] },
    { s:3, f:"Was ist ein Arbeitsunfall?", o:["ein Unfall bei der Arbeit oder auf dem Arbeitsweg","ein Unfall im Urlaub oder am Wochenende","ein Fehler in der Buchhaltung der Firma","ein Streit mit dem Chef während der Arbeit"] },
    { s:4, f:"Ab dem wievielten Krankheitstag braucht man laut Gesetz spätestens eine Arbeitsunfähigkeitsbescheinigung?", o:["ab dem 4. Tag (oft früher laut Vertrag)","ab dem 1. Tag (ohne Ausnahme)","ab dem 10. Tag (zweite Woche)","erst nach 6 Wochen Krankheit"] },
    { s:4, f:"Wer ist im Betrieb für Erste Hilfe ausgebildet?", o:["der Ersthelfer / die Ersthelferin","der Hausmeister / die Hausmeisterin","der Betriebsrat","die Personalabteilung"] },
    { s:5, f:"Was bedeutet ein gelbes Dreieck mit schwarzem Rand als Schild?", o:["Warnung vor einer Gefahr","Hinweis auf einen Notausgang","Verbot (das ist nicht erlaubt)","Gebot (Pflicht)"] },
    { s:5, f:"Ein blaues rundes Schild bedeutet …", o:["ein Gebot (Pflicht)","ein Verbot (z. B. Rauchen verboten)","eine Warnung (z. B. Rutschgefahr)","einen Rettungsweg (z. B. Notausgang)"] } ] },

  { id:"abk", name:"Abkürzungen im Job", icon:"🔤", fragen:[
    { s:1, f:"Was bedeutet „Azubi“?", o:["Auszubildende/r","Arbeitszeit-Bilanz","Außendienst-Büro","Arbeitslose/r"] },
    { s:1, f:"Was bedeutet „z. B.“?", o:["zum Beispiel","zurück bitte","zur Besprechung","zu Beginn"] },
    { s:2, f:"„Mo.–Fr.“ bedeutet:", o:["Montag bis Freitag","Morgen bis Freitag","Monat Februar","Montag und Freitag"] },
    { s:2, f:"Was bedeutet „Tel.“?", o:["Telefon","Teilnehmer","Termin","Text"] },
    { s:3, f:"Was ist eine „GmbH“?", o:["Gesellschaft mit beschränkter Haftung","Gemeinschaft mit besonderen Hilfen","Geld mit bestimmter Höhe","Gesetz mit Bundeshaftung"] },
    { s:3, f:"„i. A.“ vor einer Unterschrift bedeutet:", o:["im Auftrag","im Allgemeinen","in Arbeit","ist abwesend"] },
    { s:4, f:"Was bedeutet „o. g.“ in einem Brief?", o:["oben genannt","ohne Gewähr","offizielle Genehmigung","oder gleich"] },
    { s:4, f:"„AU“ beim Arzt bedeutet:", o:["Arbeitsunfähigkeitsbescheinigung","Arbeitsunfall-Meldung","Aufenthaltsbescheinigung","Ausbildungsunterlagen"] },
    { s:5, f:"„MwSt.“ steht für …", o:["Mehrwertsteuer","Mindestwochenstunden","Mitarbeiterstelle","Monatsstatistik"] },
    { s:5, f:"„u. U.“ bedeutet:", o:["unter Umständen","und Unterschrift","ungültige Unterlagen","unbefristet und unkündbar"] } ] },

  { id:"nominal", name:"Nominalstil", icon:"🏛️", fragen:[
    { s:1, f:"Nomen zu „bewerben“:", o:["die Bewerbung","das Bewerben","der Bewerb","die Beworbenheit"] },
    { s:1, f:"Nomen zu „entscheiden“:", o:["die Entscheidung","die Entscheidigung","das Entschied","die Scheidung"] },
    { s:2, f:"„Nachdem wir angekommen waren, …“ – Nominalstil:", o:["Nach unserer Ankunft …","Bei unserer Ankunft …","Vor unserer Ankunft …","Wegen unserer Ankunft …"] },
    { s:2, f:"„Weil es stark regnete, …“ – Nominalstil:", o:["Wegen des starken Regens …","Trotz des starken Regens …","Bei starkem Regnen …","Während starkem Regen …"] },
    { s:3, f:"„Obwohl er krank war, kam er.“ – Nominalstil:", o:["Trotz seiner Krankheit kam er.","Wegen seiner Krankheit kam er.","Bei seiner Krankheit kam er.","Seit seiner Krankheit kam er."] },
    { s:3, f:"„Während der Chef verreist ist …“ – Nominalstil:", o:["Während der Abwesenheit des Chefs …","Nach der Abwesenheit des Chefs …","Wegen der Abwesenheit des Chefs …","Vor der Abwesenheit des Chefs …"] },
    { s:4, f:"„Um Kosten zu sparen …“ – Nominalstil:", o:["Zur Einsparung von Kosten …","Trotz der Einsparung von Kosten …","Wegen der Einsparung von Kosten …","Ohne Einsparung von Kosten …"] },
    { s:4, f:"„Wenn man den Vertrag kündigt …“ – Nominalstil:", o:["Bei Kündigung des Vertrags …","Trotz Kündigung des Vertrags …","Seit Kündigung …","Ohne Vertrag …"] },
    { s:5, f:"„Bevor die neue Software eingeführt wird …“ – Nominalstil:", o:["Vor der Einführung der neuen Software …","Nach der Einführung der neuen Software …","Bei der Einführung neuer Software …","Wegen der Software-Einführung …"] },
    { s:5, f:"„Indem man regelmäßig Pausen macht …“ – Nominalstil:", o:["Durch regelmäßige Pausen …","Trotz regelmäßiger Pausen …","Ohne regelmäßige Pausen …","Nach regelmäßigen Pausen …"] } ] }
];

window.JEOPARDY_FINALE = [
  { kat:"Arbeitsrecht", f:"Was muss der Arbeitgeber den Beschäftigten laut Nachweisgesetz schriftlich geben?", o:["die wesentlichen Vertragsbedingungen (z. B. Lohn, Arbeitszeit)","ein Arbeitszeugnis","eine Abmahnung","die Steuererklärung"] },
  { kat:"Nominalstil", f:"„Nachdem der Vertrag unterschrieben worden war, begann das Projekt.“ – Nominalstil?", o:["Nach der Unterzeichnung des Vertrags begann das Projekt.","Vor der Unterzeichnung des Vertrags begann das Projekt.","Trotz der Unterzeichnung des Vertrags begann das Projekt.","Wegen dem Vertrag begann das Projekt."] },
  { kat:"Konjunktiv II", f:"Welcher Satz ist richtig?", o:["Hätte ich das gewusst, wäre ich früher gekommen.","Hätte ich das gewusst, hätte ich früher gekommen.","Wäre ich das gewusst, wäre ich früher gekommen.","Würde ich das gewusst, wäre ich früher gekommen."] },
  { kat:"Passiv", f:"„Die neuen Kollegen müssen eingearbeitet werden.“ – Wer macht etwas?", o:["Es wird nicht gesagt – wichtig ist die Handlung.","die neuen Kollegen","der Chef – das steht im Satz","niemand, es ist Vergangenheit"] },
  { kat:"Betrieb", f:"Welches Gremium vertritt die Interessen der Beschäftigten im Betrieb?", o:["der Betriebsrat","die Geschäftsführung","die Personalabteilung","der Aufsichtsrat"] },
  { kat:"Verben mit Präposition", f:"Welcher Satz ist richtig?", o:["Ich bin für die Organisation des Teamtreffens zuständig.","Ich bin an die Organisation des Teamtreffens zuständig.","Ich bin über die Organisation des Teamtreffens zuständig.","Ich bin mit der Organisation des Teamtreffens zuständig."] }
];
