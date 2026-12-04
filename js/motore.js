/*
 * FUGA A VARENNES — motore della visual novel
 */

const SOSPETTO_MAX = 10;
const CHIAVE_SALVATAGGIO = "varennes-salvataggio-v1";

let stato = null;
let righe = [], indiceRiga = 0, scrivendo = false, timerScrittura = null;

const $ = sel => document.querySelector(sel);

function nuovoStato() {
  return { scena: "prologo", sospetto: 0, ritardo: 0, percorso: ["prologo"], scelte: [] };
}

function salva() {
  try { localStorage.setItem(CHIAVE_SALVATAGGIO, JSON.stringify(stato)); } catch (e) {}
}
function carica() {
  try { const s = JSON.parse(localStorage.getItem(CHIAVE_SALVATAGGIO)); return s && SCENE[s.scena] ? s : null; } catch (e) { return null; }
}
function cancellaSalvataggio() {
  try { localStorage.removeItem(CHIAVE_SALVATAGGIO); } catch (e) {}
}

/* ----------------------------- SCHERMATE ----------------------------- */

function mostra(id) {
  document.querySelectorAll(".schermata").forEach(s => s.classList.toggle("attiva", s.id === id));
}

function apriModale(html) {
  $("#modale-contenuto").innerHTML = html;
  $("#modale").classList.add("aperta");
  $("#modale-chiudi").focus();
}
let dopoModale = null; // azione da eseguire quando si chiude la scheda
function chiudiModale() {
  $("#modale").classList.remove("aperta");
  if (dopoModale) { const f = dopoModale; dopoModale = null; f(); }
}

/* ------------------------------ PARTITA ------------------------------ */

function iniziaPartita(continua) {
  stato = (continua && carica()) || nuovoStato();
  mostra("gioco");
  entraScena(stato.scena, true);
}

function testoScena(s) {
  return typeof s.testo === "function" ? s.testo(stato) : s.testo;
}

function nomeCorsia(lane) {
  return lane === 0 ? "Storia vera" : Math.abs(lane) === 1 ? "Variazione" : "Storia alternativa";
}

function entraScena(id, ripresa) {
  const s = SCENE[id];
  stato.scena = id;
  salva();

  $("#sfondo").innerHTML = disegnaSfondo(s.sfondo, s.ora);
  $("#sfondo").classList.remove("entra"); void $("#sfondo").offsetWidth; $("#sfondo").classList.add("entra");
  $("#atto").textContent = s.finale ? "Finale" : s.atto;
  $("#luogo").textContent = s.luogo;
  $("#data").textContent = s.data;
  aggiornaIndicatori();
  Audio.avvia(s.umore);

  righe = testoScena(s).slice();
  indiceRiga = 0;
  $("#scelte").innerHTML = "";
  $("#scelte").classList.remove("visibili");
  mostraRiga();
}

function aggiornaIndicatori() {
  const s = SCENE[stato.scena];
  const pct = Math.min(100, stato.sospetto / SOSPETTO_MAX * 100);
  $("#barra-sospetto").style.width = pct + "%";
  $("#barra-sospetto").classList.toggle("pericolo", stato.sospetto >= 7);
  $("#val-sospetto").textContent = stato.sospetto + "/" + SOSPETTO_MAX;
  const r = Math.max(0, stato.ritardo);
  $("#val-ritardo").textContent = r === 0 ? "in orario" : "+" + String(r).replace(".", ",") + " h";
  // corsia del rombo
  document.querySelectorAll("#corsie span").forEach(el => {
    el.classList.toggle("qui", Number(el.dataset.l) === s.lane);
  });
  $("#nome-corsia").textContent = nomeCorsia(s.lane);
  $("#nome-corsia").className = "corsia-" + Math.abs(s.lane);
}

function mostraRiga() {
  const riga = righe[indiceRiga];
  const box = $("#dialogo");
  const ritratto = $("#ritratto");
  let nome = "", frase = riga, intanto = false;
  if (Array.isArray(riga)) { nome = riga[0]; frase = riga[1]; }
  else if (riga && riga.intanto) { intanto = true; frase = riga.t; }
  box.classList.toggle("narratore", !nome);
  box.classList.toggle("intanto", intanto);
  $("#gioco").classList.toggle("in-intanto", intanto);
  $("#nome").textContent = intanto ? "Nel frattempo · " + riga.intanto : nome;
  if (!intanto && nome && PERSONAGGI[nome]) {
    const p = PERSONAGGI[nome];
    ritratto.innerHTML = `<div class="medaglione" style="--c:${p.colore}"><span>${p.ini}</span></div><div class="cartiglio">${nome}</div>`;
    ritratto.classList.add("visibile");
  } else {
    ritratto.classList.remove("visibile");
  }
  scriviTesto(frase);
}

function scriviTesto(frase) {
  const el = $("#testo");
  clearInterval(timerScrittura);
  el.textContent = "";
  scrivendo = true;
  $("#avanti").classList.remove("pronto");
  let i = 0;
  const veloce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (veloce) { el.textContent = frase; fineScrittura(); return; }
  timerScrittura = setInterval(() => {
    i += 2;
    el.textContent = frase.slice(0, i);
    if (i >= frase.length) fineScrittura();
  }, 22);
  el.dataset.completo = frase;
}

function fineScrittura() {
  clearInterval(timerScrittura);
  scrivendo = false;
  const el = $("#testo");
  if (el.dataset.completo) el.textContent = el.dataset.completo;
  if (indiceRiga >= righe.length - 1) mostraScelte();
  else $("#avanti").classList.add("pronto");
}

function avanza() {
  if ($("#modale").classList.contains("aperta")) return;
  if (scrivendo) { fineScrittura(); return; }
  if (indiceRiga < righe.length - 1) { indiceRiga++; mostraRiga(); }
}

function mostraScelte() {
  const s = SCENE[stato.scena];
  const box = $("#scelte");
  box.innerHTML = "";
  if (s.finale) {
    const b = document.createElement("button");
    b.className = "scelta speciale";
    b.textContent = "Scopri il tuo punteggio storico →";
    b.onclick = () => { Audio.clic(); mostraRisultato(); };
    box.appendChild(b);
  } else {
    (s.scelte || []).filter(c => !c.se || c.se(stato)).forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "scelta";
      b.innerHTML = `<span class="num">${i + 1}</span> ${c.t}`;
      b.onclick = () => scegli(c);
      box.appendChild(b);
    });
  }
  box.classList.add("visibili");
  const primo = box.querySelector("button"); if (primo) primo.focus({ preventScroll: true });
}

function scegli(c) {
  Audio.clic();
  const da = SCENE[stato.scena];
  stato.scelte.push({ scena: stato.scena, testo: c.t, h: !!c.h, fatto: da.fatto });
  if (c.ef) {
    stato.sospetto = Math.max(0, stato.sospetto + (c.ef.sospetto || 0));
    stato.ritardo = Math.max(0, stato.ritardo + (c.ef.ritardo || 0));
  }
  let prossima = c.vai;
  // regola del sospetto: se tutti hanno capito chi siete, la fuga finisce
  if (stato.sospetto >= SOSPETTO_MAX && !SCENE[prossima].finale) prossima = "fine_sospetto";
  stato.percorso.push(prossima);
  aggiornaIndicatori();

  // scheda storica dopo la scelta
  if ($("#opzione-schede").checked && da.fatto) {
    const esito = c.h
      ? `<p class="esito giusto">✔ Hai seguito la storia vera.</p>`
      : `<p class="esito diverso">✎ Hai cambiato la storia.</p>`;
    apriModale(`<h2>Cosa accadde davvero</h2>${esito}<p>${da.fatto}</p>
      <button class="bottone" onclick="chiudiModale()">Continua</button>`);
    dopoModale = () => entraScena(prossima);
  } else {
    entraScena(prossima);
  }
}

/* ------------------------------ RISULTATO ----------------------------- */

function calcolaPunteggio() {
  const valoreCorsia = { 0: 100, 1: 50, 2: 0 };
  const visitate = stato.percorso.map(id => SCENE[id]);
  // la storia vera dura 15 scene e 14 scelte: una fuga finita prima conta le tappe mancanti come "non storiche"
  const LUNGHEZZA_VERA = 15, SCELTE_VERE = 14;
  const corsie = visitate.reduce((a, s) => a + valoreCorsia[Math.abs(s.lane)], 0) / Math.max(visitate.length, LUNGHEZZA_VERA);
  const tot = Math.max(stato.scelte.length, SCELTE_VERE);
  const storiche = stato.scelte.filter(c => c.h).length;
  const scelte = storiche / tot * 100;
  return { totale: Math.round(corsie * 0.5 + scelte * 0.5), corsie: Math.round(corsie), scelte: Math.round(scelte), storiche, tot };
}

function giudizio(p) {
  if (p >= 90) return ["Storico impeccabile", "Hai rivissuto la fuga quasi esattamente come andò. Gli storici sarebbero fieri di te."];
  if (p >= 70) return ["Fedele alla storia", "Hai seguito la storia vera, con qualche piccola deviazione."];
  if (p >= 45) return ["Storia riscritta in parte", "Ti sei spostato spesso sulle linee parallele del rombo."];
  if (p >= 20) return ["Storia alternativa", "Hai cambiato molti eventi: la tua fuga è molto diversa da quella reale."];
  return ["Fantastoria", "Hai riscritto la storia di Francia! Gioca di nuovo e prova a seguire la linea centrale."];
}

function mostraRisultato() {
  const fin = SCENE[stato.scena];
  const p = calcolaPunteggio();
  const [titolo, desc] = giudizio(p.totale);
  cancellaSalvataggio();
  Audio.avvia("silenzio");

  const deviazioni = stato.scelte.filter(c => !c.h);
  const listaDev = deviazioni.length
    ? deviazioni.map(c => `<li><strong>${SCENE[c.scena].luogo}</strong>: hai scelto «${c.testo}».<br><span>${c.fatto || ""}</span></li>`).join("")
    : `<li>Nessuna! Hai fatto sempre la scelta storica.</li>`;

  $("#risultato-contenuto").innerHTML = `
    <p class="sopratitolo">Finale: ${fin.finale}</p>
    <div class="punteggio" style="--p:${p.totale}">
      <div class="cerchio"><span>${p.totale}%</span></div>
      <div>
        <h2>${titolo}</h2>
        <p>${desc}</p>
        <p class="dettaglio">Tempo passato sulla linea della storia vera: <b>${p.corsie}%</b><br>
        Scelte storiche: <b>${p.storiche} su ${p.tot}</b> (${p.scelte}%)</p>
        ${stato.percorso.length < 15 ? `<p class="dettaglio">La tua fuga è finita prima della storia vera: le tappe mancanti contano come perse.</p>` : ""}
      </div>
    </div>
    <h3>Il tuo percorso nel rombo</h3>
    <div class="mappa-box">${disegnaRombo(SCENE, stato.percorso, { anima: true })}</div>
    <p class="legenda"><span class="l-vero"></span> storia vera &nbsp; <span class="l-tuo"></span> il tuo percorso &nbsp; ◆ finali</p>
    <h3>Cosa accadde davvero</h3>
    <p>${fin.fatto}</p>
    <h3>Dove hai cambiato la storia</h3>
    <ul class="deviazioni">${listaDev}</ul>
    <div class="azioni">
      <button class="bottone" onclick="iniziaPartita(false)">Gioca ancora</button>
      <button class="bottone secondario" onclick="apriDossier()">Dossier storico</button>
      <button class="bottone secondario" onclick="mostra('titolo'); aggiornaTitolo()">Menu</button>
    </div>`;
  mostra("risultato");
  $("#risultato").scrollTop = 0;
}

/* ---------------------------- PAGINE EXTRA ---------------------------- */

function apriDossier() {
  const crono = CRONOLOGIA.map(([d, e]) => `<tr><th>${d}</th><td>${e}</td></tr>`).join("");
  const fonti = FONTI.map(([n, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : n}</li>`).join("");
  apriModale(`
    <h2>Dossier storico</h2>
    <h3>I protagonisti</h3>
    <ul class="protagonisti">
      <li><b>Luigi XVI</b>: re di Francia; nel viaggio è «monsieur Durand», intendente.</li>
      <li><b>Maria Antonietta</b>: la regina; si traveste da governante, «Madame Rochet».</li>
      <li><b>Madame de Tourzel</b>: governante dei figli del re; finge di essere la baronessa russa di Korff.</li>
      <li><b>Madame Élisabeth</b>: sorella del re.</li>
      <li><b>Il Delfino Luigi Carlo</b> (6 anni) e <b>Madame Royale</b> (12 anni): i figli del re.</li>
      <li><b>Axel von Fersen</b>: nobile svedese, amico della regina, organizzatore della fuga.</li>
      <li><b>Marchese di Bouillé</b>: generale che aspetta il re a Montmédy.</li>
      <li><b>Duca di Choiseul</b>: comanda gli ussari a Pont-de-Somme-Vesle.</li>
      <li><b>Jean-Baptiste Drouet</b>: mastro di posta di Sainte-Menehould, riconosce il re.</li>
      <li><b>Jean-Baptiste Sauce</b>: droghiere e procuratore del comune di Varennes.</li>
    </ul>
    <h3>Cronologia</h3>
    <table class="cronologia">${crono}</table>
    <p class="nota">Le fonti non sono sempre d'accordo sugli orari: per esempio il riconoscimento a Sainte-Menehould è collocato da alcuni nel pomeriggio, da altri verso le 20.</p>
    <h3>Fonti</h3>
    <ul>${fonti}</ul>
    <button class="bottone" onclick="chiudiModale()">Chiudi</button>`);
}

function apriIstruzioni() {
  apriModale(`
    <h2>Come si gioca</h2>
    <p>Guidi le decisioni della famiglia reale durante la fuga da Parigi, nel giugno 1791. Tocca il riquadro del testo per andare avanti, poi scegli cosa fare.</p>
    <h3>Il rombo</h3>
    <p>La storia è fatta a rombo. La <b>linea centrale</b>, la più lunga, è la <b>storia vera</b>. Sopra e sotto ci sono linee parallele più corte: le <b>variazioni</b> e le <b>storie alternative</b>. Con le tue scelte ti sposti tra le linee. Dalle variazioni puoi ancora tornare alla storia vera. I finali sono tre: <b>la storia vera</b>, <b>l'arresto</b> e <b>rapiti dalla Confraternita</b>. Qualunque strada prendi, arrivi sempre a uno di questi.</p>
    <div class="mappa-box">${disegnaRombo(SCENE, [])}</div>
    <h3>Nel frattempo…</h3>
    <p>I riquadri tratteggiati con la clessidra ⧗ mostrano cosa succede <b>nello stesso momento</b> in un altro luogo: a Parigi, nei boschi, tra i soldati che dovrebbero proteggerti.</p>
    <h3>Sospetto e ritardo</h3>
    <p><b>Sospetto</b>: quanto la gente ha capito chi siete. Se arriva a ${SOSPETTO_MAX}, venite riconosciuti.<br>
    <b>Ritardo</b>: le ore perse rispetto al piano. Se arrivi troppo tardi, la scorta non ti aspetterà.</p>
    <h3>Punteggio storico</h3>
    <p>Alla fine scopri quanto hai rispettato la storia: metà del punteggio viene da quanto sei rimasto sulla linea centrale, metà da quante scelte storiche hai fatto. Se la tua fuga finisce prima del tempo, le tappe che mancano contano come perse.</p>
    <button class="bottone" onclick="chiudiModale()">Ho capito</button>`);
}

function aggiornaTitolo() {
  $("#btn-continua").hidden = !carica();
}

/* ------------------------------ AVVIO ------------------------------ */

function aggiornaAudioBtn() {
  const b = $("#btn-audio");
  b.textContent = Audio.attivo ? "🔊" : "🔇";
  b.setAttribute("aria-label", Audio.attivo ? "Disattiva audio" : "Attiva audio");
}

document.addEventListener("DOMContentLoaded", () => {
  aggiornaTitolo();
  $("#btn-inizia").onclick = () => { if (!Audio.attivo) { Audio.attiva(true); aggiornaAudioBtn(); } cancellaSalvataggio(); iniziaPartita(false); };
  $("#btn-continua").onclick = () => { if (!Audio.attivo) { Audio.attiva(true); aggiornaAudioBtn(); } iniziaPartita(true); };
  $("#btn-istruzioni").onclick = apriIstruzioni;
  $("#btn-dossier").onclick = apriDossier;
  $("#btn-dossier2").onclick = apriDossier;
  $("#btn-mappa").onclick = () => apriModale(`<h2>La tua posizione nel rombo</h2><div class="mappa-box">${disegnaRombo(SCENE, stato.percorso)}</div><p class="legenda"><span class="l-vero"></span> storia vera &nbsp; <span class="l-tuo"></span> il tuo percorso finora</p><button class="bottone" onclick="chiudiModale()">Torna al gioco</button>`);
  $("#btn-menu").onclick = () => { mostra("titolo"); aggiornaTitolo(); };
  $("#btn-audio").onclick = () => { Audio.attiva(!Audio.attivo); aggiornaAudioBtn(); };
  $("#modale-chiudi").onclick = chiudiModale;
  $("#modale").addEventListener("click", e => { if (e.target.id === "modale") chiudiModale(); });
  $("#palco").addEventListener("click", e => { if (!e.target.closest("button")) avanza(); });

  document.addEventListener("keydown", e => {
    if ($("#modale").classList.contains("aperta")) {
      if (e.key === "Escape") chiudiModale();
      return;
    }
    if (!$("#gioco").classList.contains("attiva")) return;
    if (e.key === " " || e.key === "Enter") {
      if (document.activeElement && document.activeElement.classList.contains("scelta")) return;
      e.preventDefault(); avanza();
    }
    const n = parseInt(e.key, 10);
    if (n >= 1) { const b = document.querySelectorAll("#scelte.visibili .scelta")[n - 1]; if (b) b.click(); }
  });
  aggiornaAudioBtn();
});
