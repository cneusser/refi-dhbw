/* Formelsammlung ReFi I und II. Erzeugt aus formeln_katalog.py. Entwurf, Version v0.14, Stand 30.11.2026. */
window.FORMELN = [
{
"id": "r1k1_kalk",
"kap": "ReFi I, Kapitel 1",
"t": "Kalkulationsschema (Selbstkosten)",
"f": [
"Materialkosten = MEK + MGK",
"Fertigungskosten = FEK + FGK",
"HK = Materialkosten + Fertigungskosten",
"SK = HK + F&E + Vertrieb + Verwaltung"
],
"l": [
[
"MEK",
"Materialeinzelkosten"
],
[
"MGK",
"Materialgemeinkosten"
],
[
"FEK",
"Fertigungseinzelkosten, meist Fertigungslöhne"
],
[
"FGK",
"Fertigungsgemeinkosten"
],
[
"HK",
"Herstellkosten"
],
[
"SK",
"Selbstkosten"
]
],
"h": "Einzelkosten lassen sich dem Produkt direkt zurechnen (Stückliste, Arbeitsplan). Gemeinkosten fallen in Kostenstellen an und werden über Zuschläge verteilt. Zuerst wird gesammelt, was die Herstellung kostet (Material und Fertigung). Danach kommen die Funktionen, die nicht in der Fertigung anfallen: Entwicklung, Vertrieb, Verwaltung. Ihre Summe sind die Selbstkosten, also alles, was ein Stück bis zum Verkauf kostet.",
"b": "Computer: Material 1.200 + 24 = 1.224 €, Fertigung 600 + 376 = 976 €, HK 2.200 €; plus F&E 90, Vertrieb 266, Verwaltung 144 ergibt SK 2.700 € je Stück.",
"x": "Herstellkosten der Kostenrechnung sind nicht dasselbe wie die Herstellungskosten der Bilanz nach § 255 Abs. 2 HGB; dort gelten Wahlrechte und Verbote, etwa für Vertriebskosten.",
"pdf": "261122_REFI_I_Kap1_Begriffe.pdf",
"folie": 24,
"link": true
},
{
"id": "r1k1_lager",
"kap": "ReFi I, Kapitel 1",
"t": "Kosten der Lagerhaltung und Kapitalbindung",
"f": [
"Ø Lagerbestand = (Anfangsbestand + Endbestand) / 2",
"Zinskosten = Ø Lagerbestand × Preis × i × Jahre",
"Kritischer Zins: Einkauf + Lager + i × Ø gebundenes Kapital = Kosten Just in Time"
],
"l": [
[
"Ø",
"Durchschnitt über die Jahre"
],
[
"i",
"Zinssatz für gebundenes Kapital (Opportunitätskosten)"
],
[
"t",
"Tonnen"
],
[
"Jahre",
"Dauer der Bindung"
]
],
"h": "Wer auf Vorrat kauft, bezahlt sofort, verbraucht aber über mehrere Jahre. Das Geld steckt solange im Lager und könnte sonst Zinsen bringen oder Kredit sparen. Bei gleichmäßigem Abbau ist im Mittel die Hälfte des Bestands gebunden. Der Rabatt lohnt nur, wenn er höher ist als Lagerkosten plus Zinsen. Setzt man beide Varianten gleich und löst nach i auf, erhält man den kritischen Zins.",
"b": "Ø 12.500 t × 100 € × 10 % × 5 Jahre = 625.000 €. Gleichsetzen: 3,0 Mio. + i × 6,25 Mio. = 3,5 Mio., also i = 8 %.",
"x": "Die Zahlung fällt beim Kauf an, die Kosten erst beim Verbrauch. Wer nur Kosten vergleicht, übersieht die Kapitalbindung.",
"pdf": "261122_REFI_I_Kap1_Begriffe.pdf",
"folie": 43,
"link": false
},
{
"id": "r1k2_ebenen",
"kap": "ReFi I, Kapitel 2",
"t": "Bestandsebenen und Rechengrößen",
"f": [
"Zahlungsmittelbestand = Kasse + Sichtguthaben",
"Geldvermögen = Zahlungsmittelbestand + Forderungen − Verbindlichkeiten",
"Reinvermögen = Geldvermögen + Sachvermögen"
],
"l": [
[
"Einzahlung, Auszahlung",
"verändern den Zahlungsmittelbestand"
],
[
"Einnahme, Ausgabe",
"verändern das Geldvermögen"
],
[
"Ertrag, Aufwand",
"verändern das Reinvermögen"
]
],
"h": "Jede Ebene nimmt die vorige und ergänzt eine weitere Vermögensart. Zu jeder Ebene gehört ein Paar von Stromgrößen, das genau diesen Bestand verändert. Ein Vorgang kann eine Ebene treffen und die andere nicht: Ein Zielkauf erhöht die Verbindlichkeiten, ist also Ausgabe, aber noch keine Auszahlung.",
"b": "Material auf Ziel: Geldvermögen sinkt (Ausgabe), Zahlungsmittel und Reinvermögen bleiben gleich, weil das Material als Sachvermögen dazukommt.",
"x": "Auszahlung, Ausgabe und Aufwand werden im Alltag synonym verwendet; in der Klausur sind sie es nicht.",
"pdf": "261122_REFI_I_Kap2_Systematik.pdf",
"folie": 23,
"link": true
},
{
"id": "r1k2_abgr",
"kap": "ReFi I, Kapitel 2",
"t": "Abgrenzung Aufwand und Kosten",
"f": [
"Jahresergebnis = Erträge − Aufwand",
"Betriebsergebnis = Leistungen − Kosten",
"Gesamtkosten = Grundkosten + Anderskosten + Zusatzkosten",
"Kalkulatorische Kosten = Anderskosten + Zusatzkosten"
],
"l": [
[
"Grundkosten",
"Zweckaufwand, in gleicher Höhe Kosten"
],
[
"Anderskosten",
"Kosten in anderer Höhe als der Aufwand, etwa kalkulatorische Abschreibung"
],
[
"Zusatzkosten",
"Kosten ohne Aufwand, etwa kalkulatorischer Unternehmerlohn"
],
[
"Neutraler Aufwand",
"betriebsfremd, periodenfremd, außerordentlich oder bewertungsbedingt"
]
],
"h": "Die GuV erfasst den gesamten Aufwand nach handelsrechtlichen Regeln. Die Kostenrechnung will nur den betrieblichen, normalen und periodengerechten Verbrauch. Deshalb fällt der neutrale Aufwand heraus, ein Teil wird anders bewertet (Anderskosten), und manche Kosten kommen hinzu, die gar keinen Aufwand haben (Zusatzkosten).",
"b": "Bilanzielle Abschreibung 33.333 € ist Aufwand; kalkulatorisch 60.000 € sind Kosten. Die Differenz von 26.667 € ist Anderskosten.",
"x": "Zusatzkosten haben keinen Aufwand, deshalb tauchen sie in der GuV nie auf; das Betriebsergebnis fällt dadurch niedriger aus als das Jahresergebnis.",
"pdf": "261122_REFI_I_Kap2_Systematik.pdf",
"folie": 25,
"link": true
},
{
"id": "r1k3_gkv",
"kap": "ReFi I, Kapitel 3",
"t": "Gesamtkostenverfahren und Umsatzkostenverfahren",
"f": [
"GKV: Ergebnis = Umsatzerlöse ± Bestandsveränderung − Material − Personal − Abschreibungen − Sonstiges",
"UKV: Ergebnis = Umsatzerlöse − HK des Umsatzes − Vertrieb − F&E − Verwaltung − Sonstiges"
],
"l": [
[
"GKV",
"Gesamtkostenverfahren, § 275 Abs. 2 HGB, nach Kostenarten"
],
[
"UKV",
"Umsatzkostenverfahren, § 275 Abs. 3 HGB, nach Funktionen"
],
[
"Bestandsveränderung",
"Zu- oder Abnahme fertiger und unfertiger Erzeugnisse zu Herstellungskosten"
],
[
"HK des Umsatzes",
"Herstellungskosten der verkauften Menge"
]
],
"h": "Das GKV stellt alle Kosten der Periode den Umsätzen gegenüber, auch für Stücke, die noch auf Lager liegen. Damit das Ergebnis stimmt, kommt ein Bestandsaufbau als Ertrag hinzu, ein Abbau als Aufwand. Das UKV zieht von vornherein nur die Herstellungskosten der verkauften Stücke ab. Beide Wege führen zum selben Ergebnis, solange die Bestände gleich bewertet werden.",
"b": "Jahr 1: Bestandserhöhung +5,18 Mio. € im GKV; im UKV stecken diese Kosten nicht in den 89,73 Mio. € HK des Umsatzes. Beide zeigen 6,66 Mio. €.",
"x": "Ein Bestandsaufbau erhöht im GKV das Ergebnis, ohne dass Geld fließt. Im UKV sind die Funktionsbereiche nicht mit den Kostenarten des GKV vergleichbar.",
"pdf": "261122_REFI_I_Kap3_Extern.pdf",
"folie": 41,
"link": true
},
{
"id": "r1k3_kz",
"kap": "ReFi I, Kapitel 3",
"t": "Bilanzkennzahlen: Kapitalstruktur, Liquidität, Laufzeiten",
"f": [
"Eigenkapitalquote = Eigenkapital / Gesamtkapital",
"Liquidität 1. Grades = Zahlungsmittel / kurzfristige Verbindlichkeiten",
"Forderungslaufzeit in Tagen = Forderungen / Umsatz × 360",
"Lieferantenlaufzeit in Tagen = Verbindlichkeiten LuL / Materialaufwand × 360",
"Lagerreichweite in Tagen = Vorräte / Materialaufwand × 360"
],
"l": [
[
"Gesamtkapital",
"Bilanzsumme"
],
[
"LuL",
"aus Lieferungen und Leistungen"
],
[
"360",
"Zinstage eines kaufmännischen Jahres"
]
],
"h": "Eine Laufzeit teilt einen Bestand durch den Tagesstrom, der ihn auffüllt oder abbaut. Umsatz / 360 ist der Umsatz je Tag; Forderungen geteilt durch diesen Wert sagen, wie viele Tagesumsätze offen sind. Für Lieferanten und Lager nimmt man den Materialaufwand, weil diese Bestände zu Einkaufspreisen bewertet sind.",
"b": "Forderungen 500 / Umsatz 2.400 × 360 = rund 75 Tage; Vorräte 600 / Material 1.000 × 360 = rund 216 Tage.",
"x": "Zähler und Nenner müssen zusammenpassen: Forderungen sind mit Umsatzpreisen bewertet, Vorräte und Lieferantenverbindlichkeiten mit Einkaufspreisen.",
"pdf": "261122_REFI_I_Kap3_Extern.pdf",
"folie": 67,
"link": false
},
{
"id": "r1k4_kf",
"kap": "ReFi I, Kapitel 4",
"t": "Lineare Kostenfunktion, Stückkosten, Grenzkosten",
"f": [
"K(x) = Kf + kv × x",
"k(x) = K(x) / x = Kf / x + kv",
"K'(x) = kv"
],
"l": [
[
"K(x)",
"Gesamtkosten bei Menge x"
],
[
"Kf",
"Fixkosten je Periode"
],
[
"kv",
"variable Kosten je Stück"
],
[
"k(x)",
"Stückkosten"
],
[
"K'(x)",
"Grenzkosten, Kosten eines zusätzlichen Stücks"
]
],
"h": "Fixkosten fallen unabhängig von der Menge an, variable Kosten wachsen mit jedem Stück. Teilt man die Gesamtkosten durch die Menge, verteilt sich der Fixkostenblock auf immer mehr Stück: Kf / x sinkt, kv bleibt. Die Ableitung nach x ergibt die Grenzkosten, bei linearem Verlauf gleich kv.",
"b": "Folienbeispiel K(x) = 40.000 + 12x: bei 1.000 Stück k = 40 + 12 = 52 €, bei 10.000 Stück k = 4 + 12 = 16 €; Grenzkosten immer 12 €.",
"x": "Stückkosten sind keine Grenzkosten. Wer mit Vollkosten je Stück über Zusatzaufträge entscheidet, rechnet die Fixkosten doppelt.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 8,
"link": true
},
{
"id": "r1k4_afa",
"kap": "ReFi I, Kapitel 4",
"t": "Kalkulatorische und bilanzielle Abschreibung",
"f": [
"Bilanzielle AfA (linear) = Anschaffungs- oder Herstellungskosten / Nutzungsdauer laut AfA-Tabelle",
"Kalkulatorische AfA = Wiederbeschaffungswert / erwartete Nutzungsdauer"
],
"l": [
[
"AfA",
"Absetzung für Abnutzung, Abschreibung"
],
[
"Wiederbeschaffungswert",
"geschätzter Preis einer gleichwertigen neuen Anlage"
]
],
"h": "Die Bilanz verteilt den historischen Kaufpreis nach festen Regeln. Die Kostenrechnung will, dass der Preis des Produkts die Ersatzanlage finanziert (Substanzerhaltung). Deshalb nimmt sie den Wiederbeschaffungswert und die realistische Nutzungsdauer.",
"b": "Bilanziell 500.000 / 15 = 33.333 € p. a.; kalkulatorisch 600.000 / 10 = 60.000 € p. a.",
"x": "Die kalkulatorische AfA ist Anderskosten und steht nicht in der GuV.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 16,
"link": true
},
{
"id": "r1k4_bab",
"kap": "ReFi I, Kapitel 4",
"t": "Zuschlagssatz aus dem BAB",
"f": [
"Zuschlagssatz = Gemeinkosten der Hauptkostenstelle / Zuschlagsbasis × 100 %",
"Material: MGK / MEK; Fertigung: FGK / Fertigungslöhne; Verwaltung und Vertrieb: VwGK bzw. VtGK / Herstellkosten"
],
"l": [
[
"BAB",
"Betriebsabrechnungsbogen"
],
[
"MGK, FGK",
"Material- und Fertigungsgemeinkosten"
],
[
"VwGK, VtGK",
"Verwaltungs- und Vertriebsgemeinkosten"
],
[
"Zuschlagsbasis",
"Einzelkosten oder Herstellkosten, auf die sich der Satz bezieht"
]
],
"h": "Erst werden alle Gemeinkosten auf Kostenstellen verteilt, dann die Vorkostenstellen auf die Hauptkostenstellen umgelegt. Jede Hauptstelle teilt ihre Gemeinkosten durch eine Größe, die mit der Leistung der Stelle wächst. Der Prozentsatz sagt, wie viel Gemeinkosten je Euro Basis auf ein Produkt kommen.",
"b": "Fertigung: 1.621.487 € / 600.000 € Löhne = 270,2 %; Material: 618.234 / 2.800.000 = 22,1 %.",
"x": "Ein hoher Satz heißt nicht, dass die Fertigung teuer ist, sondern dass die Basis klein ist (wenig Lohn, viel Maschine).",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 17,
"link": true
},
{
"id": "r1k4_div",
"kap": "ReFi I, Kapitel 4",
"t": "Divisions- und Äquivalenzziffernkalkulation",
"f": [
"Einstufige Division: k = K / x",
"Mehrstufig: k = HK / x(produziert) + VwVtK / x(abgesetzt)",
"Äquivalenzziffern: RE = x × ÄZ; Kosten je RE = K / Σ RE; k(Sorte) = Kosten je RE × ÄZ"
],
"l": [
[
"K",
"Gesamtkosten der Periode"
],
[
"x",
"Menge"
],
[
"HK",
"Herstellkosten"
],
[
"VwVtK",
"Verwaltungs- und Vertriebskosten"
],
[
"ÄZ",
"Äquivalenzziffer, Kostenverhältnis einer Sorte zur Einheitssorte"
],
[
"RE",
"Recheneinheiten"
]
],
"h": "Bei einem einzigen Produkt verursacht jedes Stück dieselben Kosten, also teilt man durch die Menge. Ändert sich der Lagerbestand, teilt man Herstellkosten durch die produzierte und Verwaltung und Vertrieb durch die verkaufte Menge. Bei ähnlichen Sorten rechnet man alle Mengen in eine Einheitssorte um, teilt dann und rechnet zurück.",
"b": "Brauerei: 5.200.000 € / 93.320 RE = 55,72 € je RE; Sorte a 55,72 × 1,24 = 69,10 € je hl.",
"x": "Die Äquivalenzziffer ist eine Annahme. Wer sie verändert, verschiebt Kosten zwischen Sorten, ohne dass sich Gesamtkosten ändern.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 19,
"link": true
},
{
"id": "r1k4_zus",
"kap": "ReFi I, Kapitel 4",
"t": "Zuschlagskalkulation",
"f": [
"HK = MEK × (1 + MGK-Satz) + FEK × (1 + FGK-Satz)",
"SK = HK × (1 + VwGK-Satz + VtGK-Satz) + SEKV",
"Angebotspreis netto = SK × (1 + Gewinnzuschlag)"
],
"l": [
[
"MEK, FEK",
"Material- und Fertigungseinzelkosten"
],
[
"MGK, FGK, VwGK, VtGK",
"Gemeinkostenzuschläge aus dem BAB"
],
[
"SEKV",
"Sondereinzelkosten des Vertriebs, etwa Fracht oder Provision"
],
[
"HK, SK",
"Herstell- und Selbstkosten"
]
],
"h": "Jeder Gemeinkostenblock wird auf die Basis gerechnet, mit der er im BAB gebildet wurde. Material- und Fertigungsgemeinkosten hängen an den jeweiligen Einzelkosten, Verwaltung und Vertrieb an den Herstellkosten. Sondereinzelkosten gehören direkt zum Auftrag und bekommen keinen Zuschlag.",
"b": "100 + 20 + 60 + 72 = 252 € HK; 252 × 1,35 + 5 = 345,20 € SK; × 1,2 = 414,24 €.",
"x": "Der Gewinnzuschlag bezieht sich auf die Selbstkosten, nicht auf den Preis; 20 % auf SK sind 16,7 % vom Preis.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 21,
"link": true
},
{
"id": "r1k4_msr",
"kap": "ReFi I, Kapitel 4",
"t": "Maschinenstundensatz",
"f": [
"Maschinenstundensatz = maschinenabhängige Kosten p. a. / Laufstunden p. a.",
"Kalkulatorische Zinsen = Anschaffungswert / 2 × i",
"Kalkulatorische AfA = Wiederbeschaffungswert / Nutzungsdauer"
],
"l": [
[
"i",
"kalkulatorischer Zinssatz"
],
[
"Laufstunden",
"geplante oder praktische Maschinenlaufzeit je Jahr"
]
],
"h": "In automatisierter Fertigung treiben die Maschinen die Kosten, nicht die Löhne. Man sammelt alles, was die Maschine kostet (Abschreibung, Zinsen, Instandhaltung, Raum, Energie), und teilt durch die Stunden. Bei linearer Abschreibung ist im Mittel die Hälfte des Kaufpreises gebunden, daher Anschaffungswert / 2.",
"b": "119.800 € fix + 3.200 € Energie = 123.000 €; / 1.600 h = 76,88 €/h. Bei 1.200 h: 101,83 €/h.",
"x": "Weniger Stunden erhöhen den Satz. Wer Leerkosten in den Preis rechnet, kalkuliert sich aus dem Markt.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 22,
"link": true
},
{
"id": "r1k4_db",
"kap": "ReFi I, Kapitel 4",
"t": "Mehrstufige Deckungsbeitragsrechnung",
"f": [
"DB I = Umsatz − variable Kosten",
"DB II = DB I − Erzeugnisfixkosten",
"DB III = Σ DB II der Gruppe − Gruppenfixkosten",
"Betriebsergebnis = Σ DB III − Unternehmensfixkosten"
],
"l": [
[
"DB",
"Deckungsbeitrag"
],
[
"Erzeugnisfixkosten",
"fixe Kosten, die nur für ein Produkt anfallen, etwa Werkzeuge"
],
[
"Gruppenfixkosten",
"fixe Kosten einer Produktgruppe"
]
],
"h": "Fixkosten werden nicht geschlüsselt, sondern dort abgezogen, wo sie entstehen und abbaubar wären. So sieht man auf jeder Stufe, ob ein Produkt oder eine Gruppe die Kosten deckt, die mit ihm wegfallen würden.",
"b": "A2: 300 − 210 = 90 DB I; − 60 = 30 DB II. Unternehmen: 130 − 100 = 30 Betriebsergebnis.",
"x": "Ein positiver DB I reicht nicht; erst ein positiver DB II zeigt, dass das Produkt seine eigenen Fixkosten trägt.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 30,
"link": true
},
{
"id": "r1k4_be",
"kap": "ReFi I, Kapitel 4",
"t": "Break-even-Menge",
"f": [
"G = (p − kv) × x − Kf",
"Break-even: x* = Kf / (p − kv) = Kf / db"
],
"l": [
[
"G",
"Gewinn"
],
[
"p",
"Preis je Stück"
],
[
"kv",
"variable Kosten je Stück"
],
[
"db",
"Stückdeckungsbeitrag p − kv"
],
[
"Kf",
"Fixkosten"
],
[
"x*",
"Break-even-Menge"
]
],
"h": "Jedes verkaufte Stück bringt seinen Deckungsbeitrag. Der Gewinn ist null, wenn die Summe der Deckungsbeiträge genau die Fixkosten deckt: (p − kv) × x = Kf. Nach x aufgelöst ergibt sich die Break-even-Menge.",
"b": "Kf 7.000 €, db 0,40 €: 7.000 / 0,40 = 17.500 Tuben. Bei db 0,30 €: 23.333 Tuben.",
"x": "Fixkosten müssen dieselbe Periode haben wie die Menge (pro Jahr). Kalkulatorische Zinsen auf das halbe Kapital nicht vergessen.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 31,
"link": true
},
{
"id": "r1k4_krit",
"kap": "ReFi I, Kapitel 4",
"t": "Kritische Menge im Kostenvergleich",
"f": [
"Kf1 + kv1 × x = Kf2 + kv2 × x",
"x(krit) = (Kf1 − Kf2) / (kv2 − kv1)"
],
"l": [
[
"Kf1, Kf2",
"Fixkosten der Alternativen"
],
[
"kv1, kv2",
"variable Kosten je Einheit"
],
[
"x(krit)",
"Menge, bei der beide gleich viel kosten"
]
],
"h": "Die Alternative mit den höheren Fixkosten hat die niedrigeren variablen Kosten. Ab einer bestimmten Menge holt sie den Fixkostennachteil auf. Gleichsetzen der beiden Kostenfunktionen und Auflösen nach x ergibt diese Menge.",
"b": "(21.250 − 19.000) / (0,70 − 0,50) = 11.250 km.",
"x": "Kostenvergleich und Gewinnschwelle beantworten verschiedene Fragen: Die kritische Menge sagt, welche Alternative billiger ist, nicht ob sich eine überhaupt lohnt.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 32,
"link": true
},
{
"id": "r1k4_rdb",
"kap": "ReFi I, Kapitel 4",
"t": "Relativer Deckungsbeitrag im Engpass",
"f": [
"Relativer DB = db / Kapazitätsbedarf je Stück"
],
"l": [
[
"db",
"Stückdeckungsbeitrag"
],
[
"Kapazitätsbedarf",
"Engpasseinheiten, die ein Stück verbraucht"
]
],
"h": "Ist eine Ressource knapp, zählt nicht, was ein Stück bringt, sondern was eine Einheit des Engpasses bringt. Man sortiert die Produkte nach DB je Engpasseinheit und füllt den Engpass in dieser Reihenfolge.",
"b": "S Al 20: 300 € / 1,2 = 250 € je Einheit; S Ho 20: 180 / 2,1 = 86 €.",
"x": "Ohne Engpass entscheidet der absolute Stückdeckungsbeitrag; der relative gilt nur, wenn die Kapazität wirklich bindet.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 33,
"link": true
},
{
"id": "r1k4_plk",
"kap": "ReFi I, Kapitel 4",
"t": "Flexible Plankostenrechnung und Abweichungen",
"f": [
"Plankostenverrechnungssatz = Plankosten / Planbeschäftigung",
"Sollkosten = Kf + kv(plan) × Istbeschäftigung",
"Verrechnete Plankosten = Plankostenverrechnungssatz × Istbeschäftigung",
"Verbrauchsabweichung = Istkosten zu Planpreisen − Sollkosten",
"Beschäftigungsabweichung = Sollkosten − verrechnete Plankosten"
],
"l": [
[
"Kf",
"geplante Fixkosten"
],
[
"kv(plan)",
"geplante variable Kosten je Einheit"
],
[
"Beschäftigung",
"Bezugsgröße, etwa Maschinenstunden"
]
],
"h": "Die Sollkosten sagen, was die Ist-Beschäftigung hätte kosten dürfen: Fixkosten voll, variable Kosten nur für die tatsächliche Menge. Verrechnet wird dagegen mit einem Vollkostensatz, der auch Fixkosten anteilig enthält. Liegt die Beschäftigung unter Plan, werden zu wenig Fixkosten verrechnet; das ist die Beschäftigungsabweichung (Leerkosten).",
"b": "Sollkosten 40 + 0,06 × 800 = 88; verrechnet 0,10 × 800 = 80; Verbrauch 92 − 88 = 4; Beschäftigung 88 − 80 = 8 TEUR.",
"x": "Die Verbrauchsabweichung verantwortet die Kostenstelle, die Beschäftigungsabweichung meist Absatz oder Planung.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 44,
"link": true
},
{
"id": "r1k4_zk",
"kap": "ReFi I, Kapitel 4",
"t": "Target Costing: Zielkostenindex",
"f": [
"Erlaubte Kosten = Zielpreis − Zielgewinn",
"Nutzenanteil der Komponente = Σ Funktionsgewicht × Beitrag der Komponente zur Funktion",
"Zielkostenindex = Nutzenanteil / Kostenanteil"
],
"l": [
[
"Zielpreis",
"Preis, den der Markt zahlt"
],
[
"Kostenanteil",
"Anteil der Komponente an den Standardkosten"
],
[
"Index",
"über 1: billig für den Nutzen, unter 1: zu teuer"
]
],
"h": "Target Costing dreht die Kalkulation um: Der Markt gibt den Preis vor, davon geht der gewünschte Gewinn ab. Die erlaubten Kosten werden nach dem Nutzen auf die Komponenten verteilt. Eine Komponente, die mehr kostet als sie nutzt, ist Kandidat für Kostensenkung.",
"b": "1.200 − 200 = 1.000 € erlaubt; Rahmen: Nutzen 24 % / Kosten 35 % = 0,69.",
"x": "Der Index ist nur so gut wie die Funktionsgewichte aus der Kundenbefragung.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 46,
"link": true
},
{
"id": "r1k4_pk",
"kap": "ReFi I, Kapitel 4",
"t": "Prozesskostenrechnung",
"f": [
"Prozesskostensatz = Prozesskosten / Prozessmenge (Cost Driver)",
"Prozesskosten je Stück = Σ Prozesskostensatz × Prozessmenge des Produkts / Stückzahl"
],
"l": [
[
"Cost Driver",
"Bezugsgröße des Prozesses, etwa Anzahl Bestellungen oder Rüstvorgänge"
],
[
"mengenabhängig",
"wächst mit der Stückzahl"
],
[
"variantenabhängig",
"fällt je Variante oder Auftrag an"
]
],
"h": "Gemeinkosten entstehen durch Tätigkeiten, nicht durch Einzelkostenwerte. Jede Tätigkeit bekommt einen Satz je Durchführung. Ein Produkt trägt so viel, wie es Tätigkeiten auslöst. Fixe Prozesse je Variante verteilen sich auf die Stückzahl der Variante, deshalb wird die kleine Variante teurer.",
"b": "Variante B: 17,00 € variantenabhängig wegen nur 1.500 Stück, gesamt 29 € statt 21 € Zuschlag.",
"x": "Prozesskostensätze für leistungsmengenneutrale Kosten (Leitung) sind wieder Schlüsselungen.",
"pdf": "261130_REFI_I_Kap4_KLR.pdf",
"folie": 48,
"link": true
},
{
"id": "r2k1_wc",
"kap": "ReFi II, Kapitel 1",
"t": "Working-Capital-Bindung durch Wachstum",
"f": [
"ΔWC = ΔUmsatz × (DSO + DIO − DPO) / 360"
],
"l": [
[
"ΔWC",
"Aufbau des Working Capital"
],
[
"DSO",
"Forderungslaufzeit in Tagen"
],
[
"DIO",
"Lagerdauer in Tagen"
],
[
"DPO",
"Lieferantenziel in Tagen"
],
[
"360",
"Tage, alle Größen auf den Umsatz bezogen"
]
],
"h": "Forderungen, Vorräte und Lieferantenverbindlichkeiten wachsen proportional zum Umsatz, wenn die Tage gleich bleiben. Jeder zusätzliche Euro Umsatz bindet also so viele Tagesanteile, wie Geld im Kreislauf steckt: Forderungen und Vorräte binden, Lieferanten finanzieren.",
"b": "(90 + 60 − 30) / 360 = ein Drittel; 12 Mio. € Mehrumsatz binden 4 Mio. € Working Capital.",
"x": "Gewinn und Cashflow wachsen nicht gemeinsam; schnelles Wachstum kann den operativen Cashflow fast auf null drücken.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 7,
"link": true
},
{
"id": "r2k1_ccc",
"kap": "ReFi II, Kapitel 1",
"t": "Cash Conversion Cycle",
"f": [
"CCC = DIO + DSO − DPO"
],
"l": [
[
"CCC",
"Cash Conversion Cycle, Finanzierungslücke in Tagen"
],
[
"DIO",
"Days Inventory Outstanding, Lagerdauer"
],
[
"DSO",
"Days Sales Outstanding, Forderungslaufzeit"
],
[
"DPO",
"Days Payables Outstanding, Lieferantenziel"
]
],
"h": "Das Geld verlässt das Unternehmen, wenn die Lieferanten bezahlt werden, und kommt zurück, wenn die Kunden zahlen. Dazwischen liegen Lagerdauer und Forderungslaufzeit; die Lieferanten verkürzen die Lücke um ihr Zahlungsziel.",
"b": "60 + 90 − 30 = 120 Tage.",
"x": "Ein negativer CCC (Handel, Plattformen) heißt, die Lieferanten finanzieren das Geschäft.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 8,
"link": true
},
{
"id": "r2k1_ind",
"kap": "ReFi II, Kapitel 1",
"t": "Operativer Cashflow, indirekte Methode",
"f": [
"Operativer Cashflow = Jahresüberschuss + Abschreibungen + Zuführung zu Rückstellungen − zahlungsunwirksame Erträge − Zunahme Vorräte und Forderungen + Zunahme Verbindlichkeiten LuL und erhaltene Anzahlungen"
],
"l": [
[
"Korrektur 1",
"Posten, die den Gewinn verändern, aber kein Geld bewegen"
],
[
"Korrektur 2",
"Veränderung des Working Capital"
],
[
"LuL",
"aus Lieferungen und Leistungen"
]
],
"h": "Der Jahresüberschuss enthält Aufwand ohne Auszahlung (Abschreibung, Zuführung zu Rückstellungen); den rechnet man zurück. Umgekehrt binden mehr Vorräte und Forderungen Geld, das im Gewinn nicht sichtbar ist; mehr Verbindlichkeiten setzen Geld frei. Faustregel: mehr Aktiva kosten Cash, mehr Passiva bringen Cash.",
"b": "Kapitel-1-Beispiel: 2,6 + 1,5 − 4,0 = 0,1 Mio. € operativer Cashflow im Wachstumsjahr.",
"x": "Rückstellungen: Zuführung addieren, Verbrauch fließt als Zahlung ab. Abschreibungen sind kein Zufluss, sie wurden nur nicht ausgezahlt.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 9,
"link": true
},
{
"id": "r2k1_kfr",
"kap": "ReFi II, Kapitel 1",
"t": "Kapitalflussrechnung und Free Cashflow",
"f": [
"Free Cashflow = Cashflow aus laufender Geschäftstätigkeit (A) + Cashflow aus Investitionstätigkeit (B)",
"Veränderung Finanzmittelbestand = A + B + C"
],
"l": [
[
"A",
"laufende Geschäftstätigkeit"
],
[
"B",
"Investitionstätigkeit, meist negativ"
],
[
"C",
"Finanzierungstätigkeit"
]
],
"h": "Was das Geschäft erwirtschaftet und nach den Investitionen übrig bleibt, steht den Kapitalgebern zur Verfügung. Erst dann kommen Tilgung, Zinsen (je nach Ausweis) und Dividende. Die Summe aller drei Bereiche muss die Veränderung der Kasse in der Bilanz erklären.",
"b": "Fallaufgabe: Mit Investition und Dividende fehlen 1,0 Mio. €; ein Kredit über 6,0 Mio. € in C schließt die Lücke.",
"x": "Free Cashflow ist keine IFRS-Kennzahl; jedes Unternehmen definiert ihn etwas anders, etwa vor oder nach Zinsen und Leasingtilgung.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 10,
"link": true
},
{
"id": "r2k1_ifrs16",
"kap": "ReFi II, Kapitel 1",
"t": "Leasing nach IFRS 16",
"f": [
"Leasingverbindlichkeit = Rate × RBF(i; n)",
"Abschreibung Nutzungsrecht = Barwert / Laufzeit",
"Zinsaufwand = i × Leasingverbindlichkeit am Jahresanfang"
],
"l": [
[
"RBF",
"Rentenbarwertfaktor, Kehrwert des Wiedergewinnungsfaktors"
],
[
"i",
"Grenzfremdkapitalzins des Leasingnehmers"
],
[
"n",
"Laufzeit in Jahren"
]
],
"h": "IFRS 16 behandelt den Mietvertrag wie einen Kauf auf Kredit. Der Barwert der künftigen Raten wird als Schuld und als Nutzungsrecht bilanziert. Statt Mietaufwand entstehen Abschreibung und Zins; die Zahlung bleibt gleich, nur ihr Ausweis wandert teilweise in den Finanzierungs-Cashflow.",
"b": "10,0 × 4,452 = 44,5 Mio. €; Abschreibung 44,5 / 5 = 8,9; Zins 4 % × 44,5 = 1,8 Mio. €.",
"x": "EBITDA steigt um die volle Miete, obwohl kein Euro mehr fließt.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 20,
"link": true
},
{
"id": "r2k1_kz",
"kap": "ReFi II, Kapitel 1",
"t": "Liquiditäts- und Verschuldungskennzahlen",
"f": [
"Liquidität 1. Grades = Zahlungsmittel / kurzfristige Verbindlichkeiten",
"Liquidität 2. Grades = (Umlaufvermögen − Vorräte) / kurzfristige Verbindlichkeiten",
"Liquidität 3. Grades = Umlaufvermögen / kurzfristige Verbindlichkeiten",
"DSO = Forderungen × 360 / Umsatz; DIO = Vorräte × 360 / Umsatz; DPO = Verbindlichkeiten LuL × 360 / Umsatz (oder Materialaufwand)",
"Dynamischer Verschuldungsgrad = Netto-Finanzschulden / Free Cashflow",
"Zinsdeckungsgrad = EBIT / Zinsaufwand"
],
"l": [
[
"UV",
"Umlaufvermögen"
],
[
"kurzfristig",
"Restlaufzeit bis ein Jahr"
],
[
"Netto-Finanzschulden",
"Finanzschulden minus Zahlungsmittel"
],
[
"EBIT",
"Ergebnis vor Zinsen und Steuern"
]
],
"h": "Die Liquiditätsgrade fragen, wie gut die kurzfristigen Schulden durch immer weniger liquide Vermögensteile gedeckt sind. Die Tage-Kennzahlen teilen Bestände durch den Tagesumsatz. Der dynamische Verschuldungsgrad sagt, wie viele Jahre der Free Cashflow bräuchte, um die Schulden zu tilgen.",
"b": "Siemens-Gruppenarbeit: Liquidität 1. Grades = 14.495 / 47.261 = 0,31.",
"x": "Normen wie 2:1 sind Konvention. Liquiditätsgrade sind Stichtagswerte und lassen sich zum Bilanzstichtag gestalten.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 21,
"link": true
},
{
"id": "r2k1_siem",
"kap": "ReFi II, Kapitel 1",
"t": "Cash Conversion",
"f": [
"Cash Conversion = Free Cashflow / Gewinn nach Steuern"
],
"l": [
[
"Cash Conversion",
"Anteil des Gewinns, der als freier Cashflow ankommt"
],
[
"FCF",
"Free Cashflow"
]
],
"h": "Der Gewinn enthält Bewertungen, der Free Cashflow nur Zahlungen. Liegt das Verhältnis dauerhaft unter 1, bindet das Geschäft Geld in Working Capital oder Investitionen.",
"b": "Siemens 2025: 11.004 / 10.387 = 1,06.",
"x": "Einmaleffekte (Verkaufserlöse, Steuerzahlungen) verzerren einzelne Jahre.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 25,
"link": true
},
{
"id": "r2k1_rating",
"kap": "ReFi II, Kapitel 1",
"t": "Kennzahlen der Ratingagenturen",
"f": [
"Verschuldungsgrad = Netto-Finanzschulden / EBITDA",
"Cashflow-Deckung = Retained Cash Flow / Netto-Finanzschulden",
"Zinsdeckung = EBITA / Zinsaufwand"
],
"l": [
[
"EBITDA",
"Ergebnis vor Zinsen, Steuern und Abschreibungen"
],
[
"EBITA",
"Ergebnis vor Zinsen, Steuern und Abschreibungen auf Firmenwerte"
],
[
"Retained Cash Flow",
"operativer Mittelzufluss nach Dividenden"
]
],
"h": "Agenturen fragen, wie schnell ein Unternehmen seine Schulden aus eigener Kraft zurückzahlen und die Zinsen bedienen kann. Deshalb stehen Cashflow-nahe Größen im Nenner oder Zähler.",
"b": "Telekom 2025: 132,5 / 44,2 = 3,0 Jahre EBITDA AL.",
"x": "Zähler und Nenner müssen zusammenpassen: Wer Leasing in den Schulden zählt, muss das EBITDA vor Leasingaufwand nehmen, sonst EBITDA AL.",
"pdf": "261123_REFI_II_Einstieg_Kap1.pdf",
"folie": 27,
"link": true
},
{
"id": "r2k2_kv",
"kap": "ReFi II, Kapitel 2",
"t": "Kostenvergleich: kalkulatorische Zinsen und kritische Menge",
"f": [
"Kalkulatorische Zinsen = (A0 + R) / 2 × i",
"x(krit) = (Kf1 − Kf2) / (kv2 − kv1)"
],
"l": [
[
"A0",
"Anschaffungsauszahlung"
],
[
"R",
"Restwert am Ende der Nutzung, ohne Restwert 0"
],
[
"i",
"Kalkulationszins"
],
[
"Kf, kv",
"Fixkosten p. a. und variable Kosten je Einheit"
]
],
"h": "Bei linearer Abschreibung sinkt das gebundene Kapital gleichmäßig von A0 auf R; im Durchschnitt ist (A0 + R) / 2 gebunden. Darauf fallen kalkulatorische Zinsen an. Die kritische Menge entsteht durch Gleichsetzen der Kostenfunktionen.",
"b": "75.000 / 2 × 10 % = 3.750 €; (21.250 − 19.000) / (0,70 − 0,50) = 11.250 km.",
"x": "Statisch, ohne Zeitwert: 100 € heute zählen wie 100 € in fünf Jahren.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 10,
"link": true
},
{
"id": "r2k2_roi",
"kap": "ReFi II, Kapitel 2",
"t": "ROI (DuPont)",
"f": [
"ROI = Gewinn / investiertes Kapital = Umsatzrendite × Kapitalumschlag",
"Umsatzrendite = Gewinn / Umsatz; Kapitalumschlag = Umsatz / investiertes Kapital"
],
"l": [
[
"ROI",
"Return on Investment"
],
[
"Gewinn",
"je nach Definition EBIT oder Jahresüberschuss"
],
[
"investiertes Kapital",
"hier vereinfacht die Bilanzsumme"
]
],
"h": "Erweitert man Gewinn / Kapital mit dem Umsatz, zerfällt die Rendite in zwei Hebel: wie viel von jedem Euro Umsatz hängen bleibt, und wie oft das Kapital im Jahr umgeschlagen wird.",
"b": "Nestlé 2018: 15,1 % × 0,67 = 10,1 %.",
"x": "Buchwerte, eine Periode, kein Zeitwert; Sondergewinne verzerren (Nestlé 2010).",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 11,
"link": true
},
{
"id": "r2k2_kw",
"kap": "ReFi II, Kapitel 2",
"t": "Kapitalwert",
"f": [
"KW = −A0 + Σ Ct × (1 + i)^−t  (t = 1 bis n)",
"mit Restwert: + R × (1 + i)^−n"
],
"l": [
[
"KW",
"Kapitalwert"
],
[
"A0",
"Anschaffungsauszahlung in t = 0"
],
[
"Ct",
"Rückfluss (Einzahlung − Auszahlung) am Ende von Jahr t"
],
[
"i",
"Kalkulationszins"
],
[
"n",
"Nutzungsdauer"
],
[
"(1 + i)^−t",
"Abzinsungsfaktor"
]
],
"h": "Ein Euro heute wächst bei i auf (1 + i)^t Euro nach t Jahren. Umgekehrt ist eine Zahlung Ct in t heute Ct / (1 + i)^t wert. Addiert man alle Barwerte und zieht die Anfangsauszahlung ab, erhält man den Vermögenszuwachs gegenüber einer Anlage zum Kalkulationszins. KW > 0 heißt: Das Projekt verdient mehr als i.",
"b": "−100 + 30 × 3,7908 = 13,7 Mio. € bei 10 %.",
"x": "Excel NBW zinst schon die erste Zahlung ab: richtig NBW(i; C1:Cn) + C0.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 16,
"link": true
},
{
"id": "r2k2_ann",
"kap": "ReFi II, Kapitel 2",
"t": "Annuität, Wiedergewinnungsfaktor, ewige Rente",
"f": [
"Annuität = KW × WGF",
"WGF = i × (1 + i)^n / ((1 + i)^n − 1)",
"RBF = 1 / WGF = ((1 + i)^n − 1) / (i × (1 + i)^n)",
"Ewige Rente: Barwert = C / i; mit Wachstum: C1 / (i − g)"
],
"l": [
[
"WGF",
"Wiedergewinnungsfaktor (Annuitätenfaktor)"
],
[
"RBF",
"Rentenbarwertfaktor"
],
[
"i",
"Kalkulationszins"
],
[
"n",
"Laufzeit"
],
[
"C, C1",
"konstante bzw. erste Zahlung"
],
[
"g",
"Wachstumsrate, kleiner als i"
]
],
"h": "Der RBF ist die Summe der Abzinsungsfaktoren (1 + i)^−t von t = 1 bis n, also eine geometrische Reihe; ihre Summenformel ergibt den Ausdruck oben. Die Annuität verteilt einen Barwert gleichmäßig auf n Jahre, deshalb teilt man durch den RBF, das heißt multipliziert mit dem WGF. Für n gegen unendlich geht (1 + i)^−n gegen null und der RBF gegen 1 / i.",
"b": "13,72 × 0,2638 = 3,62 Mio. € p. a.; 10.000 / 0,10 = 100.000 €; bei g = 5 %: 10.000 / 0,05 = 200.000 €.",
"x": "Die Formel mit Wachstum gilt nur für g < i; sie setzt die Zahlung am Ende des ersten Jahres an.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 20,
"link": true
},
{
"id": "r2k2_wacc",
"kap": "ReFi II, Kapitel 2",
"t": "WACC und CAPM",
"f": [
"WACC = EK / GK × rEK + FK / GK × rFK × (1 − s)",
"rEK = rf + β × (rM − rf)"
],
"l": [
[
"EK, FK, GK",
"Eigen-, Fremd- und Gesamtkapital zu Marktwerten"
],
[
"rEK",
"Eigenkapitalkosten"
],
[
"rFK",
"Fremdkapitalzins vor Steuern"
],
[
"s",
"Steuersatz; (1 − s) ist das Tax Shield"
],
[
"rf",
"risikoloser Zins"
],
[
"β",
"Beta, Schwankung der Aktie relativ zum Markt"
],
[
"rM",
"erwartete Marktrendite"
],
[
"rM − rf",
"Marktrisikoprämie, oft direkt angegeben"
]
],
"h": "Eine Investition muss so viel verdienen, wie Eigentümer und Gläubiger zusammen verlangen, jeweils gewichtet mit ihrem Anteil. Zinsen mindern die Steuer, deshalb zählt der Fremdkapitalzins nur mit (1 − s). Die Eigentümer verlangen den sicheren Zins plus einen Risikozuschlag; nach dem CAPM ist das die Marktrisikoprämie, skaliert mit dem Beta.",
"b": "E.ON 2005: 5,1 + 0,70 × 5,0 = 8,6 %; WACC 0,46 × 8,6 + 0,54 × 3,6 = 5,9 %.",
"x": "Ist die Marktrisikoprämie angegeben, ist sie schon rM − rf. Nicht noch einmal rf abziehen: rM = rf + Prämie.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 23,
"link": true
},
{
"id": "r2k2_irr",
"kap": "ReFi II, Kapitel 2",
"t": "Interner Zinsfuß (IRR) und MIRR",
"f": [
"0 = −A0 + Σ Ct × (1 + IRR)^−t",
"Interpolation: IRR ≈ i1 + KW1 / (KW1 − KW2) × (i2 − i1)",
"MIRR = (Endwert der Rückflüsse zu i / A0)^(1/n) − 1"
],
"l": [
[
"IRR",
"Internal Rate of Return, interner Zinsfuß"
],
[
"i1, i2",
"Versuchszinsen mit KW1 > 0 und KW2 < 0"
],
[
"MIRR",
"modifizierter interner Zinsfuß"
],
[
"Endwert",
"alle Rückflüsse zum Kalkulationszins bis n aufgezinst"
]
],
"h": "Der IRR ist der Zins, bei dem der Kapitalwert genau null ist. Ab drei Perioden lässt sich die Gleichung nicht direkt auflösen; man rechnet den KW bei zwei Zinsen und interpoliert linear. Der IRR unterstellt Wiederanlage der Rückflüsse zum IRR selbst. Der MIRR legt sie stattdessen zum Kalkulationszins an und fragt, welche Rendite aus A0 diesen Endwert macht.",
"b": "Bei 15 %: KW +5,7; bei 16 %: −17,7; IRR ≈ 15 + 5,7 / 23,4 = 15,24 %. MIRR: (183,2 / 100)^(1/5) − 1 = 12,9 %.",
"x": "Bei sich ausschließenden Projekten entscheidet der Kapitalwert. Mehrfacher Vorzeichenwechsel kann mehrere oder keinen IRR ergeben.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 29,
"link": true
},
{
"id": "r2k2_amo",
"kap": "ReFi II, Kapitel 2",
"t": "Amortisationsdauer",
"f": [
"Statisch: A0 / durchschnittlicher Rückfluss p. a.",
"Dynamisch: kleinstes t, bei dem Σ Ct × (1 + i)^−t ≥ A0"
],
"l": [
[
"A0",
"Anschaffungsauszahlung"
],
[
"Ct",
"Rückfluss in t"
],
[
"i",
"Kalkulationszins"
]
],
"h": "Die Amortisation fragt, wann das eingesetzte Geld zurück ist. Statisch zählt man die Rückflüsse ohne Zins; dynamisch die Barwerte, sodass auch die Verzinsung zurückverdient sein muss. Dynamisch ist die Dauer deshalb immer länger.",
"b": "3.600 / 50 = 72 Jahre statisch. Segelflugzeug: dynamisch innerhalb von 20 Jahren nicht.",
"x": "Zahlungen nach dem Amortisationszeitpunkt fallen weg. Kurze Vorgaben rechnen lange, sinnvolle Projekte tot.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 36,
"link": true
},
{
"id": "r2k2_tax",
"kap": "ReFi II, Kapitel 2",
"t": "Kapitalwert nach Steuern",
"f": [
"Rückfluss nach Steuern = Ct − s × (Ct − AfAt)",
"Kalkulationszins nach Steuern = i × (1 − s)"
],
"l": [
[
"Ct",
"Rückfluss vor Steuern"
],
[
"AfAt",
"steuerliche Abschreibung in t"
],
[
"s",
"Steuersatz"
],
[
"i",
"Zins vor Steuern"
]
],
"h": "Steuern zahlt man auf den Gewinn, nicht auf den Rückfluss. Der Gewinn ist Rückfluss minus Abschreibung, die Steuer darauf mindert den Rückfluss. Weil auch Zinserträge einer Alternativanlage versteuert würden, sinkt der Vergleichszins auf i × (1 − s).",
"b": "Jahr 1: 6.800 − 40 % × (6.800 − 4.000) = 5.680 €; 10 % × (1 − 40 %) = 6 %.",
"x": "Steuern senken Rückflüsse und Zins gleichzeitig; der KW kann nach Steuern steigen oder sinken (Steuerparadoxon).",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 44,
"link": true
},
{
"id": "r2k2_vofi",
"kap": "ReFi II, Kapitel 2",
"t": "Endwert und vollständiger Finanzplan",
"f": [
"Endwert = KW × (1 + i)^n  (bei Soll = Haben = i)",
"Bestand(t) = Bestand(t − 1) × (1 + Zins) + Zahlung(t)"
],
"l": [
[
"VoFi",
"vollständiger Finanzplan"
],
[
"Soll, Haben",
"Kredit- und Anlagezins"
]
],
"h": "Der VoFi bucht jede Zahlung auf ein Kredit- oder Anlagekonto und verzinst es jedes Jahr. Am Ende steht das Endvermögen. Ist Soll gleich Haben gleich i, ist es genau der aufgezinste Kapitalwert; bei unterschiedlichen Zinsen zeigt nur der VoFi das richtige Ergebnis.",
"b": "336,9 = 209,2 × 1,1^5.",
"x": "Der KW unterstellt einen vollkommenen Markt mit einem Zins für Kredit und Anlage.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 46,
"link": true
},
{
"id": "r2k2_nwa",
"kap": "ReFi II, Kapitel 2",
"t": "Nutzwertanalyse",
"f": [
"Additiv: N = Σ gj × pj",
"Multiplikativ: N = Π pj^gj"
],
"l": [
[
"N",
"Nutzwert"
],
[
"gj",
"Gewicht des Kriteriums j, Summe 1"
],
[
"pj",
"Punkte für Kriterium j"
],
[
"Π",
"Produkt über alle Kriterien"
]
],
"h": "Additiv kann eine Stärke eine Schwäche ausgleichen. Multiplikativ (gewichtetes geometrisches Mittel) bestraft niedrige Punkte stärker, weil ein kleiner Faktor das ganze Produkt drückt.",
"b": "C additiv 2,10; multiplikativ 1,97 und damit vor B mit 1,91.",
"x": "Gewichte und Punkte sind Urteile; die Rechnung macht sie nur sichtbar.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 54,
"link": true
},
{
"id": "r2k2_cva",
"kap": "ReFi II, Kapitel 2",
"t": "Cash Value Added",
"f": [
"CVA = (CFROI − WACC) × Bruttoinvestitionsbasis"
],
"l": [
[
"CFROI",
"Cashflow Return on Investment, Rendite auf die Bruttoinvestitionsbasis"
],
[
"WACC",
"gewichtete Kapitalkosten"
],
[
"Bruttoinvestitionsbasis",
"investiertes Kapital zu historischen Anschaffungswerten, ohne Abschreibungen"
]
],
"h": "Ein Bereich schafft Wert, wenn er mehr verdient als das Kapital kostet. Die Übersteigung in Prozent mal dem gebundenen Kapital ergibt den Wertbeitrag in Euro.",
"b": "CFROI 12 %, WACC 8 %, Basis 500 Mio. €: CVA = 20 Mio. €.",
"x": "Für Bereiche gedacht, nicht für einzelne Projekte.",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 55,
"link": true
},
{
"id": "r2k2_faktoren",
"kap": "ReFi II, Kapitel 2",
"t": "Abzinsungsfaktor",
"f": [
"Abzinsungsfaktor = (1 + i)^−t = 1 / (1 + i)^t",
"Barwert = C × Abzinsungsfaktor"
],
"l": [
[
"i",
"Zins"
],
[
"t",
"Jahre bis zur Zahlung"
],
[
"C",
"Zahlung"
]
],
"h": "Umkehrung der Zinseszinsrechnung: K0 × (1 + i)^t = Kt, also K0 = Kt / (1 + i)^t.",
"b": "1,1^−3 = 0,751.",
"x": "",
"pdf": "261130_REFI_II_Kap2_Investitionsrechnung.pdf",
"folie": 64,
"link": true
},
{
"id": "r2k3_plan",
"kap": "ReFi II, Kapitel 3",
"t": "Plan-GuV und Working Capital aus Tagen",
"f": [
"Umsatz = Absatz × Preis",
"EBITDA = Umsatz − Material − Personal − sonstige Kosten",
"Lager = Materialaufwand × Lagertage / 360; Forderungen = Umsatz × Tage / 360; Verbindlichkeiten = Materialaufwand × Tage / 360"
],
"l": [
[
"EBITDA",
"Ergebnis vor Zinsen, Steuern und Abschreibungen"
],
[
"Tage",
"Reichweiten aus der Annahmentabelle"
],
[
"Verlustvortrag",
"Verlust aus Jahr 1 mindert die Steuer in Jahr 2"
]
],
"h": "Die Mengen treiben Umsatz und Material, daraus folgt die GuV. Die Bestände des Working Capital ergeben sich aus den Tagen: Ein Bestand ist so viele Tagesmengen groß, wie Tage er reicht.",
"b": "Jahr 1: 400 × 800 € = 320 Tsd. €; Forderungen 320 × 20 / 360 = 17,8 Tsd. €; Lager 120 × 60 / 360 = 20,0 Tsd. €.",
"x": "Der Verlust aus Jahr 1 senkt die Steuer in Jahr 2; ohne Verlustvortrag wäre die Steuer zu hoch.",
"pdf": "261201_REFI_II_Kap3_BusinessCase.pdf",
"folie": 12,
"link": true
},
{
"id": "r2k3_cf",
"kap": "ReFi II, Kapitel 3",
"t": "Integrierte Planung und Bilanzprobe",
"f": [
"Operativer Cashflow = Jahresüberschuss + Abschreibung − Aufbau Working Capital",
"Kasse(t) = Kasse(t − 1) + operativer Cashflow − Investitionen + Einlagen und Kredite − Tilgung",
"Bilanzprobe: Summe Aktiva − Summe Passiva = 0"
],
"l": [
[
"Working Capital",
"Vorräte + Forderungen − Verbindlichkeiten LuL"
],
[
"Bilanzprobe",
"Kontrolle, dass GuV, Kapitalfluss und Bilanz zusammenpassen"
]
],
"h": "Der Jahresüberschuss erhöht das Eigenkapital, die Kasse ändert sich um den gesamten Cashflow. Wenn alle Bestände aus denselben Annahmen fortgeschrieben werden, muss die Bilanz in jeder Periode aufgehen. Geht sie nicht auf, ist irgendwo eine Bewegung nur auf einer Seite gebucht.",
"b": "Jahr 1: −30,0 + 24,0 − 27,8 = −33,8; Kasse 60,0 − 33,8 − 20,0 = 6,2 Tsd. €.",
"x": "AfA im Cashflow hinzurechnen, nicht abziehen; Tilgung gehört nicht in die GuV.",
"pdf": "261201_REFI_II_Kap3_BusinessCase.pdf",
"folie": 13,
"link": true
},
{
"id": "r2k3_dscr",
"kap": "ReFi II, Kapitel 3",
"t": "Kapitaldienstdeckung (DSCR)",
"f": [
"DSCR = Cashflow vor Kapitaldienst / (Zinsen + Tilgung)",
"Cashflow vor Kapitaldienst = EBITDA − Steuern − Aufbau Working Capital (− Ersatzinvestitionen)"
],
"l": [
[
"DSCR",
"Debt Service Coverage Ratio"
],
[
"Kapitaldienst",
"Zinsen plus Tilgung einer Periode"
],
[
"EBITDA",
"Ergebnis vor Zinsen, Steuern und Abschreibungen"
]
],
"h": "Die Bank fragt, ob das Geschäft Zins und Tilgung aus dem laufenden Geld bezahlen kann. Im Zähler steht, was nach Steuern und Working Capital vor jeder Zahlung an Kreditgeber übrig bleibt, im Nenner das, was an sie fließen muss. Werte deutlich über 1 geben Puffer; die Mindesthöhe steht oft als Covenant im Vertrag.",
"b": "Jahr 2: 80,8 / (4,8 + 20,0) = 3,26; Jahr 1: −27,8 / 26,0 = −1,07.",
"x": "Zinsen im Zähler nicht schon abziehen, sonst werden sie doppelt gezählt.",
"pdf": "261201_REFI_II_Kap3_BusinessCase.pdf",
"folie": 14,
"link": true
},
{
"id": "r2k3_bigbag",
"kap": "ReFi II, Kapitel 3",
"t": "Free Cashflow eines Projekts",
"f": [
"Free Cashflow = Jahresüberschuss + Abschreibung ± Veränderung Working Capital − Investition",
"Jahresüberschuss = EBIT × (1 − s)  (Projekt ohne Finanzierung)"
],
"l": [
[
"EBIT",
"Ergebnis vor Zinsen und Steuern"
],
[
"s",
"Steuersatz"
],
[
"Working Capital",
"Aufbau bindet Geld, Freigabe am Ende bringt es zurück"
]
],
"h": "Für das Projekt zählen nur die Zahlungen, die mit ihm zusätzlich entstehen (inkrementell). Die Finanzierung steckt im Kalkulationszins, deshalb rechnet man ohne Zinsen. Das Working Capital wird beim Anlauf aufgebaut und am Ende wieder frei.",
"b": "Jahr 2: 91,2 + 60,0 − 51,3 = 100,0 Tsd. €; KW bei 7,25 % = 293 Tsd. €.",
"x": "Gemeinkostenumlagen, die ohnehin anfallen, gehören nicht in den Business Case; vermiedene Kosten schon.",
"pdf": "261201_REFI_II_Kap3_BusinessCase.pdf",
"folie": 20,
"link": true
},
{
"id": "r2k4_var",
"kap": "ReFi II, Kapitel 4",
"t": "Value at Risk",
"f": [
"VaR(α; T) = Wert heute − Wert im ungünstigen α-Perzentil nach T",
"Wert in EUR = Betrag in USD / Kurs (USD je EUR)"
],
"l": [
[
"VaR",
"Value at Risk, maximaler Verlust mit Wahrscheinlichkeit α"
],
[
"α",
"Konfidenzniveau, hier 95 %"
],
[
"T",
"Haltedauer, hier 6 Monate"
]
],
"h": "Man schätzt die Verteilung des Werts am Ende der Haltedauer und liest das Perzentil ab, das nur mit 5 % Wahrscheinlichkeit unterschritten wird. Die Differenz zum heutigen Wert ist der VaR.",
"b": "100 / 1,10 = 90,9; 100 / 1,25 = 80,0; VaR = 10,9 Mio. €.",
"x": "Der VaR sagt nichts über die Höhe der Verluste in den übrigen 5 %.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 11,
"link": true
},
{
"id": "r2k4_ekr",
"kap": "ReFi II, Kapitel 4",
"t": "Leverage-Effekt",
"f": [
"EKR = GKR + (GKR − i) × FK / EK"
],
"l": [
[
"EKR",
"Eigenkapitalrendite"
],
[
"GKR",
"Gesamtkapitalrendite (Gewinn vor Zinsen / Gesamtkapital)"
],
[
"i",
"Fremdkapitalzins"
],
[
"FK / EK",
"Verschuldungsgrad"
]
],
"h": "Gewinn für die Eigentümer = GKR × GK − i × FK. Mit GK = EK + FK und Division durch EK ergibt sich GKR × (EK + FK) / EK − i × FK / EK = GKR + (GKR − i) × FK / EK. Jeder Euro Fremdkapital bringt den Eigentümern die Differenz GKR − i.",
"b": "10 + (10 − 8) × 90 / 10 = 28 %; bei GKR 6 %: 6 + (6 − 8) × 9 = −12 %.",
"x": "Der Hebel wirkt in beide Richtungen; die Formel blendet das steigende Risiko aus.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 12,
"link": true
},
{
"id": "r2k4_rent",
"kap": "ReFi II, Kapitel 4",
"t": "Rentabilitätskennzahlen",
"f": [
"GKR = (Jahresüberschuss + Fremdkapitalzinsen) / Gesamtkapital",
"EKR = Jahresüberschuss / Eigenkapital",
"Umsatzrendite = EBIT / Umsatz",
"ROI = Jahresüberschuss / investiertes Kapital",
"EVA = (EBIT − Steuern) − Kapitaleinsatz × Kapitalkosten"
],
"l": [
[
"GKR, EKR",
"Gesamt- und Eigenkapitalrendite"
],
[
"EBIT",
"Ergebnis vor Zinsen und Steuern"
],
[
"EVA",
"Economic Value Added"
]
],
"h": "Eine Rendite setzt einen Ergebnisbeitrag ins Verhältnis zu dem Kapital, das ihn erwirtschaftet. Zähler und Nenner müssen zur selben Kapitalgruppe passen: Die GKR rechnet die Zinsen wieder hinzu, weil das Gesamtkapital auch den Gläubigern dient.",
"b": "GKR = (6 + 4) / 100 = 10 %.",
"x": "Immer die Definition nennen: EBIT oder Jahresüberschuss, Kapital zum Anfang, Ende oder Durchschnitt.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 15,
"link": true
},
{
"id": "r2k4_rating",
"kap": "ReFi II, Kapitel 4",
"t": "Kennzahlen im Bankrating",
"f": [
"Verschuldungsgrad = Nettoverschuldung / EBITDA",
"Zinsdeckung = EBIT / Zinsen",
"Eigenkapitalquote = Eigenkapital / Bilanzsumme"
],
"l": [
[
"Nettoverschuldung",
"Finanzschulden minus Zahlungsmittel"
],
[
"EBITDA, EBIT",
"Ergebnis vor Zinsen, Steuern (und Abschreibungen)"
]
],
"h": "Die Bank schätzt, wie viele Jahre das Unternehmen bräuchte, um seine Schulden zu tilgen, und wie oft es die Zinsen verdient.",
"b": "120 / 30 = 4,0 Jahre.",
"x": "",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 21,
"link": true
},
{
"id": "r2k4_dar",
"kap": "ReFi II, Kapitel 4",
"t": "Annuitäten- und Abzahlungsdarlehen",
"f": [
"Annuität = Darlehen × WGF(i; n)",
"Zins(t) = i × Restschuld(t − 1); Tilgung(t) = Annuität − Zins(t)",
"Abzahlungsdarlehen: Tilgung = Darlehen / n; Rate(t) = Tilgung + i × Restschuld(t − 1)"
],
"l": [
[
"WGF",
"Wiedergewinnungsfaktor i(1 + i)^n / ((1 + i)^n − 1)"
],
[
"i",
"Darlehenszins"
],
[
"n",
"Laufzeit"
],
[
"Restschuld",
"noch nicht getilgter Betrag"
]
],
"h": "Bei der Annuität bleibt die Rate gleich; weil die Restschuld sinkt, wird der Zinsanteil kleiner und der Tilgungsanteil größer. Beim Abzahlungsdarlehen ist die Tilgung konstant, die Rate sinkt. Weil anfangs langsamer getilgt wird, zahlt man bei der Annuität insgesamt mehr Zinsen.",
"b": "100.000 × 0,23097 = 23.097 €; Zins Jahr 2: 5 % × 81.903 = 4.095 €. Zinsen gesamt 15.487 gegen 15.000 €.",
"x": "Excel RMZ liefert die Rate mit negativem Vorzeichen.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 29,
"link": true
},
{
"id": "r2k4_anl",
"kap": "ReFi II, Kapitel 4",
"t": "Anleihekurs",
"f": [
"Kurs = Σ Kupon × (1 + r)^−t + 100 × (1 + r)^−n  (t = 1 bis n)"
],
"l": [
[
"Kupon",
"fester Zins in % vom Nennwert"
],
[
"r",
"Marktzins (Rendite) für vergleichbare Anleihen"
],
[
"n",
"Restlaufzeit"
],
[
"100",
"Rückzahlung zum Nennwert"
]
],
"h": "Eine Anleihe ist eine Zahlungsreihe aus Kupons und Rückzahlung. Ihr fairer Kurs ist der Barwert dieser Reihe zum aktuellen Marktzins. Steigt der Marktzins, werden die festen Zahlungen stärker abgezinst und der Kurs fällt; bei Kupon = Marktzins notiert sie zu 100.",
"b": "Kupon 3 %, 5 Jahre, r = 4 %: 3 × 4,4518 + 100 × 0,8219 = 95,55.",
"x": "Die Rendite bei Kurs 92 ist nicht 3 / 92, sondern der IRR der Reihe: 4,84 %.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 31,
"link": true
},
{
"id": "r2k4_sko",
"kap": "ReFi II, Kapitel 4",
"t": "Effektivzins des Lieferantenkredits",
"f": [
"Jahreszins ≈ Skontosatz / (100 − Skontosatz) × 360 / (Zahlungsziel − Skontofrist)",
"Exakt: (1 + Skontosatz / (100 − Skontosatz))^(360 / (Zahlungsziel − Skontofrist)) − 1"
],
"l": [
[
"Skontosatz",
"Nachlass in %"
],
[
"Zahlungsziel",
"Tage bis netto"
],
[
"Skontofrist",
"Tage mit Skonto"
],
[
"360",
"Zinstage"
]
],
"h": "Wer nicht am Skontotag zahlt, leiht sich vom Lieferanten den Betrag nach Skonto (98 %) für die Tage bis zum Zahlungsziel und zahlt dafür den Skonto (2 %) als Zins. Zins für 20 Tage = 2 / 98; auf das Jahr hochgerechnet × 360 / 20, mit Zinseszins exakt.",
"b": "2 / 98 × 360 / 20 = 36,7 %; exakt 43,9 %. Kontokorrent: 49.000 × 11 % × 20 / 360 = 299 €.",
"x": "Durch 98 teilen, nicht durch 100: Geliehen wird der Betrag nach Skonto.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 33,
"link": true
},
{
"id": "r2k4_afa",
"kap": "ReFi II, Kapitel 4",
"t": "Finanzierung aus Abschreibungen (Steuerstundung)",
"f": [
"Cashflow = Jahresüberschuss + AfA",
"Mehr-Cashflow aus höherer AfA = s × ΔAfA"
],
"l": [
[
"AfA",
"Abschreibung"
],
[
"s",
"Steuersatz"
],
[
"ΔAfA",
"Mehrabschreibung gegenüber linear"
]
],
"h": "Eine höhere Abschreibung zahlt niemand aus, sie senkt aber den Gewinn und damit die Steuer. Der Cashflow steigt genau um die gesparte Steuer. Später, wenn die Abschreibung niedriger ist, kehrt sich das um; es ist eine Stundung.",
"b": "25 % × 10.000 = 2.500 €; Cashflow 23.750 statt 21.250 €.",
"x": "Der Gewinn sinkt um 7.500 €, der Cashflow steigt um 2.500 €: nicht verwechseln.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 41,
"link": true
},
{
"id": "r2k4_lr",
"kap": "ReFi II, Kapitel 4",
"t": "Lohmann-Ruchti-Effekt",
"f": [
"Kapazitätserweiterungsmultiplikator = 2n / (n + 1)"
],
"l": [
[
"n",
"Nutzungsdauer der Anlagen in Jahren"
]
],
"h": "Die Abschreibungen fließen über die Preise zurück und werden sofort in neue Anlagen gesteckt. Weil die alten Anlagen noch laufen, während die neuen schon arbeiten, wächst der Bestand. Im Gleichgewicht ist jede Anlage im Mittel halb abgeschrieben; der Bestand pendelt sich bei 2n / (n + 1) des Anfangsbestands ein.",
"b": "n = 5: 10 / 6 = 1,67-fach; aus 10 Maschinen werden rund 16.",
"x": "Die Periodenkapazität wächst weniger als der Bestand; Working Capital und Preissteigerungen fehlen im Modell.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 42,
"link": true
},
{
"id": "r2k4_abf",
"kap": "ReFi II, Kapitel 4",
"t": "Preis aus Bruttomarge",
"f": [
"Preis = variable Kosten / (1 − Bruttomarge)",
"Zins nach Steuern = i × (1 − s)"
],
"l": [
[
"Bruttomarge",
"Anteil des Preises, der über den variablen Kosten liegt"
],
[
"s",
"Steuersatz"
]
],
"h": "Die Marge bezieht sich auf den Preis: Preis − variable Kosten = Marge × Preis. Nach dem Preis aufgelöst ergibt sich die Formel. Ein Aufschlag auf die Kosten wäre etwas anderes.",
"b": "2,50 / (1 − 35 %) = 3,85 €; 10 % × (1 − 25 %) = 7,5 %.",
"x": "35 % Marge sind nicht 35 % Aufschlag (2,50 × 1,35 = 3,38 €).",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 44,
"link": true
},
{
"id": "r2k4_gf",
"kap": "ReFi II, Kapitel 4",
"t": "Gesamtfall: Barwert der Finanzierungskosten",
"f": [
"Operativer Cashflow = JÜ + AfA − Δ Vorräte − Δ Forderungen + Δ Lieferanten",
"Barwert der Finanzierungskosten = Σ Zahlung nach Steuern × (1 + i(1 − s))^−t"
],
"l": [
[
"i(1 − s)",
"Darlehenszins nach Steuern als Abzinsungssatz"
],
[
"JÜ",
"Jahresüberschuss"
]
],
"h": "Finanzierungen vergleicht man, indem man ihre Zahlungen nach Steuern mit dem Zins nach Steuern abzinst; der niedrigere Barwert ist die günstigere Finanzierung.",
"b": "150 + 24 − 30 − 25 + 10 = 129; 5,5 % × (1 − 30 %) = 3,85 %.",
"x": "Nicht mit dem WACC abzinsen: Finanzierungszahlungen sind so sicher wie Kreditzahlungen.",
"pdf": "261204_REFI_II_Kap4_Finanzierung.pdf",
"folie": 57,
"link": false
}
];
