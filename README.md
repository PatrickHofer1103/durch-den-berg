# Durch den Berg

Themenseite Storytelling (MEDT) und Beitrag zum Jugend Award Wasser 2027.
Die Reise eines Wassertropfens vom Dachstein bis ins Glas – in 8 Kapiteln.

## Starten
`index.html` in VS Code mit **Live Server** öffnen (oder einfach im Browser).

## Ordnerstruktur
```
durch-den-berg/
├── index.html            Grundgerüst, lädt zuerst js/data.js, dann js/main.js
├── README.md
├── css/
│   └── style.css         Design
├── js/
│   ├── data.js           Array "szenen" mit allen 8 Szenen als Objekte
│   └── main.js           rendert die Szenen, GSAP-Animationen, Audio, Rechner
├── assets/
│   ├── audio/
│   │   ├── musik/        Hintergrundmusik (oben, hoehle, tiefe)
│   │   └── sounds/       Geräusche pro Szene
│   ├── fonts/            Schibsted Grotesk
│   └── img/              hier kommen deine Fotos rein
└── lib/                  GSAP (ScrollTrigger, SplitText, DrawSVG, MotionPath) + Lenis
```

## Fotos ergänzen (optional)
Diese Dateien werden automatisch angezeigt, sobald sie in `assets/img/` liegen:
- `karst.jpg` – Karst/Kalkstein am Dachstein-Plateau (Hochformat)
- `hoehle.jpg` – Tropfsteinhöhle (Hochformat)
- `brunnen.jpg` – Brunnenhaus (Querformat 4:3)

Fehlt ein Foto, wird es einfach ausgeblendet.

## Audio austauschen
Einfach eine MP3 mit gleichem Namen in `assets/audio/musik/` oder `assets/audio/sounds/` ersetzen.
Lautstärken stehen pro Szene in `js/data.js` unter `audio.sound.lautstaerke`.
Klick-, Zähl- und Effekt-Sounds werden direkt im Browser erzeugt (keine Dateien).

## Kriterien aus der Angabe
- 8 Szenen (mind. 7), Geschichte in Kapiteln
- pro Szene 12+ Eigenschaften, verschachtelt: `ort`, `farben`, `audio.sound`, `fakten[]`, `karten[]`, `schichten[]`, `gefahren[]`
- leere Eigenschaften: `bild: null`, `fakten: []`, `karten: []`, `atmosphaere: null`
- 1 Array in separater JS-Datei, HTML lädt zuerst Daten, dann Hauptcode
- jede Szene hat ein eigenes Layout und eigene GSAP-Scroll-Animationen
- Atmosphäre: Schnee, Glitzern, Höhlenstaub, Blasen, Nebel
- Flip-Karten, frei positionierte Elemente, gestylter Audio-Player
- Abfrage für Musik beim Start, Musik wechselt je nach Szene (Hörspiel)

## Neu
- Wasserrechner im letzten Kapitel (Werte in `data.js` unter `rechner`)
- Ladeanzeige, Tropfen-Spritzer beim Start, eigener Mauszeiger mit Wellen, Titel wabern beim Drüberfahren, Lichtspiel unter Wasser (`lichtspiel: true`)

## Quellen der Zahlen
- Land Oberösterreich: Trinkwasser zu 100 % aus Grundwasser, 79 % Brunnen / 21 % Quellen
- Oö. Umweltbericht 2024: ca. 5.500 Schutzgebiete, 32 Schongebiete, PFAS
- BMLUK: 130 Liter pro Kopf und Tag
- Geologische Bundesanstalt (Schubert): Dachstein 2.995 m, ca. 400 km² Karst, ca. 200 km Höhlen, 1.800–2.500 mm Niederschlag
- Zötl: Sporenmarkierung am Dachstein ab 1956
