/*
 * FUGA A VARENNES — esplorazione 3D del palazzo delle Tuileries (Three.js)
 * Comandi: WASD / frecce per muoversi, trascina per guardarti intorno, E per usare.
 * Sul telefono: joystick a sinistra, trascina a destra, tasto "Usa".
 */

const Palazzo = (() => {
  // pianta: # muro, lettere = stanze, . = passaggio
  const PIANTA = [
    "#################",
    "#KKKK#QQQQQ#TTTT#",
    "#KKKK#QQQQQ#TTTT#",
    "#KKKK.QQQQQ.TTTT#",
    "#KKKK#QQQQQ#TTTT#",
    "##.#######.####.#",
    "#GGGGGGGGGGGGGGG#",
    "#GGGGGGGGGGGGGGG#",
    "##.#####.####.###",
    "#SSSS#WWWWW#VVVV#",
    "#SSSS#WWWWW#VVVV#",
    "#SSSS#WWWWW#VVVV#",
    "#################",
  ];
  const STANZE = {
    K: { nome: "Camera del re", colore: 0x34507a },
    Q: { nome: "Appartamento della regina", colore: 0x7a3450 },
    T: { nome: "Camera di Madame de Tourzel", colore: 0x5a6a3a },
    G: { nome: "Grande galleria (sentinelle!)", colore: 0x6a5a3a },
    S: { nome: "Studio del re", colore: 0x3a5a5a },
    W: { nome: "Guardaroba", colore: 0x5a3a6a },
    V: { nome: "Appartamento vuoto del duca di Villequier", colore: 0x4a4a4a },
    ".": { nome: "Passaggio", colore: 0x5a4a3a },
  };
  const C = 4, H = 4.4; // dimensione cella, altezza muri
  const POS_OGGETTI = {
    chiavi: [8, 1.4], documenti: [14, 1.6], mappa: [2.4, 10.2], travestimenti: [8.5, 10.8],
  };
  const PORTA = { x: 16 * C - 0.06, z: 10 * C + 2 };
  const PARTENZA = { x: 2.5 * C, z: 2.2 * C, yaw: Math.PI };

  let renderer, scene, camera, clock, attivo = false, pausa = false;
  let player = { x: 0, z: 0, yaw: 0, pitch: 0 };
  let tasti = {}, joy = { x: 0, y: 0, id: null, ox: 0, oy: 0 }, sguardo = { id: null, x: 0, y: 0 };
  let oggettiMesh = {}, guardia = null, allarme = 0, vicino = null, stanzaAttuale = "";
  let alFine = null, stato = null;

  function cella(x, z) {
    const r = Math.floor(z / C), c = Math.floor(x / C);
    if (r < 0 || r >= PIANTA.length || c < 0 || c >= PIANTA[0].length) return "#";
    return PIANTA[r][c];
  }
  const libero = (x, z) => cella(x, z) !== "#";

  /* ------------------------------ texture ------------------------------ */
  function tex(w, h, disegna, rx = 1, ry = 1) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    disegna(cv.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
    return t;
  }
  function texMuro() {
    return tex(256, 256, (g, w, h) => {
      g.fillStyle = "#d8c8a0"; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(150,110,40,.35)";
      for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) { // motivo damascato
        const cx = x * 96 + (y % 2) * 48, cy = y * 80 + 20;
        g.beginPath(); g.ellipse(cx, cy, 14, 24, 0, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.moveTo(cx, cy - 34); g.lineTo(cx + 8, cy - 22); g.lineTo(cx - 8, cy - 22); g.fill();
      }
      g.fillStyle = "#5a3a1a"; g.fillRect(0, h * 0.72, w, h * 0.28); // zoccolo di legno
      g.fillStyle = "#c9a85a"; g.fillRect(0, h * 0.72, w, 5); g.fillRect(0, 0, w, 6);
      g.strokeStyle = "rgba(201,168,90,.6)"; g.lineWidth = 3; g.strokeRect(20, h * 0.76, w - 40, h * 0.2);
    });
  }
  function texPavimento() {
    return tex(256, 256, (g, w, h) => {
      for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) {
        const l = 70 + ((x * 7 + y * 3) % 5) * 8;
        g.fillStyle = `rgb(${l + 40},${l + 10},${l - 30})`;
        g.fillRect(x * 64 + (y % 2) * 32 - 32, y * 32, 64, 32);
        g.strokeStyle = "rgba(0,0,0,.35)"; g.strokeRect(x * 64 + (y % 2) * 32 - 32, y * 32, 64, 32);
      }
    }, 17, 13);
  }
  function texQuadro(seed) {
    return tex(128, 96, (g, w, h) => {
      g.fillStyle = "#c9a85a"; g.fillRect(0, 0, w, h);
      g.fillStyle = ["#3a4a6a", "#5a3a2a", "#2a4a3a"][seed % 3]; g.fillRect(8, 8, w - 16, h - 16);
      g.fillStyle = "rgba(255,230,180,.5)"; g.beginPath(); g.ellipse(w / 2, h / 2, 16, 22, 0, 0, Math.PI * 2); g.fill();
    });
  }
  function texScritta(testo, colore = "#ffd87a") {
    return tex(256, 64, (g, w, h) => {
      g.font = "bold 40px Georgia"; g.textAlign = "center"; g.fillStyle = colore;
      g.shadowColor = "#000"; g.shadowBlur = 8; g.fillText(testo, w / 2, 46);
    });
  }

  /* ------------------------------ costruzione ------------------------------ */
  function costruisci(canvas) {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0705);
    scene.fog = new THREE.Fog(0x0a0705, 6, 30);
    camera = new THREE.PerspectiveCamera(70, 1, 0.1, 100);
    clock = new THREE.Clock();

    scene.add(new THREE.HemisphereLight(0x8899bb, 0x2a1a0a, 0.55));
    const lanterna = new THREE.PointLight(0xffc070, 1.0, 12, 1.6);
    camera.add(lanterna); scene.add(camera);

    const W = PIANTA[0].length * C, D = PIANTA.length * C;
    // pavimento e soffitto
    const pav = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshLambertMaterial({ map: texPavimento() }));
    pav.rotation.x = -Math.PI / 2; pav.position.set(W / 2, 0, D / 2); scene.add(pav);
    const sof = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshLambertMaterial({ color: 0x2a2018 }));
    sof.rotation.x = Math.PI / 2; sof.position.set(W / 2, H, D / 2); scene.add(sof);

    // muri: un cubo per ogni cella "#" vicina a un pavimento
    const geo = new THREE.BoxGeometry(C, H, C);
    const mat = new THREE.MeshLambertMaterial({ map: texMuro() });
    const celle = [];
    PIANTA.forEach((riga, r) => [...riga].forEach((ch, c) => {
      if (ch !== "#") return;
      const vicino = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([dr, dc]) => {
        const rr = r + dr, cc = c + dc; return PIANTA[rr] && PIANTA[rr][cc] && PIANTA[rr][cc] !== "#";
      });
      if (vicino) celle.push([r, c]);
    }));
    const muri = new THREE.InstancedMesh(geo, mat, celle.length);
    const m = new THREE.Matrix4();
    celle.forEach(([r, c], k) => { m.makeTranslation(c * C + C / 2, H / 2, r * C + C / 2); muri.setMatrixAt(k, m); });
    scene.add(muri);

    // luci delle stanze (candelabri) e arredi
    const centri = {};
    PIANTA.forEach((riga, r) => [...riga].forEach((ch, c) => {
      if (!STANZE[ch] || ch === ".") return;
      (centri[ch] = centri[ch] || []).push([c * C + C / 2, r * C + C / 2]);
    }));
    for (const [k, celleStanza] of Object.entries(centri)) {
      const cx = celleStanza.reduce((a, p) => a + p[0], 0) / celleStanza.length;
      const cz = celleStanza.reduce((a, p) => a + p[1], 0) / celleStanza.length;
      const luce = new THREE.PointLight(k === "G" ? 0x9fb4ff : 0xffb860, k === "G" ? 0.7 : 0.9, 16, 1.5);
      luce.position.set(cx, H - 0.8, cz); scene.add(luce);
      // lampadario
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd890 }));
      lamp.position.copy(luce.position); scene.add(lamp);
      // tappeto colorato
      const tap = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(8, celleStanza.length * 1.3), 3.2), new THREE.MeshLambertMaterial({ color: STANZE[k].colore }));
      tap.rotation.x = -Math.PI / 2; tap.position.set(cx, 0.02, cz); scene.add(tap);
    }
    // mobili semplici
    const legno = new THREE.MeshLambertMaterial({ color: 0x5a3a1a });
    const box = (w, h, d, x, z, mat2 = legno) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat2); b.position.set(x, h / 2, z); scene.add(b); return b; };
    box(3, 1.2, 4, 1.2 * C + 1.6, 1.6 * C, new THREE.MeshLambertMaterial({ color: 0x34507a })); // letto del re
    const sotto = id => [POS_OGGETTI[id][0] * C, POS_OGGETTI[id][1] * C];
    box(1.6, 0.9, 0.8, ...sotto("chiavi")); // toletta della regina
    box(2.2, 0.9, 1.2, ...sotto("documenti")); // scrittoio di Tourzel
    box(2.4, 0.9, 1.4, ...sotto("mappa")); // tavolo dello studio
    box(1.6, 0.9, 1.0, ...sotto("travestimenti")); // cassapanca del guardaroba
    box(3.5, 2.6, 0.8, 8.5 * C, 11.8 * C, legno); // armadio
    // quadri alle pareti della galleria
    for (let i = 0; i < 6; i++) {
      const q = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), new THREE.MeshLambertMaterial({ map: texQuadro(i) }));
      q.position.set(2 * C + i * 2.2 * C, 2.4, 6 * C + 0.02); scene.add(q);
    }
    // arazzo e porta segreta
    const arazzo = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 3.2), new THREE.MeshLambertMaterial({ color: 0x6b2b2b, emissive: 0x220808 }));
    arazzo.position.set(PORTA.x, 1.7, PORTA.z); arazzo.rotation.y = -Math.PI / 2; scene.add(arazzo);
    oggettiMesh.porta = arazzo;

    // oggetti da raccogliere
    const oro = new THREE.MeshLambertMaterial({ color: 0xe0b84a, emissive: 0x553300 });
    const forme = {
      chiavi: () => { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 6, 12), oro); const s = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.06), oro); s.position.x = 0.3; g.add(t, s); return g; },
      mappa: () => new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.6), new THREE.MeshLambertMaterial({ color: 0xf0e0b0, emissive: 0x332a10 })),
      documenti: () => new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.06, 0.6), new THREE.MeshLambertMaterial({ color: 0xfff4d6, emissive: 0x332a10 })),
      travestimenti: () => new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.6), new THREE.MeshLambertMaterial({ color: 0x6a6a7a, emissive: 0x111122 })),
    };
    for (const [id, [cx, cz]] of Object.entries(POS_OGGETTI)) {
      const g = new THREE.Group();
      const o = forme[id](); o.position.y = 1.05; g.add(o);
      const alone = new THREE.PointLight(0xffd070, 0.8, 3.5, 2); alone.position.y = 1.4; g.add(alone);
      const scritta = new THREE.Sprite(new THREE.SpriteMaterial({ map: texScritta(OGGETTI[id].nome), transparent: true, depthTest: false }));
      scritta.scale.set(2, 0.5, 1); scritta.position.y = 1.9; g.add(scritta);
      g.position.set(cx * C, 0, cz * C);
      scene.add(g); oggettiMesh[id] = g;
    }
    const scrittaPorta = new THREE.Sprite(new THREE.SpriteMaterial({ map: texScritta("Porta segreta?"), transparent: true, depthTest: false }));
    scrittaPorta.scale.set(2.2, 0.55, 1); scrittaPorta.position.set(PORTA.x - 0.4, 3.6, PORTA.z); scene.add(scrittaPorta);

    // la sentinella
    guardia = new THREE.Group();
    const divisa = new THREE.MeshLambertMaterial({ color: 0x23366a });
    const corpo = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 1.5, 10), divisa); corpo.position.y = 0.95;
    const testa = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), new THREE.MeshLambertMaterial({ color: 0xe0b090 })); testa.position.y = 1.95;
    const cappello = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.2, 0.3), new THREE.MeshLambertMaterial({ color: 0x111111 })); cappello.position.y = 2.2;
    const coccarda = new THREE.Mesh(new THREE.CircleGeometry(0.08, 10), new THREE.MeshBasicMaterial({ color: 0xc0302a })); coccarda.position.set(0, 2.22, 0.16);
    const fucile = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.8, 0.06), new THREE.MeshLambertMaterial({ color: 0x3a2a1a })); fucile.position.set(0.45, 1.3, 0);
    const torcia = new THREE.PointLight(0xffa050, 1.1, 7, 1.5); torcia.position.set(0, 1.8, 0.6);
    // cono di visuale disegnato sul pavimento
    const cono = new THREE.Mesh(new THREE.CircleGeometry(6, 20, -Math.PI / 6 + Math.PI / 2, Math.PI / 3), new THREE.MeshBasicMaterial({ color: 0xff4030, transparent: true, opacity: 0.12, depthWrite: false }));
    cono.rotation.x = -Math.PI / 2; cono.position.y = 0.03;
    guardia.add(corpo, testa, cappello, coccarda, fucile, torcia, cono);
    guardia.userData = { da: 1.6 * C, a: 15.4 * C, dir: 1, v: 2.1, pausa: 0 };
    guardia.position.set(6 * C, 0, 6.5 * C);
    scene.add(guardia);
  }

  /* ------------------------------ comandi ------------------------------ */
  function collegaComandi() {
    addEventListener("keydown", e => {
      if (!attivo) return;
      tasti[e.key.toLowerCase()] = true;
      if (["e", "enter", " "].includes(e.key.toLowerCase())) { e.preventDefault(); usa(); }
      if (e.key.startsWith("Arrow")) e.preventDefault();
    });
    addEventListener("keyup", e => { tasti[e.key.toLowerCase()] = false; });
    const cv = renderer.domElement;
    cv.addEventListener("pointerdown", e => {
      if (!attivo || pausa) return;
      const sinistra = e.pointerType !== "mouse" && e.clientX < innerWidth / 2;
      if (sinistra && joy.id === null) {
        joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = joy.y = 0;
        const j = $("#joystick"); j.style.left = e.clientX + "px"; j.style.top = e.clientY + "px"; j.classList.add("attivo");
      } else if (sguardo.id === null) {
        sguardo.id = e.pointerId; sguardo.x = e.clientX; sguardo.y = e.clientY;
      }
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", e => {
      if (e.pointerId === joy.id) {
        const dx = e.clientX - joy.ox, dy = e.clientY - joy.oy, d = Math.min(1, Math.hypot(dx, dy) / 50);
        const a = Math.atan2(dy, dx); joy.x = Math.cos(a) * d; joy.y = Math.sin(a) * d;
        $("#joystick span").style.transform = `translate(${joy.x * 30}px, ${joy.y * 30}px)`;
      } else if (e.pointerId === sguardo.id) {
        player.yaw -= (e.clientX - sguardo.x) * 0.006;
        player.pitch = Math.max(-0.6, Math.min(0.6, player.pitch - (e.clientY - sguardo.y) * 0.004));
        sguardo.x = e.clientX; sguardo.y = e.clientY;
      }
    });
    const su = e => {
      if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; $("#joystick").classList.remove("attivo"); $("#joystick span").style.transform = ""; }
      if (e.pointerId === sguardo.id) sguardo.id = null;
    };
    cv.addEventListener("pointerup", su); cv.addEventListener("pointercancel", su);
    $("#btn-usa").onclick = usa;
    $("#btn-mappa-p").onclick = () => { if (stato.oggetti.includes("mappa")) mostraMappa(); };
    addEventListener("resize", ridimensiona);
  }

  function ridimensiona() {
    if (!renderer) return;
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }

  /* ------------------------------ logica ------------------------------ */
  function muovi(dt) {
    let avanti = 0, lato = 0, gira = 0;
    if (tasti["w"] || tasti["arrowup"]) avanti += 1;
    if (tasti["s"] || tasti["arrowdown"]) avanti -= 1;
    if (tasti["a"]) lato -= 1;
    if (tasti["d"]) lato += 1;
    if (tasti["arrowleft"] || tasti["q"]) gira += 1;
    if (tasti["arrowright"]) gira -= 1;
    avanti += -joy.y; lato += joy.x;
    player.yaw += gira * dt * 2.2;
    const v = 4.2 * dt;
    const fx = -Math.sin(player.yaw), fz = -Math.cos(player.yaw);
    const rx = Math.cos(player.yaw), rz = -Math.sin(player.yaw);
    const dx = (fx * avanti + rx * lato) * v, dz = (fz * avanti + rz * lato) * v;
    const R = 0.4;
    if (libero(player.x + dx + Math.sign(dx) * R, player.z)) player.x += dx;
    if (libero(player.x, player.z + dz + Math.sign(dz) * R)) player.z += dz;
  }

  function aggiornaGuardia(dt) {
    const u = guardia.userData;
    if (u.pausa > 0) { u.pausa -= dt; if (u.pausa <= 0) u.dir *= -1; }
    else {
      guardia.position.x += u.dir * u.v * dt;
      if (guardia.position.x > u.a || guardia.position.x < u.da) { guardia.position.x = Math.max(u.da, Math.min(u.a, guardia.position.x)); u.pausa = 1.6; }
    }
    guardia.rotation.y = u.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
    // visione: davanti a sé, entro 6 metri, nella galleria
    const dx = player.x - guardia.position.x, dz = player.z - guardia.position.z, d = Math.hypot(dx, dz);
    const davanti = (dx * u.dir) > 0 && Math.abs(dz) < d * 0.6;
    const inGalleria = cella(player.x, player.z) === "G" || cella(player.x, player.z) === ".";
    let vede = inGalleria && ((d < 6 && davanti && u.pausa <= 0) || d < 1.6);
    allarme = Math.max(0, Math.min(1, allarme + (vede ? dt * 0.9 : -dt * 0.4)));
    const bar = $("#allarme");
    bar.style.width = (allarme * 100) + "%";
    $("#allarme-box").classList.toggle("visibile", allarme > 0.01);
    if (allarme >= 1) preso();
  }

  async function preso() {
    pausa = true; allarme = 0;
    stato.sospetto = Math.min(9, stato.sospetto + 1);
    stato.minuti += 15;
    await scheda(`<h2>Una sentinella ti ha visto!</h2>
      <p>«Sire? A quest'ora fuori dalla vostra camera?» La guardia ti riaccompagna gentilmente nella tua stanza. Hai perso un quarto d'ora... e ora qualcuno sospetta.</p>
      <p class="nota">Consiglio: attraversa la galleria quando la sentinella ti dà le spalle.</p>`, "Riprova");
    player.x = PARTENZA.x; player.z = PARTENZA.z; player.yaw = PARTENZA.yaw;
    pausa = false; clock.getDelta();
  }

  function cercaVicino() {
    vicino = null;
    for (const id of Object.keys(POS_OGGETTI)) {
      if (stato.oggetti.includes(id)) continue;
      const [cx, cz] = POS_OGGETTI[id];
      if (Math.hypot(player.x - cx * C, player.z - cz * C) < 1.9) vicino = id;
    }
    if (Math.hypot(player.x - PORTA.x, player.z - PORTA.z) < 2.2) vicino = "porta";
    const p = $("#prompt");
    if (vicino) {
      p.innerHTML = vicino === "porta" ? "🚪 Arazzo sospetto: <b>esamina</b>" : `${OGGETTI[vicino].icona} <b>${OGGETTI[vicino].nome}</b>: prendi`;
      p.classList.add("visibile"); $("#btn-usa").classList.add("visibile");
    } else { p.classList.remove("visibile"); $("#btn-usa").classList.remove("visibile"); }
  }

  async function usa() {
    if (!attivo || pausa || !vicino) return;
    pausa = true; Audio.clic();
    const id = vicino;
    if (id === "porta") {
      const mancano = ["chiavi", "mappa", "documenti", "travestimenti"].filter(k => !stato.oggetti.includes(k));
      if (!stato.oggetti.includes("chiavi")) {
        await scheda(`<h2>Una porta dietro l'arazzo</h2><p>Dietro l'arazzo c'è una porticina di servizio... chiusa a chiave. Devi trovare le chiavi.</p>`);
      } else if (mancano.length) {
        await scheda(`<h2>La porta segreta si apre</h2><p>La chiave gira. Ma non puoi ancora partire: ti manca ${mancano.map(k => "<b>" + OGGETTI[k].nome.toLowerCase() + "</b>").join(", ")}.</p>`);
      } else {
        stato.oggetti.push("porta"); aggiornaInventario();
        await scheda(`<h2>${OGGETTI.porta.icona} ${OGGETTI.porta.nome}</h2><p>${OGGETTI.porta.testo}</p><p class="fatto"><b>Nella realtà:</b> ${OGGETTI.porta.fatto}</p>`, "Esci dal palazzo");
        ferma(); alFine(); return;
      }
    } else {
      stato.oggetti.push(id);
      oggettiMesh[id].visible = false;
      aggiornaInventario();
      const o = OGGETTI[id];
      await scheda(`<h2>${o.icona} Hai trovato: ${o.nome}</h2><p>${o.testo}</p>
        ${id === "mappa" ? `<div class="mappa-grande">${disegnaMappaViaggio(false)}</div>` : ""}
        <p class="fatto"><b>Nella realtà:</b> ${o.fatto}</p>`, id === "mappa" ? "Ho memorizzato la strada" : "Continua");
    }
    pausa = false; clock.getDelta();
  }

  async function mostraMappa() {
    pausa = true;
    await scheda(`<h2>🗺 La mappa del viaggio</h2><div class="mappa-grande">${disegnaMappaViaggio(false)}</div><p class="nota">Memorizzala: in carrozza non potrai riguardarla.</p>`, "Chiudi");
    pausa = false; clock.getDelta();
  }

  function aggiornaInventario() {
    $("#inventario").innerHTML = Object.entries(OGGETTI).map(([k, o]) =>
      `<span class="slot ${stato.oggetti.includes(k) ? "preso" : ""}" title="${o.nome}">${o.icona}<small>${o.nome}</small></span>`).join("");
    $("#btn-mappa-p").hidden = !stato.oggetti.includes("mappa");
  }

  function ciclo() {
    if (!attivo) return;
    requestAnimationFrame(ciclo);
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;
    if (!pausa) {
      muovi(dt);
      aggiornaGuardia(dt);
      cercaVicino();
      stato.minuti += dt * 0.5; // 2 secondi reali = 1 minuto di gioco
      $("#orologio-p").textContent = formatoOra(stato.minuti);
      const st = STANZE[cella(player.x, player.z)];
      if (st && st.nome !== stanzaAttuale) { stanzaAttuale = st.nome; mostraStanza(st.nome); }
    }
    for (const id of Object.keys(POS_OGGETTI)) {
      const g = oggettiMesh[id]; if (!g.visible) continue;
      g.children[0].rotation.y = t * 1.2; g.children[0].position.y = 1.05 + Math.sin(t * 2 + g.position.x) * 0.08;
    }
    camera.position.set(player.x, 1.65, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0, "YXZ");
    renderer.render(scene, camera);
  }

  let timerStanza = null;
  function mostraStanza(nome) {
    const el = $("#stanza"); el.textContent = nome; el.classList.add("visibile");
    clearTimeout(timerStanza); timerStanza = setTimeout(() => el.classList.remove("visibile"), 2200);
  }

  function avvia(st, fatto) {
    stato = st; alFine = fatto;
    mostraSchermata("palazzo");
    if (!renderer) { costruisci($("#canvas-3d")); collegaComandi(); }
    player.x = PARTENZA.x; player.z = PARTENZA.z; player.yaw = PARTENZA.yaw; player.pitch = 0;
    for (const id of Object.keys(POS_OGGETTI)) oggettiMesh[id].visible = !stato.oggetti.includes(id);
    aggiornaInventario(); ridimensiona();
    attivo = true; pausa = false; allarme = 0; stanzaAttuale = ""; clock.getDelta();
    Audio.avvia("tensione");
    ciclo();
  }
  function ferma() { attivo = false; tasti = {}; }

  // per i test automatici: prende tutto e apre la porta
  function debugCompleta(minuti) { stato.oggetti = ["chiavi", "mappa", "documenti", "travestimenti", "porta"]; if (minuti) stato.minuti = minuti; ferma(); alFine(); }

  return { avvia, ferma, debugCompleta, get pos() { return player; }, teletrasporta(x, z) { player.x = x * C; player.z = z * C; } };
})();

function formatoOra(minuti) {
  const m = Math.round(minuti);
  const giorno = 20 + Math.floor(m / 1440);
  const h = Math.floor((m % 1440) / 60), mm = m % 60;
  return `${giorno} giugno, ${h}:${String(mm).padStart(2, "0")}`;
}
