/* =========================================================
   GRAMMATIK-JEOPARDY – Fragenkatalog Teil 1
   Typen:  (ohne t) Auswahl: o[0] richtig – wird gemischt
           t:"lesen"  kurzer Text (txt) + Auswahlfrage
           t:"satz"   Satz bauen: w = Bausteine in richtiger Reihenfolge, alt = weitere richtige Reihenfolgen (Text), l = Lösung zum Anzeigen
           t:"reihe"  Reihenfolge: w = Teile in richtiger Reihenfolge
   s = Stufe 1–5
   ========================================================= */
window.JEOPARDY_TITEL = "Grammatik-Jeopardy";
window.JEOPARDY_KATEGORIEN = (window.JEOPARDY_KATEGORIEN || []).concat([
  { id:"konn", name:"Konnektoren", icon:"🔀", fragen:[
    { s:1, f:"Ich lerne Deutsch, … ich in Deutschland arbeiten möchte.", o:["weil","deshalb","trotzdem","denn"] },
    { s:1, f:"Es regnet. … nehme ich einen Schirm mit.", o:["Deshalb","Weil","Obwohl","Aber"] },
    { s:2, f:"… er krank ist, geht er zur Arbeit.", o:["Obwohl","Weil","Wenn","Trotzdem"] },
    { s:2, t:"satz", f:"Bilde einen Satz:", w:["ich","bleibe","heute","zu Hause","weil","ich","krank","bin"], alt:["weil ich krank bin bleibe ich heute zu hause","heute bleibe ich zu hause weil ich krank bin"], l:"Ich bleibe heute zu Hause, weil ich krank bin." },
    { s:2, f:"Der Bus kam nicht. … bin ich zu Fuß gegangen.", o:["Deshalb","Obwohl","Weil","Damit"] },
    { s:3, f:"… ich nach Hause komme, rufe ich dich an.", o:["Sobald","Seitdem","Obwohl","Damit"] },
    { s:3, f:"Er spricht sehr gut Deutsch, … er erst seit zwei Jahren hier lebt.", o:["obwohl","weil","sodass","damit"] },
    { s:3, t:"lesen", txt:"Mira wollte am Wochenende wandern. Weil es aber den ganzen Samstag geregnet hat, ist sie zu Hause geblieben und hat für ihre Prüfung gelernt. Am Sonntag schien die Sonne – trotzdem ist sie nicht gewandert, denn sie war zu müde.", f:"Warum ist Mira am Sonntag nicht gewandert?", o:["Sie war zu müde.","Es hat geregnet.","Sie musste für die Prüfung lernen.","Die Sonne war zu stark."] },
    { s:4, f:"Du musst dich beeilen, … verpasst du den Zug.", o:["sonst","deshalb","trotzdem","damit"] },
    { s:4, t:"reihe", f:"Bringe die Sätze in eine logische Reihenfolge:", w:["Zuerst habe ich die Stellenanzeige gelesen.","Dann habe ich das Anschreiben formuliert.","Danach habe ich die Bewerbung per E-Mail geschickt.","Eine Woche später bekam ich eine Einladung."] },
    { s:5, t:"satz", f:"Bilde einen Satz mit „trotzdem“:", w:["die Arbeit","war","anstrengend","trotzdem","hat","sie","Spaß","gemacht"], l:"Die Arbeit war anstrengend, trotzdem hat sie Spaß gemacht." },
    { s:5, f:"Welcher Satz ist RICHTIG?", o:["Ich war müde, deshalb bin ich früh ins Bett gegangen.","Ich war müde, deshalb ich bin früh ins Bett gegangen.","Ich war müde, weil bin ich früh ins Bett gegangen.","Ich war müde, denn bin ich früh ins Bett gegangen."] } ] },

  { id:"zweiteilig", name:"Zweiteilige Konnektoren", icon:"🔁", fragen:[
    { s:1, f:"Ich trinke … Kaffee … Tee – ich trinke nur Wasser.", o:["weder – noch","sowohl – als auch","entweder – oder","nicht nur – sondern auch"] },
    { s:1, f:"Wir fahren … mit dem Bus … mit dem Zug – das entscheiden wir morgen.", o:["entweder – oder","weder – noch","sowohl – als auch","je – desto"] },
    { s:2, f:"Sie spricht … Arabisch … Englisch. (beides)", o:["sowohl – als auch","weder – noch","entweder – oder","zwar – aber"] },
    { s:2, f:"… länger ich in Deutschland lebe, … besser verstehe ich die Kultur.", o:["Je – desto","Sowohl – als auch","Zwar – aber","Entweder – oder"] },
    { s:2, f:"Die Wohnung ist … schön, … leider sehr teuer.", o:["zwar – aber","weder – noch","je – desto","sowohl – als auch"] },
    { s:3, t:"satz", f:"Bilde einen Satz:", w:["je","mehr","du","übst","desto","sicherer","wirst","du"], l:"Je mehr du übst, desto sicherer wirst du." },
    { s:3, f:"Er ist … pünktlich, … auch sehr zuverlässig.", o:["nicht nur – sondern","weder – noch","entweder – oder","je – desto"] },
    { s:3, t:"lesen", txt:"Herr Kaya sucht eine neue Stelle. Er möchte weder im Schichtdienst arbeiten noch jeden Tag lange pendeln. Eine Stelle in Teilzeit wäre für ihn sowohl finanziell als auch familiär in Ordnung.", f:"Was möchte Herr Kaya NICHT?", o:["Schichtdienst","eine Teilzeitstelle","eine Stelle in der Nähe","mehr Zeit für die Familie"] },
    { s:4, f:"Welcher Satz ist RICHTIG?", o:["Je früher wir anfangen, desto früher sind wir fertig.","Je früher wir anfangen, desto wir sind früher fertig.","Je früher fangen wir an, desto früher sind wir fertig.","Je früher wir anfangen, desto früher wir fertig sind."] },
    { s:4, t:"satz", f:"Bilde einen Satz mit „zwar … aber“:", w:["der Job","ist","zwar","gut bezahlt","aber","sehr","stressig"], l:"Der Job ist zwar gut bezahlt, aber sehr stressig." },
    { s:5, f:"„Weder der Chef noch die Kollegen … Bescheid.“", o:["wussten","wusste","wissen nicht","wusstet"] },
    { s:5, f:"Welcher Satz bedeutet: Man hat zwei Möglichkeiten und muss eine wählen?", o:["Entweder du kündigst, oder du sprichst mit dem Chef.","Du kündigst sowohl als auch du sprichst mit dem Chef.","Weder kündigst du noch sprichst du mit dem Chef.","Je mehr du kündigst, desto mehr sprichst du mit dem Chef."] } ] },

  { id:"umzu", name:"um … zu / damit / ohne … zu", icon:"🎯", fragen:[
    { s:1, f:"Ich mache einen Kurs, … besser Deutsch zu sprechen.", o:["um","damit","ohne","weil"] },
    { s:1, f:"Sie spart Geld, … sie im Sommer reisen kann.", o:["damit","um","ohne","statt"] },
    { s:2, f:"Er ist gegangen, … sich zu verabschieden.", o:["ohne","um","damit","statt dass"] },
    { s:2, t:"satz", f:"Bilde einen Satz mit „um … zu“:", w:["ich","stehe","früh","auf","um","pünktlich","zu sein"], l:"Ich stehe früh auf, um pünktlich zu sein." },
    { s:2, f:"… fernzusehen, solltest du lieber lernen.", o:["Statt","Um","Ohne","Damit"] },
    { s:3, f:"Wann braucht man „damit“ und NICHT „um … zu“?", o:["wenn die Subjekte in den beiden Satzteilen verschieden sind","wenn das Subjekt in beiden Satzteilen gleich ist","immer in der Vergangenheit","nur bei Modalverben"] },
    { s:3, f:"Der Chef erklärt alles genau, … die neuen Kollegen keine Fehler machen.", o:["damit","um","ohne","statt"] },
    { s:3, t:"satz", f:"Bilde einen Satz mit „ohne … zu“:", w:["er","hat","den Vertrag","unterschrieben","ohne","ihn","zu lesen"], l:"Er hat den Vertrag unterschrieben, ohne ihn zu lesen." },
    { s:4, f:"Welcher Satz ist RICHTIG?", o:["Ich rufe an, um einen Termin zu vereinbaren.","Ich rufe an, um ich einen Termin vereinbare.","Ich rufe an, damit einen Termin zu vereinbaren.","Ich rufe an, um zu einen Termin vereinbaren."] },
    { s:4, t:"lesen", txt:"Liebe Kolleginnen und Kollegen, ab Montag wird der Haupteingang renoviert. Damit niemand im Staub warten muss, nutzen Sie bitte den Seiteneingang. Um Unfälle zu vermeiden, betreten Sie die Baustelle bitte nicht.", f:"Warum soll man den Seiteneingang nutzen?", o:["damit niemand im Staub warten muss","um die Baustelle zu besichtigen","weil der Seiteneingang neu ist","um schneller im Büro zu sein"] },
    { s:5, f:"„Sie arbeitet am Wochenende, statt … zu erholen.“", o:["sich","ihr","sie","zu sich"] },
    { s:5, f:"Welche Variante ist FALSCH?", o:["Ich lerne viel, damit ich die Prüfung zu bestehen.","Ich lerne viel, um die Prüfung zu bestehen.","Ich lerne viel, damit ich die Prüfung bestehe.","Ich lerne viel, damit mein Lehrer zufrieden ist."] } ] },

  { id:"nebensatz", name:"Nebensätze & Wortstellung", icon:"🧩", fragen:[
    { s:1, f:"Ich weiß, dass er morgen …", o:["kommt","kommt er","er kommt","morgen kommt"] },
    { s:1, f:"Kannst du mir sagen, wo der Bahnhof …?", o:["ist","ist er","befindet ist","sein"] },
    { s:2, f:"Ich frage mich, … er die Prüfung bestanden hat.", o:["ob","dass","wenn","was"] },
    { s:2, t:"satz", f:"Bilde eine indirekte Frage:", w:["können","Sie","mir","sagen","wann","der Kurs","beginnt"], l:"Können Sie mir sagen, wann der Kurs beginnt?" },
    { s:2, f:"Weißt du, … die Besprechung dauert?", o:["wie lange","ob lange","dass wie lange","was lange"] },
    { s:3, f:"Ich glaube, dass er heute nicht … .", o:["kommen kann","kann kommen","kommen können","kann er kommen"] },
    { s:3, t:"satz", f:"Bilde einen Satz:", w:["ich","bin","sicher","dass","sie","die Stelle","bekommen","hat"], l:"Ich bin sicher, dass sie die Stelle bekommen hat." },
    { s:3, f:"Welcher Satz ist RICHTIG?", o:["Er sagt, dass er keine Zeit hat.","Er sagt, dass er hat keine Zeit.","Er sagt, dass hat er keine Zeit.","Er sagt, er dass keine Zeit hat."] },
    { s:4, f:"Ich weiß nicht, ob ich morgen … .", o:["arbeiten muss","muss arbeiten","arbeiten müssen","muss ich arbeiten"] },
    { s:4, t:"reihe", f:"Bringe die Satzglieder in die richtige Reihenfolge (Nebensatz):", w:["…, weil","ich","gestern","beim Arzt","gewesen","bin"] },
    { s:5, f:"Er hat erzählt, dass er die Wohnung nicht … .", o:["hat mieten können","mieten können hat","gemietet können hat","hat gemietet können"] },
    { s:5, f:"Welcher Satz ist RICHTIG?", o:["Wenn ich Zeit habe, komme ich vorbei.","Wenn ich habe Zeit, komme ich vorbei.","Wenn ich Zeit habe, ich komme vorbei.","Wenn habe ich Zeit, komme ich vorbei."] } ] },

  { id:"relativ", name:"Relativsätze", icon:"🔗", fragen:[
    { s:1, f:"Das ist der Mann, … im Büro neben mir sitzt.", o:["der","den","dem","dessen"] },
    { s:1, f:"Die Kollegin, … ich gestern getroffen habe, ist sehr nett.", o:["die","der","den","deren"] },
    { s:2, f:"Das Buch, … ich gerade lese, ist spannend.", o:["das","dem","dessen","der"] },
    { s:2, f:"Der Kollege, … ich geholfen habe, hat sich bedankt.", o:["dem","den","der","dessen"] },
    { s:2, t:"satz", f:"Bilde einen Relativsatz:", w:["das ist","die Firma","bei","der","ich","arbeite"], l:"Das ist die Firma, bei der ich arbeite." },
    { s:3, f:"Die Stadt, in … ich wohne, ist klein.", o:["der","die","dem","denen"] },
    { s:3, f:"Die Kinder, … ich die Geschichte vorgelesen habe, waren begeistert.", o:["denen","die","deren","den"] },
    { s:3, t:"lesen", txt:"Gestern habe ich die Nachbarin getroffen, deren Sohn mit meinem Sohn in eine Klasse geht. Sie hat mir von einem Sportverein erzählt, in dem die Kinder kostenlos Fußball spielen können.", f:"Was ist kostenlos?", o:["Fußball spielen im Sportverein","der Unterricht in der Klasse","das Treffen mit der Nachbarin","die Fahrt zum Verein"] },
    { s:4, f:"Der Mitarbeiter, … Auto kaputt ist, kommt heute mit dem Bus.", o:["dessen","deren","dem","der"] },
    { s:4, f:"Die Firma, … Chefin ich kenne, sucht neue Leute.", o:["deren","dessen","der","die"] },
    { s:5, f:"Das ist alles, … ich weiß.", o:["was","das","dass","welches"] },
    { s:5, t:"satz", f:"Bilde einen Relativsatz:", w:["die Kunden","mit","denen","wir","gestern","telefoniert","haben","sind","zufrieden"], l:"Die Kunden, mit denen wir gestern telefoniert haben, sind zufrieden." } ] },

  { id:"passivg", name:"Passiv", icon:"⚙️", fragen:[
    { s:1, f:"Das Auto … gerade repariert.", o:["wird","ist","hat","werden"] },
    { s:1, f:"Die Briefe … jeden Tag abgeholt.", o:["werden","wird","sind","haben"] },
    { s:2, f:"Das Haus … 1990 gebaut.", o:["wurde","wird","worden","ist geworden"] },
    { s:2, t:"satz", f:"Bilde einen Passivsatz:", w:["die Rechnung","wird","morgen","bezahlt"], alt:["morgen wird die rechnung bezahlt"], l:"Die Rechnung wird morgen bezahlt." },
    { s:2, f:"Aktiv: „Der Arzt untersucht den Patienten.“ – Passiv:", o:["Der Patient wird vom Arzt untersucht.","Der Patient untersucht vom Arzt.","Der Patient wird den Arzt untersucht.","Der Patient ist vom Arzt untersuchen."] },
    { s:3, f:"Das Paket ist schon … worden.", o:["geliefert","liefern","geliefert werden","lieferte"] },
    { s:3, f:"Die Fenster müssen … werden.", o:["geputzt","putzen","geputzt worden","zu putzen"] },
    { s:3, t:"reihe", f:"Bringe die Arbeitsschritte in die richtige Reihenfolge:", w:["Die Bestellung wird aufgenommen.","Die Ware wird verpackt.","Das Paket wird verschickt.","Die Ware wird beim Kunden zugestellt."] },
    { s:4, f:"Welcher Satz ist Passiv Perfekt?", o:["Die Stelle ist neu besetzt worden.","Die Stelle wurde neu besetzt.","Die Stelle wird neu besetzt.","Die Stelle hat sich neu besetzt."] },
    { s:4, t:"lesen", txt:"Hinweis an alle Mitarbeitenden: Die Kantine wird ab nächster Woche renoviert. Das Mittagessen wird in dieser Zeit im Konferenzraum ausgegeben. Getränke können wie gewohnt am Automaten gekauft werden.", f:"Wo bekommt man nächste Woche das Mittagessen?", o:["im Konferenzraum","in der Kantine","am Automaten","gar nicht"] },
    { s:5, f:"„Hier darf nicht geraucht werden.“ – Was bedeutet das?", o:["Rauchen ist hier verboten.","Hier muss man rauchen.","Hier wurde früher geraucht.","Hier raucht man nicht gern."] },
    { s:5, f:"Welcher Satz ist RICHTIG?", o:["Der Fehler hätte früher bemerkt werden müssen.","Der Fehler hätte früher bemerkt müssen werden.","Der Fehler hätte früher werden bemerkt müssen.","Der Fehler müsste früher bemerkt worden hätte."] } ] },

  { id:"konj2", name:"Konjunktiv II", icon:"🎩", fragen:[
    { s:1, f:"Wenn ich Zeit …, würde ich mitkommen.", o:["hätte","habe","hatte","würde"] },
    { s:1, f:"… Sie mir bitte helfen?", o:["Könnten","Können würden","Konnten","Kannst"] },
    { s:2, f:"Wenn ich reich …, würde ich ein Haus kaufen.", o:["wäre","hätte","war","würde"] },
    { s:2, t:"satz", f:"Bilde einen höflichen Satz:", w:["ich","hätte","gern","einen Termin"], alt:["gern hätte ich einen termin"], l:"Ich hätte gern einen Termin." },
    { s:2, f:"An deiner Stelle … ich mehr Pausen machen.", o:["würde","werde","wäre","hätte"] },
    { s:3, f:"Ich wünschte, ich … besser Deutsch sprechen.", o:["könnte","kann","konnte","könne"] },
    { s:3, t:"satz", f:"Bilde einen irrealen Bedingungssatz:", w:["wenn","ich","ein Auto","hätte","würde","ich","nicht","mit dem Bus","fahren"], alt:["ich würde nicht mit dem bus fahren wenn ich ein auto hätte"], l:"Wenn ich ein Auto hätte, würde ich nicht mit dem Bus fahren." },
    { s:3, f:"Er tut so, als ob er alles … .", o:["wüsste","weiß","wusste","wissen würde"] },
    { s:4, f:"Wenn ich das gewusst …, wäre ich gekommen.", o:["hätte","wäre","würde","habe"] },
    { s:4, t:"lesen", txt:"Lieber Ahmet, danke für die Einladung! Ich wäre sehr gern zu deiner Feier gekommen, aber ich musste leider arbeiten. Hätte ich früher davon gewusst, hätte ich meinen Dienst getauscht.", f:"Was stimmt?", o:["Die Person war nicht auf der Feier.","Die Person war auf der Feier.","Die Person hat den Dienst getauscht.","Ahmet hat zu spät abgesagt."] },
    { s:5, f:"Ohne deine Hilfe … ich das nicht geschafft.", o:["hätte","wäre","würde","habe"] },
    { s:5, f:"Welcher Satz ist RICHTIG?", o:["Wenn der Zug pünktlich gewesen wäre, hätte ich den Termin geschafft.","Wenn der Zug pünktlich gewesen hätte, wäre ich den Termin geschafft.","Wenn der Zug pünktlich wäre gewesen, hätte ich den Termin geschafft.","Wenn der Zug pünktlich gewesen wäre, wäre ich den Termin geschafft."] } ] },

  { id:"zeit", name:"Zeitformen", icon:"⏳", fragen:[
    { s:1, f:"Gestern … ich lange gearbeitet.", o:["habe","bin","hatte gewesen","werde"] },
    { s:1, f:"Wir … letzte Woche nach Hamburg gefahren.", o:["sind","haben","werden","waren gewesen"] },
    { s:2, f:"Präteritum von „gehen“: Er … nach Hause.", o:["ging","gang","gehte","gegangen"] },
    { s:2, t:"reihe", f:"Ordne die Zeitformen von der Vergangenheit bis zur Zukunft:", w:["Ich hatte gegessen.","Ich habe gegessen.","Ich esse.","Ich werde essen."] },
    { s:2, f:"Perfekt von „bleiben“: Ich … zu Hause …", o:["bin – geblieben","habe – geblieben","bin – gebleibt","habe – gebleibt"] },
    { s:3, f:"Nachdem ich gegessen …, ging ich spazieren.", o:["hatte","habe","hätte","war"] },
    { s:3, t:"satz", f:"Bilde einen Satz im Perfekt:", w:["ich","habe","den Vertrag","gestern","unterschrieben"], alt:["gestern habe ich den vertrag unterschrieben","ich habe gestern den vertrag unterschrieben"], l:"Ich habe den Vertrag gestern unterschrieben." },
    { s:3, f:"Welches Verb bildet das Perfekt mit „sein“?", o:["passieren","arbeiten","schlafen","lernen"] },
    { s:4, f:"Präteritum von „denken“: Sie … lange nach.", o:["dachte","denkte","dank","gedachte"] },
    { s:4, t:"lesen", txt:"Als Frau Petrović 2015 nach Deutschland kam, sprach sie kein Wort Deutsch. Sie hatte in Serbien als Krankenschwester gearbeitet. Heute arbeitet sie wieder in ihrem Beruf, und nächstes Jahr wird sie eine Weiterbildung beginnen.", f:"Was hat Frau Petrović VOR 2015 gemacht?", o:["Sie hat als Krankenschwester gearbeitet.","Sie hat Deutsch gelernt.","Sie hat eine Weiterbildung gemacht.","Sie hat in Deutschland gearbeitet."] },
    { s:5, f:"Futur II: Bis morgen … ich den Bericht …", o:["werde – geschrieben haben","werde – schreiben haben","habe – geschrieben werden","würde – geschrieben werden"] },
    { s:5, f:"Welcher Satz ist RICHTIG?", o:["Als ich ankam, war der Zug schon abgefahren.","Als ich ankam, hatte der Zug schon abgefahren.","Wenn ich ankam, war der Zug schon abgefahren.","Als ich ankam, ist der Zug schon abgefahren gewesen."] } ] }
]);
