# Zuordnung Pattern Monster: englische Reihe -> deutsch, Kategorie zusammengefasst, Sonderfälle nach dem Aussehen.
import re
# Basisname (Englisch, ohne « - N») -> deutscher Basisname
BASIS = {
"Waves":"Wellen","Chevron":"Zickzack","Straight Lines":"Gerade Linien","Cross Section":"Gitterlinien","Brick Wall":"Backsteinmauer",
"Herringbone":"Fischgrät","Flower":"Blumen","Plus":"Pluszeichen","Circles":"Kreise","Concentric Circles":"Konzentrische Kreise",
"Adjointed Circles":"Aneinandergrenzende Kreise","Adjointed Diamonds":"Aneinandergrenzende Rauten","Diamonds":"Rauten","Hexagon":"Sechsecke",
"Overlapping Hexagons":"Überlappende Sechsecke","Squares & Squares":"Quadrate mit Quadraten","Squares & Diamonds":"Quadrate mit Rauten",
"Squares & Circles":"Quadrate mit Kreisen","Squares & Plus":"Quadrate mit Kreuzen","Squares & Stars":"Quadrate mit Sternen",
"Stars & Lines":"Sterne mit Linien","Triangles":"Dreiecke","Inverted Triangles":"Umgekehrte Dreiecke","Checkerboard":"Schachbrett",
"Japanese Pattern":"Japanisches Muster","Eyes":"Augen","Jigsaw":"Puzzle","Railroad":"Gleise","Octagons":"Achtecke","Lines":"Linien",
"Scales":"Schuppen","Leaves":"Blätter","Pipes":"Rohre","Zebra":"Zebramuster","Memphis Pattern":"Memphis-Muster","Greek Key":"Mäander",
"Chinese Pattern":"Chinesisches Muster","Double Bubble":"Doppelblasen","Stars":"Sterne","Semicircles":"Halbkreise","Songket Pattern":"Songket-Muster",
"Christmas Tree":"Weihnachtsbaum","Candy Cane":"Zuckerstange","Christmas Bells":"Weihnachtsglocken","Christmas Pattern":"Weihnachtsmuster",
"Snowflakes":"Schneeflocken","Christmas Tree Balls":"Christbaumkugeln","Santa Claus":"Weihnachtsmann","Christmas Gift":"Weihnachtsgeschenk",
"Cubes":"Würfel","Stained Glass":"Buntglas","Tiles":"Fliesen","Rectangles & Squares":"Rechtecke und Quadrate","Mexican Pattern":"Mexikanisches Muster",
"Ethnic Pattern":"Ethno-Muster","Plaid Pattern":"Karomuster","Doodle Pattern":"Kritzelmuster","Batik Pattern":"Batik-Muster",
"African Pattern":"Afrikanisches Muster","Tribal Pattern":"Tribal-Muster","Blobs":"Kleckse","Squares & Triangles":"Quadrate mit Dreiecken",
"Stripes":"Streifen","Terrazzo":"Terrazzo","Geometric Pattern":"Geometrisches Muster","Halloween Pattern":"Halloween-Muster","Squares":"Quadrate",
"Sprinkles":"Streusel","Squiggle":"Krakel","Moroccan Pattern":"Marokkanisches Muster","Interlocked Hexagons":"Verschränkte Sechsecke",
"Lanterns":"Laternen","Rope":"Seil","Circles & Diamonds":"Kreise mit Rauten","Patches":"Flicken","Egyptian Pattern":"Ägyptisches Muster",
}
# Kategorie (Englisch) -> deutsche, zusammengefasste Kategorie
KAT = {}
def _k(ziel, *alt):
    for a in alt: KAT[a] = ziel
_k("Dreiecke","Triangles","Inverted Triangles")
_k("Wellen und Schuppen","Waves","Scales")
_k("Kreise und Bögen","Circles","Concentric Circles","Adjointed Circles","Semicircles","Double Bubble","Circles & Diamonds")
_k("Rauten","Diamonds","Adjointed Diamonds")
_k("Sechsecke und Achtecke","Hexagon","Overlapping Hexagons","Interlocked Hexagons","Octagons")
_k("Quadrate und Kacheln","Squares","Squares & Squares","Squares & Diamonds","Squares & Circles","Squares & Plus","Squares & Stars",
   "Rectangles & Squares","Squares & Triangles","Checkerboard","Tiles","Cubes","Brick Wall","Stained Glass")
_k("Linien, Streifen und Karos","Lines","Straight Lines","Stripes","Cross Section","Railroad","Pipes","Rope","Plaid Pattern")
_k("Zickzack und Fischgrät","Chevron","Herringbone")
_k("Sterne und Kreuze","Stars","Stars & Lines","Plus")
_k("Blätter und Blumen","Leaves","Flower")
_k("Asiatische Muster","Chinese Pattern","Japanese Pattern","Batik Pattern","Songket Pattern","Lanterns")
_k("Traditionelle Muster","African Pattern","Tribal Pattern","Egyptian Pattern","Ethnic Pattern","Mexican Pattern","Moroccan Pattern","Greek Key")
_k("Weihnachten und Halloween","Christmas Tree","Candy Cane","Christmas Bells","Christmas Pattern","Snowflakes","Christmas Tree Balls",
   "Santa Claus","Christmas Gift","Halloween Pattern")
_k("Verspielte Muster","Memphis Pattern","Doodle Pattern","Blobs","Sprinkles","Squiggle","Patches","Terrazzo","Zebra","Eyes","Jigsaw")
_k("Geometrische Muster","Geometric Pattern")
_k("Weitere Muster","New Pattern")
# Sonderfälle nach Ansehen des Bildes (id -> Name). «New Pattern» sind Fantasienamen.
NEU = {
"new-1":"Abgerundete Ecken","new-2":"Linien mit Querstrichen","new-3":"Kleine Bögen","new-4":"Rauten und Kreuze","new-5":"Ornamentgitter",
"new-6":"Sterne verbunden","new-7":"Grosse Sterne","new-8":"Kreise und Striche","new-9":"Kreise und Rauten fein","new-10":"Geschwungene Formen",
"new-11":"Zierornamente","new-12":"Schachbrett mit Sanduhren","new-13":"Verzogene Quadrate","new-14":"Viertelkreise und Quadrate",
"new-15":"Versetzte Sechsecke","new-16":"Sechsecke fein","new-17":"Verflochtene Fliesen",
}
def uebersetze(e):
    """liefert (n_de, k_de) zu einem Eintrag (Dict mit id, n, k)"""
    if e["id"] in NEU: return NEU[e["id"]], KAT["New Pattern"]
    m = re.match(r"^(.*?)(?: - (\d+))?$", e["n"])
    basis, nr = m.group(1), m.group(2)
    de = BASIS[basis]
    return (de + (" " + nr if nr else "")), KAT[e["k"]]
