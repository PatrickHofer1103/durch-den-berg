/// <reference path="data.js" />

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, MotionPathPlugin);

const wenigBewegung = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const story = document.querySelector("#story");

/* =========================================================
   1. HILFSFUNKTIONEN FÜR DAS HTML
   ========================================================= */

function zahlFormat(zahl) {
    return zahl.toLocaleString("de-DE");
}

function kopfHTML(szene) {
    return `
        <p class="kapitel-nr"><span>${szene.kapitel}</span> ${szene.untertitel}</p>
        <h2 class="szene-titel">${szene.titel}</h2>`;
}

function faktenHTML(fakten) {
    let str = "";
    for (let i = 0; i < fakten.length; i++) {
        let f = fakten[i];
        str += `
            <div class="fakt">
                <p class="fakt-zahl"><span class="zaehler" data-ziel="${f.zahl}">0</span><span class="einheit">${f.einheit}</span></p>
                <p class="fakt-text">${f.text}</p>
                <cite>${f.quelle}</cite>
            </div>`;
    }
    return str;
}

function hoerHTML(audio) {
    if (!audio || !audio.sound) return "";
    return `
        <button class="hoer" data-src="${audio.sound.src}" data-vol="${audio.sound.lautstaerke}">
            <span class="hoer-icon"></span>
            <span class="hoer-bars"><i></i><i></i><i></i><i></i><i></i></span>
            <span class="hoer-titel">${audio.sound.titel}</span>
        </button>`;
}

function bildHTML(bild, klasse) {
    if (!bild) return "";
    return `
        <figure class="bild ${klasse}">
            <img src="${bild.src}" alt="${bild.alt}" loading="lazy" onerror="this.parentElement.remove(); ScrollTrigger.refresh()">
        </figure>`;
}

function kartenHTML(karten, klasse) {
    let str = "";
    for (let i = 0; i < karten.length; i++) {
        str += `
            <div class="karte ${klasse}" tabindex="0">
              <div class="karte-tilt">
                <div class="karte-innen">
                    <div class="karte-vorne">
                        <p class="karte-titel">${karten[i].vorne}</p>
                        <span class="dreh"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/></svg>Umdrehen</span>
                    </div>
                    <div class="karte-hinten">
                        <span class="karte-frage">${karten[i].vorne}</span>
                        <p class="karte-antwort">${karten[i].hinten}</p>
                        <span class="blasen" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
                    </div>
                </div>
              </div>
            </div>`;
    }
    return str;
}

function flockeSVG(klasse) {
    let arme = "";
    for (let i = 0; i < 6; i++) {
        arme += `
            <g transform="rotate(${i * 60} 50 50)">
                <line x1="50" y1="50" x2="50" y2="6"/>
                <line x1="50" y1="20" x2="41" y2="12"/><line x1="50" y1="20" x2="59" y2="12"/>
                <line x1="50" y1="32" x2="43" y2="25"/><line x1="50" y1="32" x2="57" y2="25"/>
            </g>`;
    }
    return `<svg class="${klasse}" viewBox="0 0 100 100" aria-hidden="true">${arme}</svg>`;
}

const TROPFEN_PFAD = "M50 6 C50 6 20 46 20 64 a30 30 0 0 0 60 0 C80 46 50 6 50 6 Z";

/* =========================================================
   2. EIN LAYOUT PRO SZENEN-TYP
   ========================================================= */

function layoutHero(s) {
    return `
        <div class="pin hero-pin">
            <svg class="berge" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
                <path class="berg-hinten" d="M0 610 L130 540 L220 575 L340 470 L430 520 L550 430 L650 495 L770 405 L880 470 L1010 395 L1130 465 L1260 415 L1440 510 L1440 1600 L0 1600Z"/>
                <g class="berg-mitte">
                    <path d="M0 700 L150 610 L270 650 L400 560 L520 600 L610 500 L690 430 L745 360 L790 410 L835 385 L905 450 L990 470 L1100 530 L1220 585 L1340 555 L1440 620 L1440 1600 L0 1600Z"/>
                    <path class="gletscher" d="M690 430 L745 360 L790 410 L835 385 L880 425 L840 452 L790 438 L740 458 Z"/>
                </g>
                <path class="berg-vorne" d="M0 805 L180 720 L310 765 L470 690 L610 745 L770 680 L910 735 L1090 670 L1250 725 L1440 690 L1440 1600 L0 1600Z"/>
            </svg>
            <h1 class="hero-titel">${s.titel}</h1>
            <p class="hero-unter">${s.untertitel}</p>
            ${flockeSVG("hero-flocke")}
            <div class="hero-text">
                <p>${s.text}</p>
                ${hoerHTML(s.audio)}
            </div>
            <div class="scroll-hinweis" aria-hidden="true"><span></span>Scrollen</div>
        </div>`;
}

function layoutSchmelze(s) {
    return `
        <div class="pin schmelze-pin">
            <div class="sonne" aria-hidden="true"></div>
            <div class="schmelze-grafik" aria-hidden="true">
                ${flockeSVG("schmelz-flocke")}
                <svg class="schmelz-tropfen" viewBox="0 0 100 100"><path d="${TROPFEN_PFAD}"/><path class="glanz" d="M38 58 q-4 12 4 20"/></svg>
            </div>
            <p class="temperatur" aria-hidden="true"><span id="grad">−12</span> °C</p>
            <div class="schmelze-text">
                ${kopfHTML(s)}
                <p class="szene-text">${s.text}</p>
                ${faktenHTML(s.fakten)}
                ${hoerHTML(s.audio)}
            </div>
        </div>`;
}

function layoutKarst(s) {
    return `
        <div class="pin karst-pin">
            <svg class="karst-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <g class="schichtlinien">
                    <path d="M0 160 Q360 140 720 170 T1440 150"/><path d="M0 330 Q400 350 760 320 T1440 340"/>
                    <path d="M0 520 Q380 500 700 530 T1440 510"/><path d="M0 720 Q420 740 800 710 T1440 730"/>
                </g>
                <ellipse class="doline" cx="980" cy="120" rx="120" ry="26"/>
                <path class="riss riss-haupt" id="riss-haupt" d="M980 120 L962 175 L1000 220 L950 290 L985 360 L925 450 L965 530 L905 615 L955 700 L915 790 L960 900"/>
                <path class="riss" d="M962 175 L880 210 L840 260"/>
                <path class="riss" d="M985 360 L1080 400 L1120 470 L1200 500"/>
                <path class="riss" d="M925 450 L840 480 L790 560"/>
                <path class="riss" d="M955 700 L1060 735 L1110 820"/>
                <circle class="karst-tropfen" r="9"/>
            </svg>
            <div class="karst-text">
                ${kopfHTML(s)}
                <p class="szene-text split-woerter">${s.text}</p>
                ${hoerHTML(s.audio)}
                <div class="karst-fakten">${faktenHTML(s.fakten)}</div>
            </div>
            ${bildHTML(s.bild, "karst-bild")}
        </div>`;
}

function stalaktiten() {
    let oben = "";
    let unten = "";
    for (let i = 0; i < 70; i++) {
        let x = i * 46;
        let lang = 50 + ((i * 37) % 160);
        let breit = 14 + ((i * 13) % 22);
        oben += `M${x} 0 L${x + breit} 0 L${x + breit / 2} ${lang} Z `;
        let hoch = 30 + ((i * 53) % 110);
        unten += `M${x + 20} 900 L${x + 20 + breit} 900 L${x + 20 + breit / 2} ${900 - hoch} Z `;
    }
    return `<path class="stalaktit" d="${oben}"/><path class="stalagmit" d="${unten}"/>`;
}

function layoutHoehle(s) {
    let tropfen = "";
    for (let i = 0; i < 9; i++) {
        tropfen += `<span class="drip" style="left:${8 + i * 11}%; animation-delay:${(i * 0.7) % 3}s"></span>`;
    }
    return `
        <div class="pin hoehle-pin">
            <svg class="hoehle-welt" viewBox="0 0 3220 900" preserveAspectRatio="xMinYMid slice" aria-hidden="true">${stalaktiten()}</svg>
            <div class="drips" aria-hidden="true">${tropfen}</div>
            <div class="lampe" aria-hidden="true"></div>
            <div class="hoehle-track">
                <div class="hoehle-intro">
                    ${kopfHTML(s)}
                    <p class="szene-text">${s.text}</p>
                    ${hoerHTML(s.audio)}
                </div>
                ${bildHTML(s.bild, "hoehle-bild")}
                ${kartenHTML(s.karten, "hoehle-karte")}
            </div>
        </div>`;
}

function layoutSchichten(s) {
    let platten = "";
    for (let i = 0; i < s.schichten.length; i++) {
        let sch = s.schichten[i];
        platten += `
            <div class="schicht" style="--farbe:${sch.farbe}; z-index:${10 - i}">
                <div class="platte"></div>
                <p class="schicht-label"><strong>${sch.name}</strong>${sch.info}</p>
            </div>`;
    }
    return `
        <div class="pin schichten-pin">
            <div class="schichten-text">
                ${kopfHTML(s)}
                <p class="szene-text">${s.text}</p>
                ${faktenHTML(s.fakten)}
                ${hoerHTML(s.audio)}
            </div>
            <div class="stapel">
                ${platten}
                <svg class="stapel-tropfen" viewBox="0 0 100 100" aria-hidden="true"><path d="${TROPFEN_PFAD}"/></svg>
            </div>
        </div>`;
}

function layoutGefahr(s) {
    let stoffe = "";
    for (let i = 0; i < s.gefahren.length; i++) {
        stoffe += `<div class="stoff"><strong>${s.gefahren[i].name}</strong><span>${s.gefahren[i].herkunft}</span></div>`;
    }
    return `
        <div class="pin gefahr-pin">
            <div class="gefahr-glut" aria-hidden="true"></div>
            <div class="gefahr-feld">
                <div class="schutz" aria-hidden="true"><span>Schutzgebiet</span></div>
                <svg class="gefahr-tropfen" viewBox="0 0 100 100" aria-hidden="true"><path d="${TROPFEN_PFAD}"/></svg>
                ${stoffe}
            </div>
            <div class="gefahr-text">
                ${kopfHTML(s)}
                <p class="szene-text">${s.text}</p>
                ${hoerHTML(s.audio)}
            </div>
            <div class="gefahr-fakten">${faktenHTML(s.fakten)}</div>
        </div>`;
}

function stationenHTML(stationen) {
    let str = "";
    for (let i = 0; i < stationen.length; i++) {
        str += `
            <div class="rohr-station" data-y="${stationen[i].y}" data-bei="0">
                <span class="station-ring"></span>
                <p><strong>${stationen[i].name}</strong>${stationen[i].info}</p>
            </div>`;
    }
    return str;
}

function layoutBrunnen(s) {
    let quote = s.fakten[0];
    return `
        <svg class="rohr" aria-hidden="true">
            <path class="rohr-hinten"/>
            <path class="rohr-licht"/>
        </svg>
        <div class="rohr-tropfen" aria-hidden="true"></div>
        <div class="brunnen-block brunnen-a">
            ${kopfHTML(s)}
            <p class="szene-text">${s.text}</p>
            ${hoerHTML(s.audio)}
        </div>
        <div class="brunnen-block brunnen-b">
            <div class="ring">
                <svg viewBox="0 0 200 200" aria-hidden="true">
                    <circle class="ring-grund" cx="100" cy="100" r="80"/>
                    <circle class="ring-a" cx="100" cy="100" r="80"/>
                    <circle class="ring-b" cx="100" cy="100" r="80"/>
                </svg>
                <p class="ring-zahl"><span class="zaehler" data-ziel="${quote.zahl}">0</span>%</p>
            </div>
            <div class="ring-legende">${faktenHTML(s.fakten)}</div>
        </div>
        <div class="brunnen-block brunnen-d">
            <h3 class="block-titel">Ein Netz unter uns.</h3>
            <div class="netz-fakten">${faktenHTML(s.netz)}</div>
        </div>
        ${bildHTML(s.bild, "brunnen-block brunnen-c")}
        ${stationenHTML(s.stationen)}`;
}

function layoutFinale(s) {
    let ende = s.karten.length > 0 ? `
        <div class="versprechen">
            <h3>Was du tun kannst.</h3>
            <div class="versprechen-karten">${kartenHTML(s.karten, "finale-karte")}</div>
        </div>` : "";
    return `
        <div class="pin finale-pin">
            <svg class="glas" viewBox="0 0 200 420" aria-hidden="true">
                <defs><clipPath id="glas-form"><path d="M42 140 L158 140 L147 400 L53 400 Z"/></clipPath></defs>
                <path class="hahn" d="M60 10 H120 V30 H108 V58 H92 V30 H60 Z"/>
                <rect class="strahl" x="96" y="58" width="8" height="342"/>
                <g clip-path="url(#glas-form)">
                    <rect class="wasser" x="30" y="140" width="140" height="260"/>
                </g>
                <path class="glas-rand" d="M42 140 L158 140 L147 400 L53 400 Z"/>
            </svg>
            <div class="finale-text">
                ${kopfHTML(s)}
                <p class="szene-text">${s.text}</p>
                <div class="finale-fakten">${faktenHTML(s.fakten)}</div>
                ${hoerHTML(s.audio)}
            </div>
        </div>
        ${rechnerHTML(s.rechner)}
        ${ende}
        <p class="schluss">Jeder Schluck war schon einmal ganz oben.</p>`;
}

function rechnerHTML(rechner) {
    if (!rechner) return "";
    let regler = "";
    for (let i = 0; i < rechner.length; i++) {
        let r = rechner[i];
        regler += `
            <label class="regler">
                <span class="regler-kopf"><span>${r.name}</span><output><b>${r.start}</b> ${r.einheit}</output></span>
                <input type="range" min="${r.min}" max="${r.max}" step="1" value="${r.start}" data-index="${i}">
            </label>`;
    }
    return `
        <div class="rechner">
            <h3 class="rechner-titel">Und wie viel brauchst du?</h3>
            <p class="rechner-intro">Stell ein, wie du lebst. Trinken und Kochen sind mit 5 Litern schon dabei. Die Werte sind ungefähre Richtwerte.</p>
            <div class="rechner-inhalt">
                <div class="regler-liste">${regler}</div>
                <div class="rechner-ergebnis">
                    <div class="tank-rahmen" aria-hidden="true">
                        <svg class="ueberlauf" viewBox="0 0 144 352" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="fluss-farbe" x1="0" x2="1" y1="0" y2="0">
                                    <stop offset="0" stop-color="#177da8" stop-opacity=".65"/>
                                    <stop offset=".45" stop-color="#75d9f6" stop-opacity=".92"/>
                                    <stop offset=".7" stop-color="#b9efff" stop-opacity=".8"/>
                                    <stop offset="1" stop-color="#278ebd" stop-opacity=".55"/>
                                </linearGradient>
                                <clipPath id="fluss-schnitt" clipPathUnits="userSpaceOnUse">
                                    <rect id="fluss-fenster" x="-35" y="-15" width="214" height="0"/>
                                </clipPath>
                            </defs>
                            <g clip-path="url(#fluss-schnitt)">
                                <g class="fluss-links">
                                    <path class="fluss-form" d="M25 0 Q7 -7 0 2 C-10 10 -5 33 -7 54 S-12 93 -8 116 S-4 155 -8 184 S-12 226 -7 254 S-3 297 -9 325 Q-14 344 -22 351 Q-6 353 1 338 C8 320 2 296 5 272 S7 227 3 202 S8 154 4 131 S1 91 5 67 S0 29 7 11 Q10 4 25 3 Z"/>
                                    <path class="fluss-glanz" d="M4 3 C-8 22 1 48 -4 76 S0 133 -3 165 S-7 221 -1 256 S0 320 -11 348"/>
                                    <path class="fluss-glanz fein" d="M-1 22 Q-4 75 -5 118 T-5 210 T-4 305 L-12 345"/>
                                </g>
                                <g class="fluss-rechts" transform="translate(144 0) scale(-1 1)">
                                    <path class="fluss-form" d="M29 0 Q8 -8 0 2 C-7 13 -4 32 -9 62 S-6 108 -5 135 S-12 179 -8 207 S-3 255 -7 284 S-7 333 -23 351 Q-5 355 0 338 C7 315 2 294 5 270 S5 221 3 199 S7 150 3 120 S4 78 3 53 S1 15 9 7 Q15 3 29 3 Z"/>
                                    <path class="fluss-glanz" d="M4 4 C-6 25 0 52 -4 79 S-2 131 -3 165 S-7 221 -1 256 S0 320 -12 348"/>
                                    <path class="fluss-glanz fein" d="M-2 17 Q-5 60 -5 105 T-4 195 T-5 285 L-12 347"/>
                                </g>
                            </g>
                        </svg>
                        <div class="tank">
                            <div class="tank-wasser"><svg class="tank-welle" viewBox="0 0 200 20" preserveAspectRatio="none"><path d="M0 10 Q25 0 50 10 T100 10 T150 10 T200 10 V20 H0 Z"/></svg></div>
                            <div class="tank-marke"><span>Schnitt 130 L</span></div>
                        </div>
                        <div class="pfuetze"><span></span><span></span><span></span></div>
                        <div class="wasser-spritzer" aria-hidden="true">
                            <i></i><i></i><i></i><i></i><i></i><i></i>
                        </div>
                    </div>
                    <div class="ergebnis-text">
                        <p class="ergebnis-zahl"><span id="liter">0</span><span class="einheit">Liter pro Tag</span></p>
                        <p id="vergleich" class="vergleich"></p>
                        <p id="badewannen" class="badewannen"></p>
                    </div>
                </div>
            </div>
        </div>`;
}

const layouts = {
    hero: layoutHero,
    schmelze: layoutSchmelze,
    karst: layoutKarst,
    hoehle: layoutHoehle,
    schichten: layoutSchichten,
    gefahr: layoutGefahr,
    brunnen: layoutBrunnen,
    finale: layoutFinale
};

/* =========================================================
   3. SZENEN AUS DEM ARRAY RENDERN
   ========================================================= */

let str = "";
let navStr = "";
for (let i = 0; i < szenen.length; i++) {
    let s = szenen[i];
    str += `<section class="szene szene-${s.layout}" id="${s.id}" data-index="${i}" aria-label="${s.titel}">${layouts[s.layout](s)}</section>`;
    navStr += `<a href="#${s.id}" data-index="${i}"><span class="nav-strich"></span><span class="nav-name">${s.titel}</span></a>`;
}
story.innerHTML = str;
document.querySelector("#kapitel").innerHTML = navStr;

/* =========================================================
   4. SMOOTH SCROLL (Lenis) + GSAP
   ========================================================= */

let lenis = null;
if (!wenigBewegung) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (zeit) { lenis.raf(zeit * 1000); });
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
}
document.body.classList.add("gesperrt");

/* =========================================================
   5. AUDIO
   ========================================================= */

let tonAn = false;
let musik = null;
let musikSrc = "";
let szenenSound = null;
let aktuellerHoerKnopf = null;
const MUSIK_LAUT = 0.22;
const tonKnopf = document.querySelector("#ton");

function ausblenden(audio) {
    if (!audio) return;
    gsap.to(audio, {
        volume: 0, duration: 1.2, overwrite: true,
        onComplete: function () { audio.pause(); }
    });
}

function einblenden(audio, ziel) {
    audio.volume = 0;
    audio.play().catch(function () {});
    gsap.to(audio, { volume: ziel, duration: 1.6, overwrite: true });
}

function wechsleMusik(src) {
    if (src === musikSrc && musik && !musik.paused) return;
    musikSrc = src;
    ausblenden(musik);
    if (!tonAn) return;
    musik = new Audio(src);
    musik.loop = true;
    einblenden(musik, MUSIK_LAUT);
}

function stoppeSzenenSound() {
    ausblenden(szenenSound);
    szenenSound = null;
    if (aktuellerHoerKnopf) aktuellerHoerKnopf.classList.remove("spielt");
    aktuellerHoerKnopf = null;
}

function spieleSzenenSound(knopf) {
    stoppeSzenenSound();
    szenenSound = new Audio(knopf.dataset.src);
    szenenSound.loop = true;
    einblenden(szenenSound, parseFloat(knopf.dataset.vol));
    knopf.classList.add("spielt");
    aktuellerHoerKnopf = knopf;
}

function setzeTon(an) {
    tonAn = an;
    tonKnopf.classList.toggle("ton-aus", !an);
    if (an) {
        let s = szenen[aktiveSzene];
        musikSrc = "";
        wechsleMusik(s.audio.musik);
        let knopf = document.querySelectorAll(".szene")[aktiveSzene].querySelector(".hoer");
        if (knopf) spieleSzenenSound(knopf);
    } else {
        ausblenden(musik);
        stoppeSzenenSound();
    }
}

tonKnopf.addEventListener("click", function () { setzeTon(!tonAn); });

let hoerKnoepfe = document.querySelectorAll(".hoer");
for (let i = 0; i < hoerKnoepfe.length; i++) {
    hoerKnoepfe[i].addEventListener("click", function () {
        if (aktuellerHoerKnopf === this) stoppeSzenenSound();
        else spieleSzenenSound(this);
    });
}

/* =========================================================
   5b. SOUND-EFFEKTE (direkt im Browser erzeugt, keine Dateien)
   ========================================================= */

let audioCtx = null;

function ctxHolen() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
}

// Ein Ton mit Tonhöhe von -> bis
function ton(von, bis, dauer, laut, typ, verzoegerung) {
    if (!tonAn) return;
    let ac = ctxHolen();
    let t = ac.currentTime + (verzoegerung || 0);
    let osc = ac.createOscillator();
    let gain = ac.createGain();
    osc.type = typ || "sine";
    osc.frequency.setValueAtTime(von, t);
    osc.frequency.exponentialRampToValueAtTime(bis, t + dauer);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(laut, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t);
    osc.stop(t + dauer + 0.05);
}

// Rauschen durch einen Filter = Wusch-Geräusch
function rauschen(dauer, laut, von, bis) {
    if (!tonAn) return;
    let ac = ctxHolen();
    let t = ac.currentTime;
    let puffer = ac.createBuffer(1, Math.floor(ac.sampleRate * dauer), ac.sampleRate);
    let daten = puffer.getChannelData(0);
    for (let i = 0; i < daten.length; i++) daten[i] = Math.random() * 2 - 1;
    let quelle = ac.createBufferSource();
    quelle.buffer = puffer;
    let filter = ac.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(von, t);
    filter.frequency.exponentialRampToValueAtTime(bis, t + dauer);
    let gain = ac.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(laut, t + dauer * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    quelle.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    quelle.start(t);
}

const sfx = {
    plop: function () { ton(950, 170, 0.13, 0.22); },
    hover: function () { ton(2600, 2300, 0.03, 0.02, "triangle"); },
    tick: function (anteil) { ton(1400 + anteil * 1600, 1300 + anteil * 1600, 0.028, 0.045, "triangle"); },
    ding: function () { ton(1318, 1318, 0.6, 0.07); ton(1976, 1976, 0.5, 0.035, "sine", 0.06); },
    ping: function () { ton(1568, 1568, 0.4, 0.06); ton(2350, 2350, 0.3, 0.02, "sine", 0.04); },
    flip: function () { rauschen(0.4, 0.07, 500, 2600); ton(700, 300, 0.18, 0.12, "sine", 0.18); },
    whoosh: function () { rauschen(0.7, 0.05, 220, 1400); },
    wum: function () { ton(140, 42, 0.9, 0.35); rauschen(0.9, 0.04, 120, 400); },
    blubb: function (i) { ton(620 - i * 70, 220 - i * 20, 0.16, 0.16); }
};

// Klick auf alles Klickbare
document.addEventListener("click", function (e) {
    if (e.target.closest(".karte")) return;
    if (e.target.closest("button, a, .messer-leiste")) sfx.plop();
});

// Leiser Ton beim Drüberfahren
document.addEventListener("pointerover", function (e) {
    let el = e.target.closest("button, a, .karte");
    if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
    sfx.hover();
});

/* =========================================================
   6. ATMOSPHÄRE: EIN CANVAS FÜR SCHNEE, STAUB, BLASEN …
   ========================================================= */

const canvas = document.querySelector("#atmo");
const ctx = canvas.getContext("2d");
let teilchen = [];
let atmoModus = "schnee";
let atmoDeckkraft = { wert: 1 };

function canvasGroesse() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function neuesTeilchen(zufallsY) {
    return {
        x: Math.random() * window.innerWidth,
        y: zufallsY ? Math.random() * window.innerHeight : -10,
        r: 0.6 + Math.random() * 2.4,
        tempo: 0.2 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2
    };
}

for (let i = 0; i < 140; i++) teilchen.push(neuesTeilchen(true));

function zeichneAtmo(zeit) {
    let w = window.innerWidth;
    let h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = atmoDeckkraft.wert;

    for (let i = 0; i < teilchen.length; i++) {
        let t = teilchen[i];

        if (atmoModus === "schnee") {
            t.y += t.tempo * 1.2;
            t.x += Math.sin(zeit / 1400 + t.phase) * 0.4;
            ctx.fillStyle = "rgba(160, 190, 210, 0.75)";
        } else if (atmoModus === "glitzer") {
            t.y += t.tempo * 0.25;
            let funkeln = (Math.sin(zeit / 300 + t.phase) + 1) / 2;
            ctx.fillStyle = "rgba(255, 255, 255," + funkeln + ")";
        } else if (atmoModus === "staub") {
            t.y -= t.tempo * 0.15;
            t.x += Math.sin(zeit / 2000 + t.phase) * 0.2;
            ctx.fillStyle = "rgba(170, 215, 235, 0.35)";
        } else if (atmoModus === "blasen") {
            t.y -= t.tempo * 0.9;
            t.x += Math.sin(zeit / 600 + t.phase) * 0.3;
            ctx.strokeStyle = "rgba(120, 200, 230, 0.45)";
        }

        if (t.y > h + 10) { t.y = -10; t.x = Math.random() * w; }
        if (t.y < -10) { t.y = h + 10; t.x = Math.random() * w; }

        ctx.beginPath();
        ctx.arc(t.x, t.y, atmoModus === "blasen" ? t.r * 2 : t.r, 0, Math.PI * 2);
        if (atmoModus === "blasen") ctx.stroke();
        else ctx.fill();
    }
    requestAnimationFrame(zeichneAtmo);
}

if (!wenigBewegung) {
    canvasGroesse();
    window.addEventListener("resize", canvasGroesse);
    requestAnimationFrame(zeichneAtmo);
}

function setzeAtmo(modus) {
    gsap.to("#nebel", { opacity: modus === "nebel" ? 1 : 0, duration: 1.5 });
    if (modus === null || modus === "nebel") {
        gsap.to(atmoDeckkraft, { wert: 0, duration: 1 });
        return;
    }
    if (modus === atmoModus) {
        gsap.to(atmoDeckkraft, { wert: 1, duration: 1 });
        return;
    }
    gsap.to(atmoDeckkraft, {
        wert: 0, duration: 0.6, onComplete: function () {
            atmoModus = modus;
            gsap.to(atmoDeckkraft, { wert: 1, duration: 1 });
        }
    });
}

/* =========================================================
   7. ROTER FADEN: FARBEN, HÖHENMESSER, KAPITEL
   ========================================================= */

let aktiveSzene = 0;
const hoeheEl = document.querySelector("#hoehe");
const hoeheWert = { m: szenen[0].ort.hoehe };
const navLinks = document.querySelectorAll("#kapitel a");

function aktiviereSzene(i) {
    if (i !== aktiveSzene) sfx.whoosh();
    aktiveSzene = i;
    let s = szenen[i];

    gsap.to(document.documentElement, {
        "--bg": s.farben.hintergrund,
        "--text": s.farben.text,
        "--akzent": s.farben.akzent,
        duration: 1.2, ease: "power2.out", overwrite: "auto"
    });

    gsap.to(hoeheWert, {
        m: s.ort.hoehe, duration: 1.4, ease: "power3.out", overwrite: true,
        onUpdate: function () { hoeheEl.textContent = zahlFormat(Math.round(hoeheWert.m)); }
    });
    document.querySelector("#ort").textContent = s.ort.name;
    document.querySelector("#unterwegs").textContent = "unterwegs: " + s.unterwegs;
    if (i === szenen.length - 1) document.querySelector("#unterwegs").textContent = s.unterwegs;

    for (let n = 0; n < navLinks.length; n++) navLinks[n].classList.toggle("aktiv", n === i);

    setzeAtmo(s.atmosphaere);

    if (tonAn) {
        wechsleMusik(s.audio.musik);
        let knopf = document.querySelectorAll(".szene")[i].querySelector(".hoer");
        if (knopf && knopf !== aktuellerHoerKnopf) spieleSzenenSound(knopf);
    }

    // Lichtspiel unter Wasser
    let licht = document.querySelector("#licht");
    if (s.lichtspiel) {
        licht.style.display = "block";
        gsap.to(licht, { opacity: 1, duration: 1.5, overwrite: true });
    } else {
        gsap.to(licht, { opacity: 0, duration: 1, overwrite: true, onComplete: function () { licht.style.display = "none"; } });
    }
}

for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function (e) {
        e.preventDefault();
        let ziel = document.querySelector(this.getAttribute("href"));
        if (lenis) lenis.scrollTo(ziel, { duration: 2 });
        else ziel.scrollIntoView();
    });
}

// Wird erst NACH allen Szenen erstellt (siehe starteAnimationen), damit die Pins mitgezählt werden
let messerTween = null;

function baueMesser() {
    messerTween = gsap.to("#messer-tropfen", {
        top: "100%", ease: "none",
        scrollTrigger: { trigger: "#story", start: "top top", end: "bottom bottom", scrub: 0.5 }
    });
    gsap.to("#messer-fuellung", {
        height: "100%", ease: "none",
        scrollTrigger: { trigger: "#story", start: "top top", end: "bottom bottom", scrub: 0.5 }
    });

    // Kapitel-Markierungen auf der Bar
    let st = messerTween.scrollTrigger;
    let sektionen = document.querySelectorAll(".szene");
    let markenStr = "";
    for (let i = 1; i < sektionen.length; i++) {
        let pos = (sektionen[i].getBoundingClientRect().top + window.scrollY - st.start) / (st.end - st.start);
        markenStr += `<span class="messer-marke" style="top:${Math.min(100, pos * 100)}%"></span>`;
    }
    document.querySelector("#messer-marken").innerHTML = markenStr;
}

// Bar rechts: rauf- und runterwischen zum Scrollen
const leiste = document.querySelector(".messer-leiste");
let ziehen = false;

function scrolleZuLeiste(e) {
    let box = leiste.getBoundingClientRect();
    let anteil = gsap.utils.clamp(0, 1, (e.clientY - box.top) / box.height);
    let st = messerTween.scrollTrigger;
    let y = st.start + (st.end - st.start) * anteil;
    if (lenis) lenis.scrollTo(y, { lerp: 0.18 });
    else window.scrollTo(0, y);
}

leiste.addEventListener("pointerdown", function (e) {
    ziehen = true;
    leiste.setPointerCapture(e.pointerId);
    document.body.classList.add("ziehen");
    scrolleZuLeiste(e);
});
leiste.addEventListener("pointermove", function (e) {
    if (ziehen) scrolleZuLeiste(e);
});
leiste.addEventListener("pointerup", function () {
    ziehen = false;
    document.body.classList.remove("ziehen");
});

/* =========================================================
   8. ANIMATIONEN PRO SZENE
   ========================================================= */

function zaehlerAnimieren(el, trigger, start) {
    let ziel = parseFloat(el.dataset.ziel);
    let obj = { n: 0 };
    let letzterWert = 0;
    let letzterTick = 0;
    gsap.to(obj, {
        n: ziel, duration: 2, ease: "power2.out",
        scrollTrigger: { trigger: trigger || el, start: start || "top 85%", toggleActions: "play none none reverse" },
        onUpdate: function () {
            let wert = Math.round(obj.n);
            el.textContent = zahlFormat(wert);
            let jetzt = performance.now();
            if (wert !== letzterWert && jetzt - letzterTick > 45) {
                sfx.tick(obj.n / ziel);
                letzterTick = jetzt;
            }
            letzterWert = wert;
        },
        onComplete: function () { sfx.ding(); }
    });
}

function animiereHero(sek) {
    gsap.set(".hero-flocke", { scale: 0, rotation: -90, opacity: 0 });
    gsap.set(".hero-text", { opacity: 0, y: 40 });

    let tl = gsap.timeline({
        scrollTrigger: { trigger: sek, start: "top top", end: "+=170%", scrub: 1, pin: sek.querySelector(".pin") }
    });
    tl.to(".scroll-hinweis", { opacity: 0, duration: 0.1 }, 0)
      .to(".hero-titel", { yPercent: -120, scale: 0.85, opacity: 0, duration: 0.5 }, 0)
      .to(".hero-unter", { y: -120, opacity: 0, duration: 0.4 }, 0)
      .to(".berg-hinten", { y: 60, scale: 1.05, transformOrigin: "50% 100%", duration: 1 }, 0)
      .to(".berg-mitte", { y: 140, scale: 1.6, transformOrigin: "52% 45%", duration: 1 }, 0)
      .to(".berg-vorne", { y: 340, duration: 1 }, 0)
      .to(".hero-flocke", { scale: 1, rotation: 0, opacity: 1, duration: 0.5, ease: "power2.out" }, 0.3)
      .call(sfx.ping, null, 0.35)
      .to(".hero-text", { opacity: 1, y: 0, duration: 0.3 }, 0.6);
}

function animiereSchmelze(sek) {
    let grad = { wert: -12 };
    let tl = gsap.timeline({
        scrollTrigger: { trigger: sek, start: "top top", end: "+=180%", scrub: 1, pin: sek.querySelector(".pin") }
    });
    tl.call(sfx.plop, null, 0.65)
      .from(sek.querySelector(".schmelze-text"), { x: 80, opacity: 0, duration: 0.3 }, 0)
      .fromTo(sek.querySelector(".sonne"), { scale: 0.3, opacity: 0.2 }, { scale: 1.7, opacity: 1, duration: 1 }, 0)
      .to(sek.querySelectorAll(".schmelz-flocke g"), { scale: 0.15, transformOrigin: "50% 50%", opacity: 0, stagger: 0.05, duration: 0.5 }, 0.2)
      .to(sek.querySelector(".schmelz-flocke"), { rotation: 140, duration: 0.8 }, 0.1)
      .fromTo(sek.querySelector(".schmelz-tropfen"), { scale: 0, y: -60 }, { scale: 1, y: 0, duration: 0.4, ease: "back.out(2)" }, 0.6)
      .to(grad, {
          wert: 4, duration: 0.9, onUpdate: function () {
              let g = Math.round(grad.wert);
              sek.querySelector("#grad").textContent = g < 0 ? "−" + Math.abs(g) : "+" + g;
          }
      }, 0.1);
}

function animiereKarst(sek) {
    let woerter = new SplitText(sek.querySelector(".split-woerter"), { type: "words" });
    gsap.set(sek.querySelectorAll(".riss"), { drawSVG: "0%" });
    gsap.set(sek.querySelectorAll(".doline, .karst-tropfen"), { opacity: 0 });

    let tl = gsap.timeline({
        scrollTrigger: { trigger: sek, start: "top top", end: "+=220%", scrub: 1, pin: sek.querySelector(".pin") }
    });
    tl.fromTo(sek.querySelector(".doline"), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.25 }, 0)
      .to(sek.querySelector(".karst-tropfen"), { opacity: 1, duration: 0.1 }, 0.1)
      .call(sfx.plop, null, 0.1)
      .from(woerter.words, { opacity: 0.12, stagger: 0.04, duration: 0.2 }, 0)
      .to(sek.querySelector(".riss-haupt"), { drawSVG: "100%", duration: 1.6, ease: "none" }, 0)
      .to(sek.querySelectorAll(".riss:not(.riss-haupt)"), { drawSVG: "100%", stagger: 0.3, duration: 0.5 }, 0.3)
      .to(sek.querySelector(".karst-tropfen"), {
          motionPath: { path: "#riss-haupt", align: "#riss-haupt", alignOrigin: [0.5, 0.5] },
          duration: 1.6, ease: "none"
      }, 0)
      .from(sek.querySelectorAll(".karst-fakten .fakt"), { y: 40, opacity: 0, stagger: 0.3, duration: 0.4 }, 0.5);

    if (sek.querySelector(".karst-bild")) {
        tl.from(sek.querySelector(".karst-bild"), { rotation: 12, y: 200, opacity: 0, duration: 0.6 }, 0.9);
    }
}

function animiereHoehle(sek) {
    let track = sek.querySelector(".hoehle-track");
    let pin = sek.querySelector(".pin");

    function weite() { return track.scrollWidth - window.innerWidth; }

    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: sek, start: "top top", end: function () { return "+=" + weite() * 1.3; },
            scrub: 1, pin: pin, invalidateOnRefresh: true
        }
    });
    tl.to({}, { duration: 0.2 })
      .to(track, { x: function () { return -weite(); }, ease: "none", duration: 1 }, 0.2)
      .to(sek.querySelector(".hoehle-welt"), { xPercent: -25, ease: "none", duration: 1.2 }, 0)
      .to({}, { duration: 0.1 });

    let karten = sek.querySelectorAll(".hoehle-karte");
    for (let i = 0; i < karten.length; i++) {
        gsap.from(karten[i], {
            rotationY: -50, y: 60, opacity: 0,
            scrollTrigger: { trigger: karten[i], containerAnimation: tl, start: "left 95%", end: "left 55%", scrub: true }
        });
    }

    // Taschenlampe folgt Maus / Finger
    let lampe = sek.querySelector(".lampe");
    function bewegeLampe(x, y) {
        gsap.to(lampe, { "--x": x + "px", "--y": y + "px", duration: 0.6, ease: "power3.out" });
    }
    pin.addEventListener("pointermove", function (e) { bewegeLampe(e.clientX, e.clientY); });
    bewegeLampe(window.innerWidth * 0.3, window.innerHeight * 0.5);
}

function animiereSchichten(sek) {
    let schichten = sek.querySelectorAll(".schicht");
    let labels = sek.querySelectorAll(".schicht-label");
    let tropfen = sek.querySelector(".stapel-tropfen");
    let abstand = window.innerWidth < 800 ? 38 : 96;

    let tl = gsap.timeline({
        scrollTrigger: { trigger: sek, start: "top top", end: "+=220%", scrub: 1, pin: sek.querySelector(".pin"), invalidateOnRefresh: true }
    });
    tl.from(sek.querySelector(".schichten-text"), { y: 60, opacity: 0, duration: 0.3 }, 0);
    for (let i = 0; i < 5; i++) tl.call(sfx.blubb, [i], 1.05 + i * 0.2);
    for (let i = 0; i < schichten.length; i++) {
        gsap.set(schichten[i], { y: i * 16 - 32 });
        tl.to(schichten[i], { y: (i - 2) * abstand, duration: 0.8, ease: "power2.inOut" }, 0.1);
    }
    tl.from(labels, { opacity: 0, x: -20, stagger: 0.08, duration: 0.3 }, 0.6)
      .fromTo(tropfen, { y: -3 * abstand, fill: "#7A5A3C", opacity: 0 }, { opacity: 1, duration: 0.1 }, 0.9)
      .to(tropfen, { y: 2 * abstand, fill: "#8BE0FF", duration: 1, ease: "none" }, 1);
}

function animiereGefahr(sek) {
    let stoffe = sek.querySelectorAll(".stoff");
    let tl = gsap.timeline({
        scrollTrigger: { trigger: sek, start: "top top", end: "+=240%", scrub: 1, pin: sek.querySelector(".pin"), invalidateOnRefresh: true }
    });
    tl.from(sek.querySelector(".gefahr-text"), { y: 60, opacity: 0, duration: 0.3 }, 0);

    for (let i = 0; i < stoffe.length; i++) {
        let winkel = (i / stoffe.length) * Math.PI * 2 - Math.PI / 2;
        let nah = window.innerWidth < 800 ? 105 : 200;
        let weit = Math.max(window.innerWidth, window.innerHeight) * 1.2;
        let ring = Math.min(window.innerWidth, window.innerHeight) * 0.36;
        gsap.set(stoffe[i], { x: Math.cos(winkel) * weit, y: Math.sin(winkel) * weit, xPercent: -50, yPercent: -50, opacity: 0 });
        tl.to(stoffe[i], { x: Math.cos(winkel) * nah, y: Math.sin(winkel) * nah * 0.8, opacity: 1, duration: 0.8, ease: "power1.inOut" }, 0.35 + i * 0.06)
          .to(stoffe[i], { x: Math.cos(winkel) * (ring + 160), y: Math.sin(winkel) * (ring + 80), opacity: 0, scale: 0.8, duration: 0.6, ease: "power2.in" }, 1.4);
    }
    tl.to(sek.querySelector(".gefahr-tropfen path"), { fill: "#8C7A45", duration: 0.6 }, 0.5)
      .to(sek.querySelector(".gefahr-glut"), { opacity: 1, duration: 0.8 }, 0.3)
      .fromTo(sek.querySelector(".schutz"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "power2.out" }, 1.4)
      .call(sfx.wum, null, 1.4)
      .call(sfx.whoosh, null, 0.4)
      .to(sek.querySelector(".gefahr-tropfen path"), { fill: "#8BE0FF", duration: 0.5 }, 1.6)
      .to(sek.querySelector(".gefahr-glut"), { opacity: 0.2, duration: 0.5 }, 1.6)
      .from(sek.querySelectorAll(".gefahr-fakten .fakt"), { y: 40, opacity: 0, stagger: 0.2, duration: 0.4 }, 1.8)
      .to({}, { duration: 0.3 });
}

function animiereBrunnen(sek) {
    let svg = sek.querySelector(".rohr");
    let hinten = sek.querySelector(".rohr-hinten");
    let licht = sek.querySelector(".rohr-licht");
    let tropfen = sek.querySelector(".rohr-tropfen");
    let fortschritt = { p: 0 };

    // Rohr in echten Pixeln bauen, damit Linie und Punkt genau übereinander liegen
    function baueRohr() {
        let W = sek.offsetWidth;
        let H = sek.offsetHeight;
        let w = W / 1000;
        let h = H / 2000;
        let d = "M" + 500 * w + " 0 " +
            "C" + 500 * w + " " + 220 * h + " " + 140 * w + " " + 260 * h + " " + 170 * w + " " + 520 * h + " " +
            "S" + 860 * w + " " + 760 * h + " " + 830 * w + " " + 1020 * h + " " +
            "S" + 140 * w + " " + 1290 * h + " " + 190 * w + " " + 1560 * h + " " +
            "S" + 520 * w + " " + 1820 * h + " " + 500 * w + " " + 2000 * h;
        svg.setAttribute("viewBox", "0 0 " + W + " " + H);
        hinten.setAttribute("d", d);
        licht.setAttribute("d", d);
        let laenge = licht.getTotalLength();
        licht.style.strokeDasharray = laenge;

        // Länge auf der Leitung bei einer bestimmten Höhe suchen
        function laengeBeiY(zielY) {
            let von = 0;
            let bis = laenge;
            for (let n = 0; n < 30; n++) {
                let mitte = (von + bis) / 2;
                if (licht.getPointAtLength(mitte).y < zielY) von = mitte;
                else bis = mitte;
            }
            return von;
        }

        // Stationen
        let stationen = sek.querySelectorAll(".rohr-station");
        for (let i = 0; i < stationen.length; i++) {
            let l = laengeBeiY(parseFloat(stationen[i].dataset.y) * H);
            let pt = licht.getPointAtLength(l);
            stationen[i].dataset.bei = l / laenge;
            gsap.set(stationen[i], { x: pt.x, y: pt.y });

            // Richtung der Leitung -> Text auf die freie Seite (90° gedreht)
            let a = licht.getPointAtLength(Math.max(0, l - 20));
            let b = licht.getPointAtLength(Math.min(laenge, l + 20));
            let tx = b.x - a.x;
            let ty = b.y - a.y;
            let len = Math.hypot(tx, ty) || 1;
            let nx = ty / len;
            let ny = -tx / len;
            let text = stationen[i].querySelector("p");
            text.style.left = nx * 34 + "px";
            text.style.top = ny * 34 + "px";
            let verschiebX = nx < -0.3 ? "-100%" : "0%";
            let verschiebY = ny < -0.3 ? "-100%" : (ny > 0.3 ? "0%" : "-50%");
            text.style.transform = "translate(" + verschiebX + ", " + verschiebY + ")";
            text.style.textAlign = nx < -0.3 ? "right" : "left";
        }

        // Textblöcke neben die Bögen der Leitung setzen
        let bloecke = [[".brunnen-a", 0.26], [".brunnen-b", 0.51], [".brunnen-d", 0.78]];
        let abstand = Math.max(140, W * 0.09);
        for (let i = 0; i < bloecke.length; i++) {
            let el = sek.querySelector(bloecke[i][0]);
            if (!el) continue;
            if (W < 800) { el.style.top = ""; el.style.left = ""; continue; }

            let hoehe = el.offsetHeight;
            let breite = el.offsetWidth;
            let oben = bloecke[i][1] * H - hoehe / 2;
            let mitteX = licht.getPointAtLength(laengeBeiY(bloecke[i][1] * H)).x;
            let rohrLinks = mitteX < W / 2;
            let grenze = rohrLinks ? 0 : W;

            for (let n = 0; n <= 6; n++) {
                let x = licht.getPointAtLength(laengeBeiY(oben + (hoehe * n) / 6)).x;
                grenze = rohrLinks ? Math.max(grenze, x) : Math.min(grenze, x);
            }
            let links = rohrLinks ? grenze + abstand : grenze - abstand - breite;
            links = gsap.utils.clamp(80, W - breite - 180, links);
            el.style.top = oben + "px";
            el.style.left = links + "px";
        }
        zeichneRohr();
    }

    function zeichneRohr() {
        let laenge = licht.getTotalLength();
        let punkt = licht.getPointAtLength(laenge * fortschritt.p);
        licht.style.strokeDashoffset = laenge * (1 - fortschritt.p);
        gsap.set(tropfen, { x: punkt.x, y: punkt.y });

        let stationen = sek.querySelectorAll(".rohr-station");
        for (let i = 0; i < stationen.length; i++) {
            let an = fortschritt.p >= parseFloat(stationen[i].dataset.bei);
            if (an && !stationen[i].classList.contains("an")) sfx.ping();
            stationen[i].classList.toggle("an", an);
        }
    }

    baueRohr();
    ScrollTrigger.addEventListener("refresh", baueRohr);

    gsap.to(fortschritt, {
        p: 1, ease: "none", onUpdate: zeichneRohr,
        scrollTrigger: { trigger: sek, start: "top 40%", end: "bottom 70%", scrub: 1 }
    });

    let bloecke = sek.querySelectorAll(".brunnen-block");
    for (let i = 0; i < bloecke.length; i++) {
        gsap.from(bloecke[i], {
            x: i % 2 === 0 ? -100 : 100, opacity: 0, filter: "blur(12px)",
            scrollTrigger: { trigger: bloecke[i], start: "top 85%", end: "top 45%", scrub: 1 }
        });
    }

    let ringTl = gsap.timeline({ scrollTrigger: { trigger: sek.querySelector(".ring"), start: "top 75%", toggleActions: "play none none reverse" } });
    ringTl.fromTo(sek.querySelector(".ring-a"), { drawSVG: "0% 0%" }, { drawSVG: "0% 79%", duration: 1.6, ease: "power2.out" })
          .fromTo(sek.querySelector(".ring-b"), { drawSVG: "79% 79%" }, { drawSVG: "79.6% 100%", duration: 0.8, ease: "power2.out" }, 1);
}

function animiereFinale(sek) {
    gsap.set(sek.querySelector(".strahl"), { scaleY: 0, transformOrigin: "50% 0%" });
    gsap.set(sek.querySelector(".wasser"), { y: 260 });

    let tl = gsap.timeline({
        scrollTrigger: { trigger: sek, start: "top top", end: "+=160%", scrub: 1, pin: sek.querySelector(".pin") }
    });
    tl.from(sek.querySelector(".glas"), { y: 120, opacity: 0, duration: 0.3 }, 0)
      .from(sek.querySelector(".finale-text"), { y: 60, opacity: 0, duration: 0.3 }, 0.1)
      .to(sek.querySelector(".strahl"), { scaleY: 1, duration: 0.2 }, 0.3)
      .call(sfx.plop, null, 0.4)
      .to(sek.querySelector(".wasser"), { y: 40, duration: 1, ease: "power1.inOut" }, 0.45)
      .to(sek.querySelector(".strahl"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.2 }, 1.4);

    let karten = sek.querySelectorAll(".finale-karte");
    gsap.from(karten, {
        y: 160, rotationX: -40, opacity: 0, stagger: 0.15, transformOrigin: "50% 100%",
        scrollTrigger: { trigger: sek.querySelector(".versprechen"), start: "top 80%", end: "top 30%", scrub: 1 }
    });

    let zeichen = new SplitText(sek.querySelector(".schluss"), { type: "words,chars" });
    gsap.from(zeichen.chars, {
        opacity: 0, yPercent: 60, stagger: 0.02,
        scrollTrigger: { trigger: sek.querySelector(".schluss"), start: "top 85%", end: "top 35%", scrub: 1 }
    });
}

/* =========================================================
   FUSSZEILE: HÖHENPROFIL DER REISE
   ========================================================= */

const profil = document.querySelector("#profil");
let profilStr = `<svg class="profil-linie" aria-hidden="true"><path class="profil-flaeche"/><path class="profil-pfad"/></svg>`;
for (let i = 0; i < szenen.length; i++) {
    let s = szenen[i];
    profilStr += `
        <a class="station" href="#${s.id}" style="--x:${i / (szenen.length - 1)}; --y:${1 - s.ort.hoehe / 3000}">
            <span class="station-punkt"></span>
            <span class="station-text"><strong>${s.ort.name}</strong>${zahlFormat(s.ort.hoehe)} m</span>
        </a>`;
}
profil.innerHTML = profilStr;

function baueProfil() {
    let w = profil.offsetWidth;
    let h = profil.offsetHeight;
    let d = "";
    for (let i = 0; i < szenen.length; i++) {
        let x = (i / (szenen.length - 1)) * w;
        let y = (1 - szenen[i].ort.hoehe / 3000) * h;
        d += (i === 0 ? "M" : " L") + x + " " + y;
    }
    let svg = profil.querySelector(".profil-linie");
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    profil.querySelector(".profil-pfad").setAttribute("d", d);
    profil.querySelector(".profil-flaeche").setAttribute("d", d + " L" + w + " " + h + " L0 " + h + " Z");
}
baueProfil();
window.addEventListener("resize", baueProfil);

let stationen = profil.querySelectorAll(".station");
for (let i = 0; i < stationen.length; i++) {
    stationen[i].addEventListener("click", function (e) {
        e.preventDefault();
        let ziel = document.querySelector(this.getAttribute("href"));
        if (lenis) lenis.scrollTo(ziel, { duration: 3 });
        else ziel.scrollIntoView();
    });
}

document.querySelector("#nach-oben").addEventListener("click", function () {
    sfx.whoosh();
    if (lenis) lenis.scrollTo(0, { duration: 3.5 });
    else window.scrollTo(0, 0);
});

function animiereFuss() {
    let tl = gsap.timeline({ scrollTrigger: { trigger: "#fuss", start: "top 75%", toggleActions: "play none none reverse" } });
    tl.from(".fuss-titel, .fuss-intro", { y: 40, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" })
      .fromTo(".profil-pfad", { drawSVG: "0%" }, { drawSVG: "100%", duration: 2.2, ease: "power2.inOut" }, 0.2)
      .from(".profil-flaeche", { opacity: 0, duration: 1.5 }, 0.8)
      .from(".station", { opacity: 0, scale: 0.6, stagger: 0.22, duration: 0.6, ease: "back.out(2)" }, 0.3)
      .from(".fuss-unten > *", { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out" }, 1.2);
}

/* =========================================================
   WASSERRECHNER
   ========================================================= */

function starteRechner() {
    let rechner = szenen[szenen.length - 1].rechner;
    let feld = document.querySelector(".rechner");
    if (!rechner || !feld) return;

    let regler = feld.querySelectorAll("input");
    let literEl = document.querySelector("#liter");
    let anzeige = { liter: 0 };
    let letzterTick = 0;
    let warUeber = false;
    let ueberlaufTl = null;
    const rahmen = feld.querySelector(".tank-rahmen");
    const fluss = feld.querySelector("#fluss-fenster");
    const pfuetze = feld.querySelector(".pfuetze");
    const spritzer = feld.querySelector(".wasser-spritzer");

    function animiereUeberlauf(ueber, ueberschuss) {
        const staerke = Math.min(1, Math.max(0, ueberschuss / 150));
        if (ueber) {
            rahmen.style.setProperty("--fluss-breite", 0.65 + staerke * 0.45);
            rahmen.style.setProperty("--fluss-tempo", (1.25 - staerke * 0.65) + "s");
        }
        if (ueber === warUeber) {
            if (ueber && (!ueberlaufTl || !ueberlaufTl.isActive())) {
                gsap.to(pfuetze, { scaleX: 1 + staerke * 0.65, duration: 0.65, overwrite: "auto" });
            }
            return;
        }

        if (ueberlaufTl) ueberlaufTl.kill();
        gsap.killTweensOf(pfuetze);
        gsap.killTweensOf(spritzer);
        ueberlaufTl = gsap.timeline();

        if (ueber) {
            // Erst den Rand erreichen, dann dem Wasser beim Fallen folgen.
            gsap.set(fluss, { attr: { y: -15, height: 0 } });
            rahmen.classList.add("laeuft-ueber");
            ueberlaufTl.to(fluss, { attr: { height: 380 }, duration: 0.78, ease: "power2.in" }, 0.48)
                .call(function () { rauschen(1.2, 0.07, 900, 300); sfx.plop(); }, null, 0.55)
                .to(pfuetze, { opacity: 1, scaleX: 1 + staerke * 0.65, scaleY: 1, duration: 1.05, ease: "power2.out" }, 1.12)
                .to(spritzer, { opacity: 1, duration: 0.25 }, 1.18);
        } else {
            // Das Wasser am Rand versiegt zuerst, der Rest fällt weiter nach unten.
            ueberlaufTl.to(fluss, { attr: { y: 365, height: 0 }, duration: 0.65, ease: "power2.in" }, 0)
                .to(spritzer, { opacity: 0, duration: 0.25 }, 0.55)
                .to(pfuetze, { opacity: 0, scaleX: 0.35, scaleY: 0.5, duration: 1.25, ease: "power2.inOut" }, 0.75)
                .call(function () { rahmen.classList.remove("laeuft-ueber"); }, null, 2);
        }
        warUeber = ueber;
    }

    function rechne() {
        let summe = 5;
        for (let i = 0; i < regler.length; i++) {
            let r = rechner[i];
            let wert = parseFloat(regler[i].value);
            summe += r.proWoche ? (wert * r.liter) / 7 : wert * r.liter;

            let anteil = (wert - r.min) / (r.max - r.min);
            regler[i].style.setProperty("--wert", anteil * 100 + "%");
            regler[i].parentElement.querySelector("b").textContent = wert;
        }
        summe = Math.round(summe);

        gsap.to(anzeige, {
            liter: summe, duration: 0.6, ease: "power2.out", overwrite: true,
            onUpdate: function () { literEl.textContent = Math.round(anzeige.liter); }
        });
        let max = 260;
        let ueber = summe > max;
        gsap.to(".tank-wasser", { height: Math.min(100, (summe / max) * 100) + "%", duration: 0.8, ease: "power2.out", overwrite: true });
        document.querySelector(".tank-marke").style.bottom = (130 / max) * 100 + "%";

        animiereUeberlauf(ueber, summe - max);

        let text = "";
        if (summe < 110) text = "Sparsam! Du liegst unter dem österreichischen Schnitt von 130 Litern.";
        else if (summe <= 150) text = "Ziemlich genau der österreichische Schnitt von 130 Litern.";
        else if (!ueber) text = "Mehr als der österreichische Schnitt von 130 Litern. Schon kürzer duschen macht viel aus.";
        else text = "Der Tank läuft über! Das ist mehr als doppelt so viel wie der Schnitt von 130 Litern.";
        document.querySelector("#vergleich").textContent = text;
        document.querySelector("#badewannen").textContent =
            "Aufs Jahr gerechnet sind das " + zahlFormat(summe * 365) + " Liter – etwa " + zahlFormat(Math.round((summe * 365) / 140)) + " volle Badewannen.";
    }

    for (let i = 0; i < regler.length; i++) {
        regler[i].addEventListener("input", function () {
            let jetzt = performance.now();
            if (jetzt - letzterTick > 40) {
                let r = rechner[i];
                sfx.tick((this.value - r.min) / (r.max - r.min));
                letzterTick = jetzt;
            }
            rechne();
        });
    }
    rechne();

    gsap.from(feld.querySelectorAll(".regler"), {
        x: -40, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: feld, start: "top 70%", toggleActions: "play none none reverse" }
    });
    gsap.from(".rechner-ergebnis", {
        y: 60, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: feld, start: "top 70%", toggleActions: "play none none reverse" }
    });
}

/* =========================================================
   EIGENER MAUSZEIGER MIT WELLENRINGEN
   ========================================================= */

function lichtGroesse() {
    let svg = document.querySelector("#licht svg");
    let faktor = Math.max(window.innerWidth / 480, window.innerHeight / 270) * 1.12;
    svg.style.transform = "scale(" + faktor + ")";
}
lichtGroesse();
window.addEventListener("resize", lichtGroesse);

function starteZeiger() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("eigener-zeiger");

    let zeiger = document.querySelector("#zeiger");
    let wellen = document.querySelector("#wellen");
    let letzteX = 0;
    let letzteY = 0;
    let letzteZeit = 0;

    function welle(x, y, gross) {
        let w = document.createElement("span");
        w.className = "welle";
        w.style.left = x + "px";
        w.style.top = y + "px";
        wellen.appendChild(w);
        gsap.fromTo(w, { scale: 0.2, opacity: gross ? 0.9 : 0.5 }, {
            scale: gross ? 3 : 1.5, opacity: 0, duration: gross ? 1.1 : 1.3, ease: "power2.out",
            onComplete: function () { w.remove(); }
        });
    }

    window.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        gsap.set(zeiger, { x: e.clientX, y: e.clientY, opacity: 1 });
        let abstand = Math.hypot(e.clientX - letzteX, e.clientY - letzteY);
        let jetzt = performance.now();
        if (abstand > 60 && jetzt - letzteZeit > 90) {
            welle(e.clientX, e.clientY, false);
            letzteX = e.clientX;
            letzteY = e.clientY;
            letzteZeit = jetzt;
        }
        let ziel = e.target.closest("a, button, input, .karte, .messer-leiste");
        zeiger.classList.toggle("aktiv", !!ziel);
    });
    window.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse") return;
        welle(e.clientX, e.clientY, true);
        gsap.to(zeiger, { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 });
    });
    document.addEventListener("mouseleave", function () { gsap.to(zeiger, { opacity: 0, duration: 0.2 }); });
}

/* =========================================================
   TITEL WIE UNTER WASSER
   ========================================================= */

function starteUnterwasserTitel() {
    let turb = document.querySelector("#uw-turb");
    let disp = document.querySelector("#uw-disp");
    let werte = { staerke: 0 };
    let aktiv = null;

    gsap.ticker.add(function (zeit) {
        if (werte.staerke < 0.1) return;
        let fx = 0.012 + Math.sin(zeit * 1.3) * 0.004;
        let fy = 0.03 + Math.cos(zeit * 1.1) * 0.008;
        turb.setAttribute("baseFrequency", fx + " " + fy);
        disp.setAttribute("scale", werte.staerke);
    });

    let titel = document.querySelectorAll(".hero-titel, .szene-titel, .block-titel, .rechner-titel, .versprechen h3, .fuss-titel");
    for (let i = 0; i < titel.length; i++) {
        titel[i].addEventListener("mouseenter", function () {
            if (aktiv && aktiv !== this) aktiv.style.filter = "";
            aktiv = this;
            this.style.filter = "url(#unterwasser)";
            gsap.to(werte, { staerke: 16, duration: 0.5, ease: "power2.out", overwrite: true });
            ton(500, 260, 0.35, 0.06);
        });
        titel[i].addEventListener("mouseleave", function () {
            let el = this;
            gsap.to(werte, {
                staerke: 0, duration: 1.2, ease: "power2.out", overwrite: true,
                onUpdate: function () { disp.setAttribute("scale", werte.staerke); },
                onComplete: function () { if (aktiv === el) { el.style.filter = ""; aktiv = null; } }
            });
        });
    }
}

const animationen = {
    hero: animiereHero,
    schmelze: animiereSchmelze,
    karst: animiereKarst,
    hoehle: animiereHoehle,
    schichten: animiereSchichten,
    gefahr: animiereGefahr,
    brunnen: animiereBrunnen,
    finale: animiereFinale
};

/* =========================================================
   9. ALLES VERBINDEN
   ========================================================= */

function starteAnimationen() {
    // Szenen neu holen, da sie per innerHTML erzeugt wurden
    let sektionen = document.querySelectorAll(".szene");

    for (let i = 0; i < sektionen.length; i++) {
        animationen[szenen[i].layout](sektionen[i]);

        let letzte = i === sektionen.length - 1;
        ScrollTrigger.create({
            trigger: sektionen[i],
            start: "top 55%",
            end: letzte ? "max" : "bottom 55%",
            onToggle: function (self) { if (self.isActive) aktiviereSzene(i); }
        });
    }

    animiereFuss();
    starteRechner();
    starteUnterwasserTitel();
    baueMesser();

    let zaehler = document.querySelectorAll(".zaehler");
    for (let i = 0; i < zaehler.length; i++) zaehlerAnimieren(zaehler[i]);

    // 3D-Neigung + Lichtreflex: Karte folgt der Maus
    let tiltKarten = document.querySelectorAll(".karte");
    for (let i = 0; i < tiltKarten.length; i++) {
        let karte = tiltKarten[i];
        let tilt = karte.querySelector(".karte-tilt");

        karte.addEventListener("pointermove", function (e) {
            if (e.pointerType !== "mouse") return;
            let box = karte.getBoundingClientRect();
            let px = (e.clientX - box.left) / box.width;
            let py = (e.clientY - box.top) / box.height;
            gsap.to(tilt, {
                rotationY: (px - 0.5) * 16,
                rotationX: -(py - 0.5) * 16,
                scale: 1.03,
                duration: 0.6, ease: "power3.out"
            });
            karte.style.setProperty("--gx", px * 100 + "%");
            karte.style.setProperty("--gx-hinten", (1 - px) * 100 + "%");
            karte.style.setProperty("--gy", py * 100 + "%");
            karte.classList.add("glaenzt");
        });

        karte.addEventListener("pointerleave", function () {
            gsap.to(tilt, { rotationY: 0, rotationX: 0, scale: 1, duration: 1.2, ease: "elastic.out(1, 0.5)" });
            karte.classList.remove("glaenzt");
        });
    }

    // Flip-Karten auch per Klick / Tastatur (Touch-Geräte)
    let karten = document.querySelectorAll(".karte");
    for (let i = 0; i < karten.length; i++) {
        karten[i].addEventListener("click", function () { this.classList.toggle("offen"); sfx.flip(); });
        karten[i].addEventListener("mouseenter", function () { sfx.flip(); });
        karten[i].addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.classList.toggle("offen"); }
        });
    }

    ScrollTrigger.refresh();
}

function heroIntro() {
    let buchstaben = new SplitText(".hero-titel", { type: "chars" });
    let tl = gsap.timeline();
    tl.from(".berg-hinten", { y: 120, opacity: 0, duration: 1.6, ease: "power3.out" }, 0)
      .from(".berg-mitte", { y: 200, duration: 1.8, ease: "power3.out" }, 0.1)
      .from(".berg-vorne", { y: 260, duration: 1.8, ease: "power3.out" }, 0.2)
      .from(buchstaben.chars, { yPercent: 110, opacity: 0, stagger: 0.04, duration: 1.1, ease: "power4.out" }, 0.5)
      .from(".hero-unter", { y: 20, opacity: 0, duration: 1 }, 1.1)
      .from(".scroll-hinweis", { opacity: 0, duration: 1 }, 1.6)
      .from("#messer, #kapitel, #ton", { opacity: 0, duration: 1 }, 1.6);
}

function starteStory(mitTon) {
    setzeTon(mitTon);
    let gate = document.querySelector("#gate");
    let tropfen = gate.querySelector(".gate-tropfen");
    let box = tropfen.getBoundingClientRect();
    let zielY = window.innerHeight * 0.62;
    let fallen = zielY - (box.top + box.height);
    let mitteX = box.left + box.width / 2;

    tropfen.style.animation = "none";
    let tl = gsap.timeline();
    tl.to(gate.querySelectorAll("h1, p, .gate-buttons"), { opacity: 0, y: -20, stagger: 0.05, duration: 0.4, ease: "power2.in" }, 0)
      .to(tropfen, { y: fallen, scaleY: 1.25, scaleX: 0.85, duration: 0.6, ease: "power2.in" }, 0.15)
      .call(function () {
          sfx.plop();
          rauschen(0.5, 0.05, 1800, 400);
          splash(mitteX, zielY);
      }, null, 0.75)
      .to(tropfen, { scaleY: 0.2, scaleX: 1.8, opacity: 0, duration: 0.25, ease: "power2.out" }, 0.75)
      .to(gate, {
          opacity: 0, duration: 0.9, ease: "power2.inOut",
          onComplete: function () { gate.remove(); }
      }, 1.25)
      .call(function () {
          document.body.classList.remove("gesperrt");
          if (lenis) lenis.start();
          heroIntro();
      }, null, 1.1);
}

// Spritzer: Ringe + kleine Tröpfchen
function splash(x, y) {
    let gate = document.querySelector("#gate");
    for (let i = 0; i < 3; i++) {
        let ring = document.createElement("span");
        ring.className = "splash-ring";
        ring.style.left = x + "px";
        ring.style.top = y + "px";
        gate.appendChild(ring);
        gsap.fromTo(ring, { scale: 0.1, opacity: 0.8 }, { scale: 6 + i * 3, opacity: 0, duration: 1.4 + i * 0.3, delay: i * 0.12, ease: "power2.out" });
    }
    for (let i = 0; i < 9; i++) {
        let t = document.createElement("span");
        t.className = "splash-tropfen";
        t.style.left = x + "px";
        t.style.top = y + "px";
        gate.appendChild(t);
        let winkel = -Math.PI / 2 + (i - 4) * 0.28;
        let weite = 60 + Math.random() * 90;
        gsap.to(t, { x: Math.cos(winkel) * weite, duration: 0.8, ease: "power1.out" });
        gsap.to(t, { y: Math.sin(winkel) * weite - 20, duration: 0.4, ease: "power2.out" });
        gsap.to(t, { y: 30, opacity: 0, duration: 0.45, delay: 0.4, ease: "power2.in" });
    }
}

/* =========================================================
   LADEANZEIGE
   ========================================================= */

let ladeSchritte = 0;
let ladeFertig = 0;
let ladeAnzeige = { p: 0 };
let ladeAbgeschlossen = false;

function ladeSchritt(versprechen) {
    ladeSchritte++;
    versprechen.then(function () {
        ladeFertig++;
        zeigeLadestand();
    });
}

function zeigeLadestand() {
    let ziel = ladeFertig / ladeSchritte;
    gsap.to(ladeAnzeige, {
        p: ziel, duration: 0.6, ease: "power2.out", overwrite: true,
        onUpdate: function () {
            document.querySelector("#lader-prozent").textContent = Math.round(ladeAnzeige.p * 100);
            gsap.set(".lader-wasser", { attr: { y: 100 - ladeAnzeige.p * 100 } });
        },
        onComplete: function () { if (ladeAnzeige.p >= 1) ladenFertig(); }
    });
}

function audioGeladen(src) {
    return new Promise(function (fertig) {
        let a = new Audio();
        a.preload = "auto";
        a.addEventListener("canplaythrough", fertig, { once: true });
        a.addEventListener("error", fertig, { once: true });
        a.src = src;
        setTimeout(fertig, 6000);
    });
}

function ladenFertig() {
    if (ladeAbgeschlossen) return;
    ladeAbgeschlossen = true;
    let tl = gsap.timeline();
    tl.to(".lader-zahl", { opacity: 0, y: -10, duration: 0.4 })
      .to(".lader-tropfen", { scale: 0.45, y: -window.innerHeight * 0.13, duration: 0.8, ease: "power3.inOut" }, 0.1)
      .to("#lader", { opacity: 0, duration: 0.5, onComplete: function () { document.querySelector("#lader").remove(); } }, 0.75)
      .from(".gate-inner > *", { opacity: 0, y: 20, stagger: 0.1, duration: 0.8, ease: "power3.out" }, 0.8);
}

ladeSchritt(document.fonts.ready.then(function () {
    starteAnimationen();
    aktiviereSzene(0);
    starteZeiger();
}));
ladeSchritt(new Promise(function (fertig) {
    if (document.readyState === "complete") fertig();
    else window.addEventListener("load", fertig);
}));
ladeSchritt(audioGeladen("assets/audio/musik/oben.mp3"));
ladeSchritt(audioGeladen("assets/audio/sounds/wind.mp3"));
ladeSchritt(new Promise(function (fertig) { setTimeout(fertig, 900); }));

document.querySelector("#mit-ton").addEventListener("click", function () { starteStory(true); });
document.querySelector("#ohne-ton").addEventListener("click", function () { starteStory(false); });
