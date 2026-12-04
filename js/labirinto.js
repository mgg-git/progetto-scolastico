/*
 * FUGA A VARENNES — fuga a piedi nei vicoli di Parigi (labirinto visto dall'alto)
 * Frecce / WASD, oppure le frecce sullo schermo o uno swipe.
 */

const Labirinto = (() => {
  const LW = 9, LH = 11; // celle del labirinto
  let mura, pos, uscita, png, visti, aiuto, attivo = false, pausa = false, stato, alFine, cv, g, anim = { x: 0, y: 0 };
  let seme = 1;
  const rnd = () => (seme = (seme * 16807) % 2147483647) / 2147483647;

  // mura[y][x] = {n,s,e,o}: true se c'è un muro
  function genera() {
    mura = Array.from({ length: LH }, () => Array.from({ length: LW }, () => ({ n: true, s: true, e: true, o: true })));
    const vis = new Set(), pila = [[0, LH - 1]];
    vis.add("0," + (LH - 1));
    while (pila.length) {
      const [x, y] = pila[pila.length - 1];
      const vicini = [[0, -1, "n", "s"], [0, 1, "s", "n"], [1, 0, "e", "o"], [-1, 0, "o", "e"]]
        .map(([dx, dy, a, b]) => [x + dx, y + dy, a, b])
        .filter(([nx, ny]) => nx >= 0 && ny >= 0 && nx < LW && ny < LH && !vis.has(nx + "," + ny));
      if (!vicini.length) { pila.pop(); continue; }
      const [nx, ny, a, b] = vicini[Math.floor(rnd() * vicini.length)];
      mura[y][x][a] = false; mura[ny][nx][b] = false;
      vis.add(nx + "," + ny); pila.push([nx, ny]);
    }
    // qualche passaggio in più per avere vicoli con più strade
    for (let k = 0; k < 10; k++) {
      const x = Math.floor(rnd() * (LW - 1)), y = Math.floor(rnd() * LH);
      mura[y][x].e = false; mura[y][x + 1].o = false;
    }
  }

  function percorso(da, a) { // BFS
    const prev = {}, q = [da], k = p => p[0] + "," + p[1];
    prev[k(da)] = null;
    while (q.length) {
      const p = q.shift(); if (p[0] === a[0] && p[1] === a[1]) break;
      for (const [dx, dy, d] of [[0, -1, "n"], [0, 1, "s"], [1, 0, "e"], [-1, 0, "o"]]) {
        if (mura[p[1]][p[0]][d]) continue;
        const n = [p[0] + dx, p[1] + dy];
        if (!(k(n) in prev)) { prev[k(n)] = p; q.push(n); }
      }
    }
    const out = []; let c = a;
    while (c) { out.unshift(c); c = prev[k(c)]; }
    return out;
  }

  function piazzaIncontri() {
    const via = percorso([0, LH - 1], uscita);
    const amici = INCONTRI.filter(i => i.amico), nemici = INCONTRI.filter(i => !i.amico);
    png = [];
    const usate = new Set(["0," + (LH - 1), uscita.join(",")]);
    const metti = (cella, inc) => { const key = cella.join(","); if (usate.has(key)) return; usate.add(key); png.push({ x: cella[0], y: cella[1], inc, fatto: false }); };
    // sulla strada giusta: due nemici e un amico
    [0.3, 0.55, 0.8].forEach((f, i) => metti(via[Math.floor(via.length * f)], i === 0 ? amici[Math.floor(rnd() * amici.length)] : nemici[(i + Math.floor(rnd() * 3)) % nemici.length]));
    // altri sparsi
    for (let k = 0; k < 6; k++) {
      const c = [Math.floor(rnd() * LW), Math.floor(rnd() * LH)];
      metti(c, k % 2 ? amici[(k + 1) % amici.length] : nemici[k % nemici.length]);
    }
  }

  function prova(dx, dy, d) {
    if (!attivo || pausa) return;
    if (mura[pos[1]][pos[0]][d]) return;
    pos = [pos[0] + dx, pos[1] + dy];
    stato.minuti += 1.5;
    visti.add(pos.join(","));
    controlla();
  }

  async function controlla() {
    const p = png.find(q => !q.fatto && q.x === pos[0] && q.y === pos[1]);
    if (p) {
      p.fatto = true; pausa = true;
      const inc = p.inc, pers = PERSONAGGI[inc.chi];
      const scelta = await domanda(`<div class="incontro"><div class="medaglione piccolo" style="--c:${pers.colore}"><span>${pers.ini}</span></div>
        <div><h2>${inc.chi}${inc.amico ? " · un aiuto" : " · un ostacolo"}</h2><p>${inc.testo}</p></div></div>`, inc.scelte);
      const ef = scelta.ef || {};
      stato.sospetto = Math.max(0, stato.sospetto + (ef.sospetto || 0));
      stato.minuti += ef.tempo || 5;
      if (ef.aiuto) aiuto = percorso(pos, uscita).slice(0, 14);
      if (ef.indietro) { const via = percorso(pos, [0, LH - 1]); pos = via[Math.min(5, via.length - 1)]; }
      aggiornaHud();
      if (stato.sospetto >= 10) { fine(false); return; }
      pausa = false;
    }
    if (pos[0] === uscita[0] && pos[1] === uscita[1]) fine(true);
    aggiornaHud();
  }

  function fine(ok) { attivo = false; pausa = false; alFine(ok); }

  function aggiornaHud() {
    $("#orologio-l").textContent = formatoOra(stato.minuti);
    $("#sospetto-l").style.width = Math.min(100, stato.sospetto * 10) + "%";
    $("#sospetto-l-val").textContent = stato.sospetto + "/10";
  }

  function disegna() {
    if (!attivo && !pausa) return;
    requestAnimationFrame(disegna);
    const W = cv.width, H = cv.height;
    const s = Math.min(W / (LW + 1), H / (LH + 1)), ox = (W - s * LW) / 2, oy = (H - s * LH) / 2;
    anim.x += (pos[0] - anim.x) * 0.25; anim.y += (pos[1] - anim.y) * 0.25;
    g.fillStyle = "#1a130d"; g.fillRect(0, 0, W, H);
    // strade
    g.fillStyle = "#b9a27a"; g.fillRect(ox, oy, s * LW, s * LH);
    // ciottoli
    g.fillStyle = "rgba(90,70,40,.18)";
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) for (let k = 0; k < 3; k++) g.fillRect(ox + x * s + ((k * 37 + x * 13) % 10) / 10 * s, oy + y * s + ((k * 53 + y * 7) % 10) / 10 * s, s * 0.08, s * 0.06);
    // case (muri spessi)
    g.fillStyle = "#4a3020"; g.strokeStyle = "#2a1a10"; const sp = s * 0.22;
    for (let y = 0; y < LH; y++) for (let x = 0; x < LW; x++) {
      const m = mura[y][x], X = ox + x * s, Y = oy + y * s;
      if (m.n) g.fillRect(X - sp / 2, Y - sp / 2, s + sp, sp);
      if (m.o) g.fillRect(X - sp / 2, Y - sp / 2, sp, s + sp);
      if (y === LH - 1 && m.s) g.fillRect(X - sp / 2, Y + s - sp / 2, s + sp, sp);
      if (x === LW - 1 && m.e) g.fillRect(X + s - sp / 2, Y - sp / 2, sp, s + sp);
    }
    // aiuto: la strada indicata
    if (aiuto) { g.fillStyle = "rgba(43,74,122,.35)"; aiuto.forEach(([x, y]) => { g.beginPath(); g.arc(ox + (x + .5) * s, oy + (y + .5) * s, s * 0.14, 0, 7); g.fill(); }); }
    // uscita
    g.font = `${s * 0.6}px serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("🏛", ox + (uscita[0] + .5) * s, oy + (uscita[1] + .5) * s);
    g.fillText("⚜", ox + 0.5 * s, oy + (LH - 0.5) * s);
    // persone incontrate o vicine
    png.forEach(p => {
      if (p.fatto) return;
      const d = Math.hypot(p.x - pos[0], p.y - pos[1]); if (d > 2.6) return;
      const c = PERSONAGGI[p.inc.chi];
      g.fillStyle = c.colore; g.beginPath(); g.arc(ox + (p.x + .5) * s, oy + (p.y + .5) * s, s * 0.3, 0, 7); g.fill();
      g.fillStyle = "#fff"; g.font = `bold ${s * 0.22}px Georgia`; g.fillText(c.ini, ox + (p.x + .5) * s, oy + (p.y + .5) * s);
    });
    // giocatore
    const px = ox + (anim.x + .5) * s, py = oy + (anim.y + .5) * s;
    g.fillStyle = "#e6c378"; g.beginPath(); g.arc(px, py, s * 0.3, 0, 7); g.fill();
    g.strokeStyle = "#5e4515"; g.lineWidth = 3; g.stroke();
    g.fillStyle = "#2b1d12"; g.font = `bold ${s * 0.26}px Georgia`; g.fillText("L", px, py);
    // nebbia: si vede solo vicino a te (e un po' le strade già percorse)
    g.save();
    const grad = g.createRadialGradient(px, py, s * 1.2, px, py, s * 3.2);
    grad.addColorStop(0, "rgba(10,7,4,0)"); grad.addColorStop(1, "rgba(10,7,4,.985)");
    g.fillStyle = grad; g.fillRect(0, 0, W, H);
    g.restore();
    g.fillStyle = "rgba(230,195,120,.12)";
    visti.forEach(k => { const [x, y] = k.split(",").map(Number); g.fillRect(ox + x * s + s * .3, oy + y * s + s * .3, s * .4, s * .4); });
    g.fillStyle = "#e6c378"; g.font = `${Math.max(12, s * 0.3)}px Georgia`; g.textAlign = "right";
    g.fillText("Barriera Saint-Martin 🏛 a nord-est", W - 10, 18);
  }

  function ridimensiona() {
    if (!cv) return;
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2);
    cv.width = r.width * dpr; cv.height = r.height * dpr;
  }

  let collegato = false;
  function collega() {
    if (collegato) return; collegato = true;
    const dir = { arrowup: [0, -1, "n"], w: [0, -1, "n"], arrowdown: [0, 1, "s"], s: [0, 1, "s"], arrowleft: [-1, 0, "o"], a: [-1, 0, "o"], arrowright: [1, 0, "e"], d: [1, 0, "e"] };
    addEventListener("keydown", e => { const d = dir[e.key.toLowerCase()]; if (attivo && d) { e.preventDefault(); prova(...d); } });
    document.querySelectorAll("#dpad button").forEach(b => b.onclick = () => prova(...dir[b.dataset.d]));
    let t0 = null;
    cv.addEventListener("pointerdown", e => t0 = [e.clientX, e.clientY]);
    cv.addEventListener("pointerup", e => {
      if (!t0) return; const dx = e.clientX - t0[0], dy = e.clientY - t0[1]; t0 = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
      if (Math.abs(dx) > Math.abs(dy)) prova(...(dx > 0 ? dir.arrowright : dir.arrowleft));
      else prova(...(dy > 0 ? dir.arrowdown : dir.arrowup));
    });
    addEventListener("resize", ridimensiona);
  }

  function avvia(st, fatto) {
    stato = st; alFine = fatto;
    seme = 1 + Math.floor(Math.random() * 100000);
    genera();
    uscita = [LW - 1, 0]; pos = [0, LH - 1]; anim = { x: 0, y: LH - 1 };
    visti = new Set([pos.join(",")]); aiuto = null;
    piazzaIncontri();
    mostraSchermata("labirinto");
    cv = $("#canvas-labirinto"); g = cv.getContext("2d");
    collega(); ridimensiona(); aggiornaHud();
    attivo = true; pausa = false;
    Audio.avvia("tensione");
    disegna();
  }

  // per i test automatici
  function debugSoluzione() { return percorso(pos, uscita); }
  function debugPasso(nx, ny) {
    const d = nx > pos[0] ? [1, 0, "e"] : nx < pos[0] ? [-1, 0, "o"] : ny > pos[1] ? [0, 1, "s"] : [0, -1, "n"];
    prova(...d);
  }

  return { avvia, debugSoluzione, debugPasso, get pausa() { return pausa; }, get attivo() { return attivo; } };
})();

/* finestra con scelte multiple; ritorna l'opzione scelta */
function domanda(html, opzioni) {
  $("#modale-contenuto").innerHTML = html + `<div class="scelte-modale">${opzioni.map((o, k) =>
    `<button class="scelta" data-k="${k}"><span class="num">${k + 1}</span> ${o.t}</button>`).join("")}</div>`;
  $("#modale").classList.add("aperta");
  $("#modale-chiudi").hidden = true;
  return new Promise(res => {
    document.querySelectorAll(".scelte-modale .scelta").forEach(b => b.onclick = () => {
      Audio.clic();
      $("#modale").classList.remove("aperta"); $("#modale-chiudi").hidden = false;
      res(opzioni[+b.dataset.k]);
    });
  });
}
