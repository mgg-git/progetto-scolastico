/*
 * FUGA A VARENNES — motore visual novel (dialoghi, immagini fluttuanti, scelte)
 * Si usa con async/await:  await VN.dici([...]);  const c = await VN.scegli([...]);
 */

const $ = sel => document.querySelector(sel);

const VN = (() => {
  let righe = [], i = 0, scrivendo = false, timer = null, fine = null;

  function scena({ luogo = "", data = "", sfondo = "palazzo", ora = "notte", umore = "silenzio", immagini = [] }) {
    mostraSchermata("vn");
    const sf = $("#vn-sfondo");
    sf.innerHTML = disegnaSfondo(sfondo, ora);
    sf.classList.remove("entra"); void sf.offsetWidth; sf.classList.add("entra");
    $("#vn-luogo").textContent = luogo;
    $("#vn-data").textContent = data;
    // immagini fluttuanti
    const box = $("#vn-immagini");
    box.innerHTML = immagini.map((tipo, k) =>
      `<figure class="fluttua f${k}" style="--d:${k * 0.6}s">${disegnaImmagine(tipo)}</figure>`).join("");
    Audio.avvia(umore);
    $("#scelte").innerHTML = "";
    $("#scelte").classList.remove("visibili");
  }

  function dici(lista) {
    righe = lista.slice(); i = 0;
    $("#scelte").classList.remove("visibili");
    $("#dialogo").hidden = false;
    return new Promise(res => { fine = res; mostra(); });
  }

  function mostra() {
    const riga = righe[i];
    let nome = "", frase = riga, intanto = false;
    if (Array.isArray(riga)) { nome = riga[0]; frase = riga[1]; }
    else if (riga && riga.intanto) { intanto = true; frase = riga.t; }
    const box = $("#dialogo");
    box.classList.toggle("narratore", !nome);
    box.classList.toggle("intanto", intanto);
    $("#vn").classList.toggle("in-intanto", intanto);
    $("#nome").textContent = intanto ? "Nel frattempo · " + riga.intanto : nome;
    const r = $("#ritratto");
    if (!intanto && nome && PERSONAGGI[nome]) {
      const p = PERSONAGGI[nome];
      r.innerHTML = `<div class="medaglione" style="--c:${p.colore}"><span>${p.ini}</span></div><div class="cartiglio">${nome}</div>`;
      r.classList.add("visibile");
    } else r.classList.remove("visibile");
    scrivi(frase);
  }

  function scrivi(frase) {
    const el = $("#testo");
    clearInterval(timer);
    el.dataset.completo = frase;
    el.textContent = "";
    scrivendo = true;
    $("#avanti").classList.remove("pronto");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finito();
    let k = 0;
    timer = setInterval(() => {
      k += 2; el.textContent = frase.slice(0, k);
      if (k >= frase.length) finito();
    }, 22);
  }

  function finito() {
    clearInterval(timer);
    scrivendo = false;
    $("#testo").textContent = $("#testo").dataset.completo;
    $("#avanti").classList.add("pronto");
  }

  function avanza() {
    if (!fine) return;
    if (scrivendo) { finito(); return; }
    if (i < righe.length - 1) { i++; mostra(); return; }
    const f = fine; fine = null;
    $("#avanti").classList.remove("pronto");
    f();
  }

  // mostra le opzioni; ritorna l'opzione scelta
  function scegli(opzioni, domanda) {
    const box = $("#scelte");
    box.innerHTML = (domanda ? `<p class="domanda">${domanda}</p>` : "") +
      opzioni.map((o, k) => `<button class="scelta" data-k="${k}"><span class="num">${k + 1}</span> ${o.t}</button>`).join("");
    box.classList.add("visibili");
    const primo = box.querySelector("button"); if (primo) primo.focus({ preventScroll: true });
    return new Promise(res => {
      box.querySelectorAll("button").forEach(b => b.onclick = () => {
        Audio.clic();
        box.classList.remove("visibili");
        res(opzioni[+b.dataset.k]);
      });
    });
  }

  function attivo() { return !!fine; }

  return { scena, dici, scegli, avanza, attivo };
})();

function mostraSchermata(id) {
  document.querySelectorAll(".schermata").forEach(s => s.classList.toggle("attiva", s.id === id));
}

/* finestra (scheda) che si chiude con un bottone; ritorna una Promise */
function scheda(html, bottone = "Continua") {
  $("#modale-contenuto").innerHTML = html + `<button class="bottone" id="modale-ok">${bottone}</button>`;
  $("#modale").classList.add("aperta");
  return new Promise(res => {
    const chiudi = () => { $("#modale").classList.remove("aperta"); $("#modale-chiudi").onclick = null; res(); };
    $("#modale-ok").onclick = chiudi;
    $("#modale-chiudi").onclick = chiudi;
    $("#modale-ok").focus();
  });
}
