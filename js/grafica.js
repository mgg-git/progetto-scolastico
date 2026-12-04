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

function disegnaSfondo(tipo, ora) {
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
      scena += `<rect x="0" y="0" width="1000" height="600" fill="url(#luceCandela)"/>`;
      for (let i = 0; i < 5; i++) scena += `<rect x="${40 + i * 200}" y="60" width="160" height="330" fill="none" stroke="#c9a85a" stroke-opacity="0.35" stroke-width="3"/>`;
      scena += `<rect x="400" y="80" width="200" height="280" fill="${c1}"/>`;
      scena += `<rect x="400" y="80" width="200" height="280" fill="url(#cielo)" opacity="0.9"/>`;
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
      <linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>
      <radialGradient id="luceCandela" cx="0.25" cy="0.6" r="0.8"><stop offset="0" stop-color="#ffcf5a" stop-opacity="0.25"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
      <radialGradient id="vignetta" cx="0.5" cy="0.5" r="0.75"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient>
    </defs>
    <rect width="1000" height="600" fill="url(#cielo)"/>
    ${stelle}
    ${scena}
    <rect width="1000" height="600" fill="url(#vignetta)"/>
  </svg>`;
}

/* ------------------------- MAPPA DEL ROMBO ------------------------- */

// calcola la posizione di ogni scena (con piccoli spostamenti se due scene occupano la stessa casella)
function posizioniRombo(scene) {
  const celle = {};
  for (const [id, s] of Object.entries(scene)) {
    if (s.col === null) continue;
    const k = s.col + "|" + s.lane;
    (celle[k] = celle[k] || []).push(id);
  }
  const pos = {};
  for (const ids of Object.values(celle)) {
    ids.forEach((id, i) => {
      const s = scene[id];
      const off = ids.length > 1 ? (i - (ids.length - 1) / 2) * 0.38 : 0;
      pos[id] = { col: s.col, lane: s.lane + off };
    });
  }
  return pos;
}

function disegnaRombo(scene, percorso, opzioni = {}) {
  const W = 960, H = 420, mx = 40, my = 40;
  const maxCol = 15;
  const X = c => mx + (c / maxCol) * (W - 2 * mx);
  const Y = l => H / 2 - l * ((H - 2 * my) / 4.6);
  const pos = posizioniRombo(scene);
  // la scena "riconosciuti" non ha una posizione fissa: la mettiamo vicino a dove è successa
  percorso.forEach((id, i) => {
    if (!pos[id] && i > 0) {
      const p = pos[percorso[i - 1]];
      pos[id] = { col: Math.min(p.col + 1, maxCol), lane: p.lane > 0 ? 2.3 : -2.3 };
    }
  });

  let g = "";
  // contorno del rombo
  g += `<polygon points="${X(-0.3)},${Y(0)} ${X(3.6)},${Y(2.5)} ${X(7.5)},${Y(2.8)} ${X(13.4)},${Y(2.5)} ${X(15.5)},${Y(0)} ${X(13.4)},${Y(-2.5)} ${X(7.5)},${Y(-2.8)} ${X(3.6)},${Y(-2.5)}" class="rombo-forma"/>`;
  // corsie
  [-2, -1, 0, 1, 2].forEach(l => {
    g += `<line x1="${X(0)}" x2="${X(15)}" y1="${Y(l)}" y2="${Y(l)}" class="${l === 0 ? "corsia-vera" : "corsia"}"/>`;
  });
  g += `<text x="${X(8)}" y="${Y(0) + 24}" class="etichetta-asse" text-anchor="middle">STORIA VERA</text>`;
  g += `<text x="${X(0.2)}" y="${Y(2) - 8}" class="etichetta">alternativa</text>`;
  g += `<text x="${X(0.2)}" y="${Y(1) - 8}" class="etichetta">variazione</text>`;
  g += `<text x="${X(0.2)}" y="${Y(-1) + 18}" class="etichetta">variazione</text>`;
  g += `<text x="${X(0.2)}" y="${Y(-2) + 18}" class="etichetta">alternativa</text>`;

  // collegamenti possibili (tratteggiati)
  for (const [id, s] of Object.entries(scene)) {
    for (const c of s.scelte || []) {
      const a = pos[id], b = pos[c.vai];
      if (!a || !b || scene[c.vai].col === null) continue;
      g += `<line x1="${X(a.col)}" y1="${Y(a.lane)}" x2="${X(b.col)}" y2="${Y(b.lane)}" class="link"/>`;
    }
  }
  // percorso del giocatore
  if (percorso.length > 1) {
    const pts = percorso.filter(id => pos[id]).map(id => `${X(pos[id].col)},${Y(pos[id].lane)}`).join(" ");
    g += `<polyline points="${pts}" class="percorso${opzioni.anima ? " anima" : ""}"/>`;
  }
  // nodi
  for (const [id, p] of Object.entries(pos)) {
    const s = scene[id]; if (!s) continue;
    const visto = percorso.includes(id);
    const fin = !!s.finale;
    const cls = ["nodo", visto ? "visto" : "", fin ? "finale" : "", Math.round(p.lane) === 0 ? "vero" : ""].join(" ");
    if (fin) g += `<rect x="${X(p.col) - 7}" y="${Y(p.lane) - 7}" width="14" height="14" transform="rotate(45 ${X(p.col)} ${Y(p.lane)})" class="${cls}"><title>${s.finale}</title></rect>`;
    else g += `<circle cx="${X(p.col)}" cy="${Y(p.lane)}" r="${visto ? 7 : 5}" class="${cls}"><title>${s.luogo}</title></circle>`;
  }
  const ultimo = percorso[percorso.length - 1];
  if (pos[ultimo]) g += `<circle cx="${X(pos[ultimo].col)}" cy="${Y(pos[ultimo].lane)}" r="13" class="qui"/>`;

  return `<svg viewBox="0 0 ${W} ${H}" class="mappa-rombo" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mappa del rombo con il tuo percorso">${g}</svg>`;
}
