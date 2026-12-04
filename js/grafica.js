/*
 * FUGA A VARENNES — grafica disegnata in SVG (sfondi e mappa del rombo)
 * Nessuna immagine esterna: tutto è generato dal codice.
 */

const CIELI = {
  notte:    ["#0b1430", "#1d2b4d", "#e8e4c9"],
  sera:     ["#2e2f55", "#7a5d78", "#f2e6c8"],
  alba:     ["#7d8fb3", "#f1c89a", "#fff4d6"],
  giorno:   ["#8fb8d8", "#e6e2cf", "#fffbe8"],
  tramonto: ["#4f3466", "#ee8a4a", "#ffd9a0"],
};

// colore delle sagome in base all'ora
function tinta(ora) {
  return { notte: "#05080f", sera: "#1d1626", alba: "#3a3040", giorno: "#4a4236", tramonto: "#2a1a24" }[ora] || "#333";
}

function rnd(seed) { // generatore pseudo-casuale ripetibile
  let x = seed;
  return () => (x = (x * 9301 + 49297) % 233280) / 233280;
}

function alberi(n, y0, h, col, seed, xmin = 0, xmax = 1000) {
  const r = rnd(seed); let g = "";
  for (let i = 0; i < n; i++) {
    const x = xmin + r() * (xmax - xmin), hh = h * (0.6 + r() * 0.6);
    g += `<rect x="${x - 3}" y="${y0 - hh * 0.25}" width="6" height="${hh * 0.25}" fill="${col}"/>`;
    g += `<ellipse cx="${x}" cy="${y0 - hh * 0.55}" rx="${hh * 0.28}" ry="${hh * 0.45}" fill="${col}"/>`;
  }
  return g;
}

function pioppi(y0, col) { // filare di pioppi lungo la strada
  let g = "";
  for (let i = 0; i < 9; i++) {
    const s = 1 - i * 0.1, x1 = 470 - 60 * s - i * 40, x2 = 530 + 60 * s + i * 40;
    const h = 260 * s;
    [x1 - 90 * s, x2 + 90 * s].forEach(x => {
      g += `<ellipse cx="${x}" cy="${y0 - h * 0.5 + i * 3}" rx="${14 * s + 4}" ry="${h * 0.5}" fill="${col}" opacity="${0.95 - i * 0.04}"/>`;
    });
  }
  return g;
}

function casette(n, y0, col, seed, finestre) {
  const r = rnd(seed); let g = ""; let x = -20;
  for (let i = 0; i < n && x < 1020; i++) {
    const w = 70 + r() * 70, h = 70 + r() * 90;
    g += `<rect x="${x}" y="${y0 - h}" width="${w}" height="${h}" fill="${col}"/>`;
    g += `<polygon points="${x - 6},${y0 - h} ${x + w / 2},${y0 - h - 40 - r() * 20} ${x + w + 6},${y0 - h}" fill="${col}"/>`;
    if (finestre) for (let k = 0; k < 2; k++) {
      if (r() > 0.45) g += `<rect x="${x + 12 + k * (w - 34)}" y="${y0 - h + 20}" width="12" height="16" fill="#f6c96a" opacity="0.85"/>`;
    }
    x += w + 4 + r() * 10;
  }
  return g;
}

function berlina(x, y, s, col) { // sagoma della grande berlina
  return `<g transform="translate(${x},${y}) scale(${s})" fill="${col}">
    <rect x="-70" y="-78" width="120" height="58" rx="10"/>
    <rect x="-80" y="-86" width="140" height="10" rx="4"/>
    <rect x="-60" y="-70" width="30" height="26" fill="#e8d9a8" opacity="0.35"/>
    <rect x="-20" y="-70" width="30" height="26" fill="#e8d9a8" opacity="0.35"/>
    <rect x="50" y="-60" width="40" height="8"/>
    <circle cx="-50" cy="-12" r="24" fill="none" stroke="${col}" stroke-width="6"/>
    <circle cx="35" cy="-8" r="18" fill="none" stroke="${col}" stroke-width="6"/>
    <path d="M90 -55 L160 -40" stroke="${col}" stroke-width="4"/>
    <ellipse cx="185" cy="-40" rx="32" ry="16"/>
    <rect x="165" y="-30" width="5" height="30"/><rect x="200" y="-30" width="5" height="30"/>
    <path d="M210 -48 l18 -18 l6 6 z"/>
  </g>`;
}

function folla(y0, col, seed) { // tante teste, picche e bandiere
  const r = rnd(seed); let g = "";
  for (let i = 0; i < 46; i++) {
    const x = r() * 1000, h = 70 + r() * 50;
    g += `<rect x="${x - 11}" y="${y0 - h + 22}" width="22" height="${h}" rx="9" fill="${col}"/><circle cx="${x}" cy="${y0 - h + 10}" r="12" fill="${col}"/>`;
    if (r() > 0.8) g += `<path d="M${x + 8} ${y0 - h + 30} L${x + 14} ${y0 - h - 70}" stroke="${col}" stroke-width="3"/><path d="M${x + 14} ${y0 - h - 70} l-5 14 l10 0 z" fill="${col}"/>`;
    if (r() > 0.95) g += `<path d="M${x} ${y0 - h} v-90" stroke="${col}" stroke-width="3"/><rect x="${x}" y="${y0 - h - 90}" width="16" height="24" fill="#2b4a9a"/><rect x="${x + 16}" y="${y0 - h - 90}" width="16" height="24" fill="#f1ece0"/><rect x="${x + 32}" y="${y0 - h - 90}" width="16" height="24" fill="#c0302a"/>`;
  }
  return g;
}

let _uid = 0;
function disegnaSfondo(tipo, ora) {
  const u = ++_uid;
  const [c1, c2, luce] = CIELI[ora] || CIELI.giorno;
  const t = tinta(ora);
  const notte = ora === "notte" || ora === "sera";
  let stelle = "";
  if (ora === "notte") {
    const r = rnd(7);
    for (let i = 0; i < 60; i++) stelle += `<circle cx="${r() * 1000}" cy="${r() * 300}" r="${r() * 1.6 + 0.3}" fill="#fff" opacity="${0.3 + r() * 0.6}"/>`;
    stelle += `<circle cx="820" cy="90" r="34" fill="${luce}" opacity="0.9"/><circle cx="836" cy="80" r="30" fill="${c1}"/>`;
  } else if (ora === "tramonto" || ora === "alba") {
    stelle += `<circle cx="760" cy="430" r="70" fill="${luce}" opacity="0.8"/>`;
  } else if (ora === "giorno") {
    stelle += `<circle cx="820" cy="110" r="46" fill="${luce}" opacity="0.9"/>`;
  }

  let scena = "";
  switch (tipo) {
    case "palazzo":
      scena += `<rect x="0" y="470" width="1000" height="130" fill="${t}" opacity="0.85"/>`;
      scena += `<rect x="60" y="250" width="880" height="230" fill="${t}"/>`;
      scena += `<rect x="410" y="170" width="180" height="310" fill="${t}"/>`;
      scena += `<path d="M410 170 Q500 90 590 170 Z" fill="${t}"/>`;
      scena += `<rect x="494" y="80" width="12" height="40" fill="${t}"/>`;
      for (let i = 0; i < 18; i++) {
        const x = 80 + i * 48; if (x > 395 && x < 600) continue;
        const acc = notte && (i * 7) % 5 === 0;
        scena += `<rect x="${x}" y="290" width="20" height="40" fill="${acc ? "#f6c96a" : "#000"}" opacity="${acc ? 0.85 : 0.25}"/>`;
        scena += `<rect x="${x}" y="380" width="20" height="50" fill="${acc ? "#f6c96a" : "#000"}" opacity="${acc ? 0.6 : 0.25}"/>`;
      }
      scena += `<rect x="470" y="380" width="60" height="100" fill="#000" opacity="0.4"/>`;
      scena += `<path d="M0 480 h1000" stroke="${luce}" stroke-opacity="0.2"/>`;
      for (let i = 0; i < 26; i++) scena += `<rect x="${i * 40}" y="500" width="4" height="60" fill="${t}"/>`;
      scena += `<rect x="0" y="500" width="1000" height="5" fill="${t}"/>`;
      break;

    case "interno":
      scena += `<rect width="1000" height="600" fill="#2a2018"/>`;
      scena += `<rect x="0" y="0" width="1000" height="600" fill="url(#luceCandela${u})"/>`;
      for (let i = 0; i < 5; i++) scena += `<rect x="${40 + i * 200}" y="60" width="160" height="330" fill="none" stroke="#c9a85a" stroke-opacity="0.35" stroke-width="3"/>`;
      scena += `<rect x="400" y="80" width="200" height="280" fill="${c1}"/>`;
      scena += `<rect x="400" y="80" width="200" height="280" fill="url(#cielo${u})" opacity="0.9"/>`;
      scena += `<path d="M500 80 v280 M400 220 h200" stroke="#2a2018" stroke-width="8"/>`;
      scena += `<path d="M380 70 q20 160 0 310 M620 70 q-20 160 0 310" stroke="#6b1f2b" stroke-width="40" fill="none"/>`;
      scena += `<rect x="0" y="430" width="1000" height="170" fill="#1a130d"/>`;
      scena += `<rect x="150" y="380" width="200" height="16" fill="#3b2a1a"/><rect x="165" y="396" width="10" height="60" fill="#3b2a1a"/><rect x="325" y="396" width="10" height="60" fill="#3b2a1a"/>`;
      [[220, 380], [280, 380], [780, 330]].forEach(([x, y]) => {
        scena += `<rect x="${x - 3}" y="${y - 40}" width="6" height="40" fill="#efe6cf"/><ellipse class="fiamma" cx="${x}" cy="${y - 48}" rx="5" ry="10" fill="#ffcf5a"/>`;
        scena += `<circle cx="${x}" cy="${y - 48}" r="60" fill="#ffcf5a" opacity="0.08"/>`;
      });
      scena += `<rect x="720" y="330" width="120" height="12" fill="#3b2a1a"/>`;
      break;

    case "strada_citta":
      scena += casette(14, 470, t, 3, notte);
      scena += `<rect x="0" y="470" width="1000" height="130" fill="${t}" opacity="0.9"/>`;
      scena += `<rect x="0" y="470" width="1000" height="6" fill="${luce}" opacity="0.15"/>`;
      if (notte) for (let i = 0; i < 4; i++) {
        const x = 120 + i * 250;
        scena += `<rect x="${x}" y="360" width="4" height="110" fill="${t}"/><rect x="${x - 8}" y="350" width="20" height="18" fill="#f6c96a" opacity="0.9"/><circle cx="${x + 2}" cy="360" r="50" fill="#f6c96a" opacity="0.08"/>`;
      }
      break;

    case "strada":
      scena += `<path d="M0 360 Q250 330 500 350 T1000 340 V600 H0 Z" fill="${t}" opacity="0.55"/>`;
      scena += `<polygon points="470,360 530,360 760,600 240,600" fill="#8a7553" opacity="${notte ? 0.35 : 0.7}"/>`;
      scena += pioppi(380, t);
      scena += berlina(430, 560, 0.9, t);
      break;

    case "campagna":
      scena += `<path d="M0 380 Q200 320 420 370 T1000 350 V600 H0 Z" fill="${t}" opacity="0.5"/>`;
      scena += `<path d="M0 440 Q300 400 600 450 T1000 430 V600 H0 Z" fill="${t}" opacity="0.75"/>`;
      for (let i = 0; i < 12; i++) scena += `<path d="M${i * 90} 600 L${450 + i * 10} 450" stroke="${luce}" stroke-opacity="0.12" stroke-width="3"/>`;
      scena += alberi(7, 440, 120, t, 11);
      scena += `<rect x="620" y="400" width="80" height="40" fill="${t}"/><polygon points="610,400 660,370 710,400" fill="${t}"/>`;
      break;

    case "villaggio":
      scena += `<path d="M0 420 Q300 380 600 410 T1000 400 V600 H0 Z" fill="${t}" opacity="0.5"/>`;
      scena += `<rect x="600" y="230" width="50" height="200" fill="${t}"/><polygon points="590,230 625,140 660,230" fill="${t}"/><rect x="622" y="110" width="6" height="34" fill="${t}"/><rect x="612" y="122" width="26" height="5" fill="${t}"/>`;
      scena += casette(12, 480, t, 5, notte);
      scena += `<rect x="0" y="480" width="1000" height="120" fill="${t}" opacity="0.95"/>`;
      break;

    case "bosco":
      scena += alberi(25, 380, 220, t, 21);
      scena += `<rect x="0" y="380" width="1000" height="220" fill="${t}" opacity="0.6"/>`;
      scena += alberi(18, 560, 360, t, 33);
      scena += `<rect x="0" y="560" width="1000" height="40" fill="${t}"/>`;
      break;

    case "ponte":
      scena += casette(8, 400, t, 9, notte);
      scena += `<rect x="0" y="400" width="1000" height="40" fill="${t}"/>`;
      scena += `<rect x="0" y="440" width="1000" height="160" fill="#20314a" opacity="${notte ? 0.9 : 0.6}"/>`;
      for (let i = 0; i < 10; i++) scena += `<path d="M${i * 110} ${470 + (i % 3) * 30} h60" stroke="${luce}" stroke-opacity="0.3" stroke-width="2"/>`;
      scena += `<path d="M200 430 Q500 330 800 430 L800 450 Q500 360 200 450 Z" fill="${t}"/>`;
      scena += `<path d="M340 400 q60 -50 120 -40 v20 h-120 z M520 360 q80 0 120 40 h-120 z" fill="#000" opacity="0.2"/>`;
      scena += `<g fill="${t}"><rect x="455" y="320" width="90" height="35"/><circle cx="470" cy="360" r="14"/><circle cx="530" cy="360" r="14"/><rect x="460" y="300" width="20" height="20"/><rect x="500" y="305" width="30" height="15"/></g>`;
      break;

    case "bastiglia":
      scena += `<rect x="0" y="470" width="1000" height="130" fill="${t}" opacity="0.9"/>`;
      scena += `<rect x="250" y="220" width="500" height="260" fill="${t}"/>`;
      for (let i = 0; i < 4; i++) {
        const x = 230 + i * 160;
        scena += `<rect x="${x}" y="160" width="80" height="320" fill="${t}"/>`;
        for (let k = 0; k < 4; k++) scena += `<rect x="${x + k * 20}" y="146" width="12" height="16" fill="${t}"/>`;
      }
      for (let i = 0; i < 6; i++) scena += `<ellipse cx="${300 + i * 90}" cy="${120 - (i % 2) * 30}" rx="${60 + i * 6}" ry="30" fill="#777" opacity="0.35"/>`;
      scena += `<path d="M720 150 l14 -40 l10 30 l12 -50 l12 60 z" fill="#ff8a3a" opacity="0.8"/>`;
      scena += folla(560, t, 41);
      break;

    case "folla":
      scena += `<path d="M0 380 Q300 340 600 370 T1000 360 V600 H0 Z" fill="${t}" opacity="0.4"/>`;
      scena += casette(10, 420, t, 15, notte);
      scena += folla(520, t, 7);
      scena += folla(600, t, 13);
      break;

    case "fortezza":
      scena += `<path d="M0 420 Q250 260 500 240 Q750 260 1000 420 V600 H0 Z" fill="${t}" opacity="0.7"/>`;
      scena += `<polygon points="300,280 700,280 740,330 260,330" fill="${t}"/>`;
      for (let i = 0; i < 9; i++) scena += `<rect x="${300 + i * 48}" y="262" width="26" height="20" fill="${t}"/>`;
      scena += `<rect x="470" y="180" width="60" height="100" fill="${t}"/>`;
      scena += `<path d="M500 180 v-60" stroke="${t}" stroke-width="4"/><path d="M500 120 h50 l-10 14 h-40 z" fill="#f4f1e6"/>`;
      scena += `<g fill="#c9a85a" opacity="0.9"><circle cx="512" cy="127" r="3"/><circle cx="526" cy="127" r="3"/><circle cx="540" cy="127" r="3"/></g>`;
      scena += berlina(560, 580, 0.6, t);
      break;
  }

  return `<svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cielo${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <radialGradient id="luceCandela${u}" cx="0.25" cy="0.6" r="0.8"><stop offset="0" stop-color="#ffcf5a" stop-opacity="0.25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="vignetta${u}" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    </defs>
    <rect width="1000" height="600" fill="url(#cielo${u})"/>
    ${stelle}
    ${scena}
    <rect width="1000" height="600" fill="url(#vignetta${u})"/>
  </svg>`;
}

/* ----------------------- IMMAGINI FLUTTUANTI ----------------------- */

function disegnaImmagine(tipo) {
  if (tipo === "mappa") return disegnaMappaViaggio(true);
  if (tipo === "chiavi") return `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#2a2018"/><defs><radialGradient id="lc"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><rect width="300" height="200" fill="url(#lc)"/>
    <g fill="none" stroke="#d9b45a" stroke-width="8"><circle cx="110" cy="90" r="28"/><circle cx="170" cy="110" r="22"/></g>
    <g fill="#d9b45a"><rect x="135" y="84" width="90" height="10"/><rect x="200" y="94" width="8" height="18"/><rect x="214" y="94" width="8" height="12"/>
    <rect x="188" y="106" width="70" height="8" transform="rotate(25 188 106)"/></g></svg>`;
  const ore = { bastiglia: "giorno", folla: "tramonto", palazzo: "sera", interno: "notte", strada: "alba" };
  return disegnaSfondo(tipo, ore[tipo] || "giorno");
}

/* ----------------------- MAPPA DEL VIAGGIO ----------------------- */

const CITTA = {
  "Parigi": [2.35, 48.86], "Bondy": [2.48, 48.90], "Claye": [2.68, 48.95], "Meaux": [2.88, 48.96],
  "La Ferté-sous-Jouarre": [3.13, 48.95], "Montmirail": [3.54, 48.87], "Fromentières": [3.72, 48.89], "Étoges": [3.86, 48.89],
  "Chaintrix": [4.12, 48.90], "Châlons": [4.36, 48.96], "Pont-de-Somme-Vesle": [4.58, 48.99],
  "Sainte-Menehould": [4.90, 49.09], "Clermont-en-Argonne": [5.07, 49.11], "Varennes": [5.03, 49.23],
  "Dun": [5.18, 49.38], "Stenay": [5.19, 49.49], "Montmédy": [5.37, 49.52],
  // città fuori percorso
  "Reims": [4.03, 49.26], "Soissons": [3.32, 49.38], "Château-Thierry": [3.40, 49.05], "Épernay": [3.95, 49.04],
  "Sézanne": [3.72, 48.72], "Vitry-le-François": [4.58, 48.72], "Suippes": [4.53, 49.13], "Vouziers": [4.70, 49.40],
  "Bar-le-Duc": [5.16, 48.77], "Verdun": [5.38, 49.16], "Saint-Mihiel": [5.54, 48.89], "Grandpré": [4.87, 49.34],
  "Senlis": [2.59, 49.21], "Melun": [2.66, 48.54],
};
const TAPPE_VERE = ["Parigi", "Bondy", "Claye", "Meaux", "La Ferté-sous-Jouarre", "Montmirail", "Fromentières", "Étoges", "Chaintrix", "Châlons", "Pont-de-Somme-Vesle", "Sainte-Menehould", "Clermont-en-Argonne", "Varennes"];

function disegnaMappaViaggio(piccola) {
  const W = 1000, H = 640;
  const P = ([lon, lat]) => [60 + (lon - 2.25) * 260, 40 + (49.62 - lat) * 520];
  let g = `<rect width="${W}" height="${H}" fill="#efe2c3"/>`;
  // fiumi (Marna e Senna stilizzate)
  g += `<path d="M${P([2.3, 48.84])} C${P([2.9, 48.93])} ${P([3.3, 48.98])} ${P([3.9, 49.04])} S${P([4.4, 48.92])} ${P([4.9, 48.7])}" fill="none" stroke="#7fa3c4" stroke-width="4" opacity=".6"/>`;
  g += `<text x="${P([3.6, 49.0])[0]}" y="${P([3.6, 49.0])[1] - 8}" font-size="14" font-style="italic" fill="#5f84a8">Marna</text>`;
  // foresta dell'Argonne
  g += `<ellipse cx="${P([5.0, 49.18])[0]}" cy="${P([5.0, 49.18])[1]}" rx="60" ry="85" fill="#6b8a4a" opacity=".25"/>`;
  g += `<text x="${P([4.86, 49.27])[0]}" y="${P([4.86, 49.27])[1]}" font-size="13" font-style="italic" fill="#4a6a2a">Argonne</text>`;
  // confine
  g += `<path d="M${P([4.6, 49.62])} C${P([5.0, 49.6])} ${P([5.5, 49.56])} ${P([5.9, 49.5])}" fill="none" stroke="#8c2b2b" stroke-width="3" stroke-dasharray="10 6"/>`;
  g += `<text x="${P([5.45, 49.6])[0]}" y="${P([5.45, 49.6])[1] - 6}" font-size="13" fill="#8c2b2b">confine · Paesi Bassi austriaci</text>`;
  // percorso a piedi (fuori da Parigi, a tratteggio)
  // percorso in carrozza
  const pts = TAPPE_VERE.map(c => P(CITTA[c]).join(",")).join(" ");
  g += `<polyline points="${pts}" fill="none" stroke="#8c2b2b" stroke-width="6" stroke-linejoin="round" opacity=".85"/>`;
  g += `<polyline points="${[P(CITTA["Varennes"]), P(CITTA["Dun"]), P(CITTA["Stenay"]), P(CITTA["Montmédy"])].map(p => p.join(",")).join(" ")}" fill="none" stroke="#8c2b2b" stroke-width="4" stroke-dasharray="8 6" opacity=".7"/>`;
  for (const [nome, ll] of Object.entries(CITTA)) {
    const [x, y] = P(ll);
    const vera = TAPPE_VERE.includes(nome) || ["Montmédy", "Dun", "Stenay"].includes(nome);
    g += `<circle cx="${x}" cy="${y}" r="${nome === "Parigi" || nome === "Montmédy" ? 9 : vera ? 6 : 4}" fill="${vera ? "#8c2b2b" : "#7a6450"}" stroke="#fff" stroke-width="1.5"/>`;
    if (!piccola || ["Parigi", "Varennes", "Montmédy", "Châlons", "Reims", "Verdun"].includes(nome)) {
      const sopra = ["Claye", "La Ferté-sous-Jouarre", "Fromentières", "Pont-de-Somme-Vesle", "Varennes", "Stenay", "Clermont-en-Argonne"].includes(nome);
      g += `<text x="${x + 8}" y="${y + (sopra ? -10 : 18)}" font-size="${piccola ? 26 : vera ? 16 : 14}" font-weight="${vera ? 600 : 400}" fill="${vera ? "#2b1d12" : "#7a6450"}" ${vera ? "" : 'font-style="italic"'}>${nome}</text>`;
    }
  }
  if (!piccola) {
    // riquadro: i vicoli di Parigi
    g += `<g transform="translate(40 430)"><rect width="300" height="190" fill="#f7efdc" stroke="#b08a3e" stroke-width="2"/>
      <text x="12" y="24" font-size="15" font-weight="600" fill="#2b1d12">A piedi: i vicoli di Parigi</text>
      <path d="M0 150 C80 140 160 160 300 120" stroke="#7fa3c4" stroke-width="10" fill="none" opacity=".6"/>
      <text x="200" y="150" font-size="12" font-style="italic" fill="#5f84a8">Senna</text>
      <rect x="30" y="100" width="80" height="22" fill="#b08a3e" opacity=".5"/><text x="34" y="96" font-size="12">Tuileries</text>
      <path d="M70 100 l20 -15 l25 -5 l10 -20 l30 -5 l15 -15 l40 -8 l30 -12" fill="none" stroke="#2b4a7a" stroke-width="4" stroke-dasharray="6 5"/>
      <circle cx="240" cy="20" r="0"/><rect x="232" y="34" width="20" height="14" fill="#2b4a7a"/><text x="200" y="64" font-size="12">Barriera Saint-Martin</text>
      <text x="12" y="182" font-size="12" font-style="italic" fill="#5a4330">Vai sempre verso nord-est, fino alla barriera.</text></g>`;
    g += `<g transform="translate(700 560)"><rect width="270" height="64" fill="#f7efdc" stroke="#b08a3e"/>
      <line x1="12" x2="52" y1="22" y2="22" stroke="#8c2b2b" stroke-width="6"/><text x="60" y="27" font-size="14">strada della berlina</text>
      <line x1="12" x2="52" y1="46" y2="46" stroke="#8c2b2b" stroke-width="4" stroke-dasharray="8 6"/><text x="60" y="51" font-size="14">ultimo tratto verso Montmédy</text></g>`;
  }
  g += `<text x="${W - 20}" y="34" text-anchor="end" font-size="${piccola ? 30 : 22}" font-family="IM Fell English SC, serif" fill="#2b1d12">Da Parigi a Montmédy · 1791</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="EB Garamond, Georgia, serif" class="mappa-viaggio">${g}</svg>`;
}
