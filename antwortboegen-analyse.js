// antwortboegen-analyse.js – nur für die Konsole: Kompetenzbereiche, Fehlertypen und Erklärungen der Ablenker.
// Für jede Aufgabe: b = Bereich, d = { falsche Option: [Fehlertyp, Erklärung] }.
export const FEHLERTYPEN = {
  L: { t: 'Lockwort', l: 'Gleiches Wort im Text, aber andere Aussage', tipp: 'Nicht nach gleichen Wörtern suchen, sondern prüfen: Sagt der Text genau das? Umschreibungen sind meistens die richtige Lösung.' },
  Z: { t: 'Wer macht was?', l: 'Person, Abteilung oder Zuständigkeit verwechselt', tipp: 'Bei jeder Aussage fragen: Wer handelt? Für wen gilt das? Namen und Abkürzungen im Text markieren.' },
  M: { t: 'Plan oder Tatsache?', l: 'Geplant / möglich / erst teilweise ↔ schon passiert', tipp: 'Auf Signalwörter achten: soll, geplant, voraussichtlich, erst, noch, bereits, falls, sollten …' },
  U: { t: 'Umschreibung', l: 'Gleiche Bedeutung mit anderen Wörtern nicht erkannt', tipp: 'Synonyme üben: insbesondere notwendig = muss; allein lebend = Single; eröffnen = begrüßen …' },
  D: { t: 'Detail überlesen', l: 'Information aus Kopfzeile, Liste oder Nebensatz übersehen', tipp: 'Auch Protokollkopf, Teilnehmerliste und Nebensätze lesen. Jede Option im Text belegen.' },
  X: { t: '„Passt nicht“ / x', l: 'Erkennt nicht, dass kein Text passt – oder wählt x, obwohl einer passt', tipp: 'Für jede Person prüfen: Beantwortet der Text genau ihre Frage? Ähnliches Thema reicht nicht.' },
  G: { t: 'Weltwissen statt Text', l: 'Antwort klingt logisch, steht aber nicht im Text', tipp: 'Nur das zählt, was im Text steht – nicht, was man selbst weiß oder vermutet.' },
  S: { t: 'Sonstiges', l: 'Andere falsche Wahl', tipp: 'Text und Aufgabe noch einmal gemeinsam lesen.' }
};
export const AB_META = {
  'dtb-ut1': { bereiche: { le: { t: 'Lesen (1–18)', tipp: 'Lesestrategien üben.' }, lus: { t: 'Lesen und Schreiben (19–20)', tipp: 'Beschwerde-E-Mails lesen.' }, h: { t: 'Hören (22–41)', tipp: 'Hörverstehen trainieren.' }, sb: { t: 'Sprachbausteine (46–57)', tipp: 'Konnektoren und feste Wendungen wiederholen.' } }, items: { 1: { b: 'le', d: {} }, 2: { b: 'le', d: {} }, 3: { b: 'le', d: {} }, 4: { b: 'le', d: {} }, 5: { b: 'le', d: {} }, 6: { b: 'le', d: {} }, 7: { b: 'le', d: {} }, 8: { b: 'le', d: {} }, 9: { b: 'le', d: {} }, 10: { b: 'le', d: {} }, 11: { b: 'le', d: {} }, 12: { b: 'le', d: {} }, 13: { b: 'le', d: {} }, 14: { b: 'le', d: {} }, 15: { b: 'le', d: {} }, 16: { b: 'le', d: {} }, 17: { b: 'le', d: {} }, 18: { b: 'le', d: {} }, 19: { b: 'lus', d: {} }, 20: { b: 'lus', d: {} }, 22: { b: 'h', d: {} }, 23: { b: 'h', d: {} }, 24: { b: 'h', d: {} }, 25: { b: 'h', d: {} }, 26: { b: 'h', d: {} }, 27: { b: 'h', d: {} }, 28: { b: 'h', d: {} }, 29: { b: 'h', d: {} }, 30: { b: 'h', d: {} }, 31: { b: 'h', d: {} }, 32: { b: 'h', d: {} }, 33: { b: 'h', d: {} }, 34: { b: 'h', d: {} }, 35: { b: 'h', d: {} }, 36: { b: 'h', d: {} }, 37: { b: 'h', d: {} }, 38: { b: 'h', d: {} }, 39: { b: 'h', d: {} }, 40: { b: 'h', d: {} }, 41: { b: 'h', d: {} }, 46: { b: 'sb', d: {} }, 47: { b: 'sb', d: {} }, 48: { b: 'sb', d: {} }, 49: { b: 'sb', d: {} }, 50: { b: 'sb', d: {} }, 51: { b: 'sb', d: {} }, 52: { b: 'sb', d: {} }, 53: { b: 'sb', d: {} }, 54: { b: 'sb', d: {} }, 55: { b: 'sb', d: {} }, 56: { b: 'sb', d: {} }, 57: { b: 'sb', d: {} } } },
  'dtb-ut1-lesen': {
    bereiche: { t1: { t: 'Teil 1 · Artikel zuordnen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, t2: { t: 'Teil 2 · Einweisungen verstehen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, t3: { t: 'Teil 3 · Fragen und Tipps zuordnen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, t4: { t: 'Teil 4 · Protokoll verstehen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' } },
    items: { 1: { b: 't1', d: {} }, 2: { b: 't1', d: {} }, 3: { b: 't1', d: {} }, 4: { b: 't1', d: {} }, 5: { b: 't1', d: {} }, 6: { b: 't2', d: {} }, 7: { b: 't2', d: {} }, 8: { b: 't2', d: {} }, 9: { b: 't2', d: {} }, 10: { b: 't3', d: {} }, 11: { b: 't3', d: {} }, 12: { b: 't3', d: {} }, 13: { b: 't3', d: {} }, 14: { b: 't4', d: {} }, 15: { b: 't4', d: {} }, 16: { b: 't4', d: {} }, 17: { b: 't4', d: {} }, 18: { b: 't4', d: {} } }
  },
  'dtb-ut1-lus': {
    bereiche: { lus: { t: 'Beschwerde verstehen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' } },
    items: { 19: { b: 'lus', d: {} }, 20: { b: 'lus', d: {} } }
  },
  'dtb-ut1-hoeren': {
    bereiche: { h1: { t: 'Hören Teil 1 · Gespräche', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, h2: { t: 'Hören Teil 2 · Argumentationen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, h3: { t: 'Hören Teil 3 · Präsentation/Radio', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, h4: { t: 'Hören Teil 4 · Anliegen und Bitten', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, hs: { t: 'Hören und Schreiben · Grund des Anrufs', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' } },
    items: { 22: { b: 'h1', d: {} }, 23: { b: 'h1', d: {} }, 24: { b: 'h1', d: {} }, 25: { b: 'h1', d: {} }, 26: { b: 'h1', d: {} }, 27: { b: 'h1', d: {} }, 28: { b: 'h2', d: {} }, 29: { b: 'h2', d: {} }, 30: { b: 'h2', d: {} }, 31: { b: 'h2', d: {} }, 32: { b: 'h3', d: {} }, 33: { b: 'h3', d: {} }, 34: { b: 'h3', d: {} }, 35: { b: 'h3', d: {} }, 36: { b: 'h4', d: {} }, 37: { b: 'h4', d: {} }, 38: { b: 'h4', d: {} }, 39: { b: 'h4', d: {} }, 40: { b: 'h4', d: {} }, 41: { b: 'hs', d: {} } }
  },
  'dtb-ut1-sb': {
    bereiche: { sb1: { t: 'Sprachbausteine Teil 1 · Wortschatz/Grammatik', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' }, sb2: { t: 'Sprachbausteine Teil 2 · Wendungen', tipp: 'Aufgaben dieses Teils gemeinsam besprechen.' } },
    items: { 46: { b: 'sb1', d: {} }, 47: { b: 'sb1', d: {} }, 48: { b: 'sb1', d: {} }, 49: { b: 'sb1', d: {} }, 50: { b: 'sb1', d: {} }, 51: { b: 'sb1', d: {} }, 52: { b: 'sb2', d: {} }, 53: { b: 'sb2', d: {} }, 54: { b: 'sb2', d: {} }, 55: { b: 'sb2', d: {} }, 56: { b: 'sb2', d: {} }, 57: { b: 'sb2', d: {} } }
  },
  'ab-l16-lesen': {
    bereiche: {
      zuordnung: { t: 'Teil 1 · Thema erkennen und zuordnen', tipp: 'Schlüsselwörter der Person markieren und mit Überschrift + erstem Satz vergleichen. Drei Artikel passen zu niemandem.' },
      rf: { t: 'Teil 2 · Aussagen richtig/falsch prüfen', tipp: 'Die Aussage Wort für Wort mit der Textstelle vergleichen – wer, was, für wen?' },
      detail: { t: 'Teil 2 · Details verstehen (a/b/c)', tipp: 'Jede Option im Text belegen. Was nicht belegt ist, ist falsch.' },
      forum: { t: 'Teil 3 · Fragen und Tipps zuordnen', tipp: 'Was will die Person genau wissen? Ein Tipp zum gleichen Thema ist noch keine Antwort.' },
      x: { t: 'Teil 3 · Erkennen, dass nichts passt', tipp: 'Eine Frage hat keinen passenden Tipp. Prüfen, ob die Frage wirklich beantwortet wird.' },
      protokoll: { t: 'Teil 4 · Protokoll verstehen', tipp: 'Kopf und TOPs nutzen; Zuständigkeiten und Zeitangaben genau lesen.' }
    },
    items: {
      1: { b: 'zuordnung', d: { g: ['L', 'g: „Gebäudereiniger“ und „mehr Geld“ – aber es geht um Tariflöhne für Beschäftigte, nicht um eigene Verdienstmöglichkeiten.'], a: ['G', 'a: Arbeit und Geld allgemein – keine Gebäudereinigung.'] } },
      2: { b: 'zuordnung', d: { b: ['L', 'b: „Bewerbung“ – aber es geht um das Anschreiben, nicht um das Gespräch.'] } },
      3: { b: 'zuordnung', d: {} },
      4: { b: 'zuordnung', d: {} },
      5: { b: 'zuordnung', d: { a: ['L', 'a: „Frauen und Männer“ – aber Thema ist Arbeitslosigkeit und Psyche, nicht Gleichberechtigung.'] } },
      6: { b: 'rf', d: { richtig: ['Z', '„richtig“: Die Firma hat eine interne Konfliktberatung – sie berät keine anderen Firmen.'] } },
      7: { b: 'detail', d: { b: ['Z', 'b: Der Betriebsrat hat die Einführung unterstützt – er löst die Konflikte nicht.'], c: ['G', 'c: Konflikte sind „völlig normal“ – sie sollen früh erkannt und gelöst, nicht verhindert werden.'] } },
      8: { b: 'rf', d: { falsch: ['U', '„falsch“: „insbesondere dann notwendig, wenn ein Arztbesuch erforderlich ist“ = muss gemeldet werden.'] } },
      9: { b: 'detail', d: { b: ['Z', 'b: Die Personalabteilung meldet der Versicherung – nicht man selbst.'], c: ['L', 'c: „Krankenhaus“ steht da – aber zuständig ist der Durchgangsarzt, nicht der Hausarzt.'] } },
      10: { b: 'forum', d: { d: ['L', 'd: „Brief“ – Sebastian spricht über eine angekündigte Krankheit, nicht über den richtigen Weg der Krankmeldung.'], f: ['G', 'f: Es geht um Krankheiten über drei Tage, nicht darum, wie man sich sofort krankmeldet.'], x: ['X', 'x: Tipp b passt (sofort per Telefon/E-Mail/SMS/Fax melden).'] } },
      11: { b: 'forum', d: { c: ['L', 'c: „Fahrradunfall“ – aber es geht um Kündigung, nicht um das Gehalt.'], f: ['G', 'f: Arztbescheinigung – nicht Gehalt.'], x: ['X', 'x: Tipp e passt (6 Wochen Lohnfortzahlung).'] } },
      12: { b: 'x', d: { f: ['X', 'f: Der Arbeitgeber sieht Daten und Dauer – ob man die Krankheit nennen muss, beantwortet kein Tipp.'], a: ['X', 'Kein Tipp beantwortet Nicos Frage → x.'], b: ['X', 'Kein Tipp beantwortet Nicos Frage → x.'], c: ['X', 'Kein Tipp beantwortet Nicos Frage → x.'], d: ['X', 'Kein Tipp beantwortet Nicos Frage → x.'], e: ['X', 'Kein Tipp beantwortet Nicos Frage → x.'] } },
      13: { b: 'forum', d: { x: ['X', 'x: Tipp a passt (Arbeitgeber darf keine Arbeit verlangen).'], c: ['L', 'c: „krank“ – aber es geht um Kündigung.'] } },
      14: { b: 'protokoll', d: { a: ['D', 'a: Maik Bunach (Betriebsrat) steht in der Anwesenheitsliste.'], b: ['Z', 'b: Protokollant ist Bilal Zengin, Leitung Finanzen – keine Assistentin.'] } },
      15: { b: 'protokoll', d: { a: ['D', 'a: Eine neue Produktionshalle wurde gebaut – nicht die alte.'], c: ['M', 'c: Lieferprobleme ja – aber mit mehr Monteuren wird der Zeitplan eingehalten.'] } },
      16: { b: 'protokoll', d: { b: ['M', 'b: Bisher nur in einer Bäckerei getestet – Tests in 10 Bäckereien sind erst geplant.'], c: ['Z', 'c: Frau Lindner hat sie zusammen mit den Bäckermeistern entwickelt.'] } },
      17: { b: 'protokoll', d: { a: ['M', 'a: Es gibt erst „erste Ideen“ – noch lange nicht fertig.'], c: ['Z', 'c: Eine Marketingagentur wurde beauftragt.'] } },
      18: { b: 'protokoll', d: { a: ['Z', 'a: Zum Empfang werden nur Geschäftskunden eingeladen.'], c: ['M', 'c: Überstunden fallen „sicherlich“ an – verpflichtend nur mit Zustimmung des Betriebsrats.'] } }
    }
  }
};
/** Analyse eines Durchgangs: v = Ergebnis (res), B = Bogen aus antwortboegen.js */
export function abAnalyse(v, B) {
  let x = {}; try { x = JSON.parse(v.x || '{}'); } catch (e) { }
  const M = AB_META[B.exId] || { bereiche: {}, items: {} };
  const ant = x.antworten || {}, wech = x.wechsel || {};
  const items = B.teile.flatMap(T => T.items.map(it => ({ ...it, teil: T.titel })));
  const out = { x, teile: {}, bereiche: {}, fehler: {}, falsch: [], leer: [], geaendert: 0, p: 0, n: items.length };
  for (const it of items) {
    const l = atob(it.l), a = ant[it.nr], ok = a === l, m = M.items[it.nr] || {}, b = m.b || 'sonst';
    const T = out.teile[it.teil] || (out.teile[it.teil] = { r: 0, n: 0 }); T.n++;
    const Bb = out.bereiche[b] || (out.bereiche[b] = { r: 0, n: 0 }); Bb.n++;
    if ((wech[it.nr] || 0) > 1) out.geaendert++;
    if (ok) { out.p++; T.r++; Bb.r++; continue; }
    if (a == null) { out.leer.push(it.nr); continue; }
    const [typ, txt] = (m.d || {})[a] || [l === 'x' ? 'X' : a === 'x' ? 'X' : 'S', ''];
    out.fehler[typ] = (out.fehler[typ] || 0) + 1;
    out.falsch.push({ nr: it.nr, teil: it.teil, a, l, typ, txt, b });
  }
  out.pct = Math.round(100 * out.p / out.n);
  for (const o of [...Object.values(out.teile), ...Object.values(out.bereiche)]) o.pct = Math.round(100 * o.r / o.n);
  return out;
}
