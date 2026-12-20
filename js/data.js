// Alle Story-Szenen als JSON-Objekte in einem Array.
// Diese Datei wird VOR main.js geladen.

let szenen = [
    {
        id: "gipfel",
        kapitel: 1,
        layout: "hero",
        titel: "Durch den Berg",
        untertitel: "Die Reise eines Wassertropfens vom Dachstein bis in dein Glas.",
        text: "Eine Schneeflocke landet auf dem Hohen Dachstein. Bis sie bei dir aus dem Wasserhahn kommt, vergehen Jahre. Das hier ist ihr Weg.",
        ort: { name: "Hoher Dachstein", hoehe: 2995 },
        unterwegs: "gerade gelandet",
        farben: { hintergrund: "#F3F6F9", text: "#0E2130", akzent: "#5E9CC0" },
        atmosphaere: "schnee",
        bild: null,
        audio: {
            musik: "assets/audio/musik/oben.mp3",
            sound: { src: "assets/audio/sounds/wind.mp3", titel: "Wind am Gipfel", lautstaerke: 0.35 }
        },
        fakten: [
            { zahl: 2995, einheit: "m", text: "Seehöhe des Hohen Dachsteins", quelle: "Geologische Bundesanstalt" }
        ],
        karten: []
    },
    {
        id: "schmelze",
        kapitel: 2,
        layout: "schmelze",
        titel: "Es wird warm.",
        untertitel: "Juni am Hallstätter Gletscher",
        text: "Monatelang liegt die Flocke im Firn. Dann kommt die Sonne zurück. Das Eis wird weich, die Kanten verschwinden – und aus der Flocke wird ein Tropfen.",
        ort: { name: "Hallstätter Gletscher", hoehe: 2600 },
        unterwegs: "ein halbes Jahr",
        farben: { hintergrund: "#DDEBF3", text: "#0E2130", akzent: "#2F86B5" },
        atmosphaere: "glitzer",
        bild: null,
        audio: {
            musik: "assets/audio/musik/oben.mp3",
            sound: { src: "assets/audio/sounds/schmelze.mp3", titel: "Tauwasser", lautstaerke: 0.4 }
        },
        fakten: [
            { zahl: 2500, einheit: "mm", text: "Niederschlag pro Jahr – bis zu so viel fällt rund um den Dachstein", quelle: "Schubert, Geologische Bundesanstalt" }
        ],
        karten: []
    },
    {
        id: "karst",
        kapitel: 3,
        layout: "karst",
        titel: "Der Berg hat Löcher.",
        untertitel: "Versickern im Kalk",
        text: "Auf dem Dachstein-Plateau fließt kaum ein Bach. Das Wasser verschwindet in Spalten und Trichtern im Kalkstein. Es löst den Stein Stück für Stück auf und gräbt sich so seinen eigenen Weg nach unten.",
        ort: { name: "Dachstein-Plateau", hoehe: 1900 },
        unterwegs: "ein paar Stunden",
        farben: { hintergrund: "#BEC6CB", text: "#162127", akzent: "#24678A" },
        atmosphaere: null,
        bild: { src: "assets/img/karst.jpg", alt: "Karstlandschaft am Dachstein-Plateau" },
        audio: {
            musik: "assets/audio/musik/oben.mp3",
            sound: { src: "assets/audio/sounds/sickern.mp3", titel: "Wasser im Fels", lautstaerke: 0.4 }
        },
        fakten: [
            { zahl: 400, einheit: "km²", text: "groß ist das Karstgebiet des Dachsteins", quelle: "Schubert, Geologische Bundesanstalt" },
            { zahl: 200, einheit: "km", text: "Höhlen ziehen sich durch den Berg", quelle: "Schubert, Geologische Bundesanstalt" }
        ],
        karten: []
    },
    {
        id: "hoehle",
        kapitel: 4,
        layout: "hoehle",
        titel: "Im Dunkeln.",
        untertitel: "Durch die Höhlen des Dachsteins",
        text: "Kein Licht, nur Tropfen. Das Wasser rinnt durch Gänge, die es selbst gegraben hat. Beweg die Maus – oder deinen Finger –, um dich umzusehen.",
        ort: { name: "Dachsteinhöhlen", hoehe: 1400 },
        unterwegs: "einige Wochen",
        farben: { hintergrund: "#1A2228", text: "#E4EBEE", akzent: "#9AD6EE" },
        atmosphaere: "staub",
        bild: { src: "assets/img/hoehle.jpg", alt: "Tropfsteine in einer Dachsteinhöhle" },
        audio: {
            musik: "assets/audio/musik/hoehle.mp3",
            sound: { src: "assets/audio/sounds/hoehle.mp3", titel: "Tropfen in der Höhle", lautstaerke: 0.5 }
        },
        fakten: [],
        karten: [
            {
                vorne: "Wie weiß man, wohin das Wasser fließt?",
                hinten: "In den 1950ern warfen Forscher gefärbte Pflanzensporen in die Schwinden am Dachstein. An den Quellen im Tal fingen sie die Sporen wieder auf."
            },
            {
                vorne: "Wer trinkt dieses Wasser?",
                hinten: "Viele Gemeinden in Oberösterreich, der Steiermark und Salzburg holen ihr Trinkwasser aus den Quellen rund um den Dachstein."
            },
            {
                vorne: "Wie lange bleibt es im Berg?",
                hinten: "Das hängt vom Weg ab: durch große Höhlen manchmal nur Tage, durch feine Klüfte viele Jahre."
            }
        ]
    },
    {
        id: "grundwasser",
        kapitel: 5,
        layout: "schichten",
        titel: "Ans Licht. Und wieder hinab.",
        untertitel: "Gefiltert im Alpenvorland",
        text: "Am Fuß des Bergs tritt das Wasser als Quelle aus und fließt Richtung Norden. Im Alpenvorland versickert es noch einmal – diesmal durch Kies und Sand. Jede Schicht hält etwas zurück. Was unten ankommt, ist Grundwasser.",
        ort: { name: "Alpenvorland", hoehe: 420 },
        unterwegs: "Monate",
        farben: { hintergrund: "#0F2432", text: "#DCE8EF", akzent: "#62C2E2" },
        atmosphaere: "blasen",
        lichtspiel: true,
        bild: null,
        audio: {
            musik: "assets/audio/musik/hoehle.mp3",
            sound: { src: "assets/audio/sounds/tiefe.mp3", titel: "Unter der Erde", lautstaerke: 0.45 }
        },
        fakten: [
            { zahl: 100, einheit: "%", text: "des Trinkwassers in Oberösterreich kommt aus dem Grundwasser", quelle: "Land Oberösterreich" }
        ],
        karten: [],
        schichten: [
            { name: "Humus", info: "hält grobe Teilchen fest", farbe: "#5B4A3A" },
            { name: "Lehm", info: "bremst das Wasser", farbe: "#8A6E50" },
            { name: "Kies", info: "lässt es durch, filtert Schwebstoffe", farbe: "#9C9A92" },
            { name: "Sand", info: "die feinste Schicht", farbe: "#CDB98F" },
            { name: "Grundwasser", info: "hier sammelt es sich", farbe: "#2C8BB3" }
        ]
    },
    {
        id: "gefahr",
        kapitel: 6,
        layout: "gefahr",
        titel: "Was von oben kommt.",
        untertitel: "Alles sickert irgendwann durch",
        text: "Der Boden filtert viel, aber nicht alles. Was wir auf Feldern, Straßen und in Abflüssen lassen, kann Jahre später im Grundwasser landen. Und von dort holen wir unser Trinkwasser.",
        ort: { name: "unter einem Feld", hoehe: 405 },
        unterwegs: "Jahre",
        farben: { hintergrund: "#18222A", text: "#E3E7EA", akzent: "#D9A441" },
        atmosphaere: "nebel",
        bild: null,
        audio: {
            musik: "assets/audio/musik/tiefe.mp3",
            sound: { src: "assets/audio/sounds/gefahr.mp3", titel: "Unruhe", lautstaerke: 0.35 }
        },
        fakten: [
            { zahl: 5500, einheit: "", text: "Schutzgebiete gibt es rund um Brunnen und Quellen in Oberösterreich", quelle: "Oö. Umweltbericht 2024" },
            { zahl: 32, einheit: "", text: "größere Schongebiete schützen besonders wichtige Wasservorkommen", quelle: "Oö. Umweltbericht 2024" }
        ],
        karten: [],
        gefahren: [
            { name: "Nitrat", herkunft: "zu viel Dünger auf Feldern" },
            { name: "Pestizide", herkunft: "Pflanzenschutzmittel" },
            { name: "PFAS", herkunft: "vor allem alter Löschschaum" },
            { name: "Öl", herkunft: "Unfälle, alte Tanks" },
            { name: "Medikamente", herkunft: "über Toilette und Abfluss" }
        ]
    },
    {
        id: "brunnen",
        kapitel: 7,
        layout: "brunnen",
        lichtspiel: true,
        titel: "Gefunden.",
        untertitel: "Ein Brunnen holt es herauf",
        text: "Dreißig Meter unter einer Wiese saugt eine Pumpe das Wasser an. Weil der Boden so gut gefiltert hat, braucht es meistens keine Aufbereitung. Durch kilometerlange Leitungen geht es weiter in die Häuser.",
        ort: { name: "Brunnen", hoehe: 380 },
        unterwegs: "Jahre",
        farben: { hintergrund: "#0A1924", text: "#D4E5EE", akzent: "#56CDF0" },
        atmosphaere: null,
        bild: { src: "assets/img/brunnen.jpg", alt: "Brunnenhaus eines Wasserversorgers" },
        audio: {
            musik: "assets/audio/musik/tiefe.mp3",
            sound: { src: "assets/audio/sounds/pumpe.mp3", titel: "Pumpe", lautstaerke: 0.3 }
        },
        fakten: [
            { zahl: 79, einheit: "%", text: "der Menschen in Oberösterreich bekommen ihr Wasser aus Brunnen", quelle: "Land Oberösterreich" },
            { zahl: 21, einheit: "%", text: "aus Quellen", quelle: "Land Oberösterreich" }
        ],
        karten: [],
        netz: [
            { zahl: 80000, einheit: "km", text: "Wasserleitungen liegen in ganz Österreich unter der Erde", quelle: "BMLUK" },
            { zahl: 200000, einheit: "", text: "Menschen in Oberösterreich haben einen eigenen Hausbrunnen", quelle: "Land Oberösterreich" }
        ],
        stationen: [
            { name: "Brunnen", info: "30 Meter tief, eine Pumpe saugt an", y: 0.03 },
            { name: "Kontrolle", info: "Proben gehen regelmäßig ins Labor", y: 0.385 },
            { name: "Hochbehälter", info: "Speicher am Hügel – sorgt für Druck", y: 0.645 },
            { name: "Leitungsnetz", info: "kilometerlang unter Straßen und Wiesen", y: 0.9 },
            { name: "Hausanschluss", info: "die letzten Meter bis zu dir", y: 1 }
        ]
    },
    {
        id: "glas",
        kapitel: 8,
        layout: "finale",
        titel: "Angekommen.",
        untertitel: "In deinem Glas",
        text: "Du drehst den Hahn auf. Vor Jahren lag dieses Wasser als Schnee auf dem Dachstein. Was du heute damit machst, entscheidet, wie das Wasser von morgen aussieht.",
        ort: { name: "deine Küche", hoehe: 0 },
        unterwegs: "angekommen",
        farben: { hintergrund: "#040B10", text: "#EAF3F7", akzent: "#8BE0FF" },
        atmosphaere: "staub",
        bild: null,
        audio: {
            musik: "assets/audio/musik/tiefe.mp3",
            sound: { src: "assets/audio/sounds/glas.mp3", titel: "Ein Glas Wasser", lautstaerke: 0.5 }
        },
        fakten: [
            { zahl: 130, einheit: "Liter", text: "verbraucht jede Person in Österreich im Haushalt – pro Tag", quelle: "BMLUK" },
            { zahl: 2, einheit: "Liter", text: "davon trinken wir", quelle: "Land Oberösterreich" }
        ],
        rechner: [
            { name: "Duschen", einheit: "Minuten pro Tag", min: 0, max: 30, start: 8, liter: 12, proWoche: false },
            { name: "Baden", einheit: "Mal pro Woche", min: 0, max: 7, start: 1, liter: 140, proWoche: true },
            { name: "WC-Spülungen", einheit: "pro Tag", min: 0, max: 12, start: 5, liter: 6, proWoche: false },
            { name: "Hahn läuft beim Zähneputzen", einheit: "Mal pro Tag", min: 0, max: 3, start: 1, liter: 12, proWoche: false },
            { name: "Waschmaschine", einheit: "Mal pro Woche", min: 0, max: 7, start: 2, liter: 50, proWoche: true },
            { name: "Geschirrspüler", einheit: "Mal pro Woche", min: 0, max: 7, start: 3, liter: 12, proWoche: true }
        ],
        karten: [
            {
                vorne: "schützen",
                hinten: "Medikamente und Öl nie in Toilette oder Abfluss. Alte Medikamente gehören in die Apotheke, Öl ins Altstoffsammelzentrum."
            },
            {
                vorne: "nützen",
                hinten: "Duschen statt baden, Hahn beim Zähneputzen zu. Leitungswasser trinken statt Flaschen kaufen – es ist schon da."
            },
            {
                vorne: "leben",
                hinten: "Erzähl weiter, woher dein Wasser kommt. Wer weiß, wie lange es unterwegs war, geht anders damit um."
            }
        ]
    }
];
