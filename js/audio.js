/*
 * FUGA A VARENNES — audio d'atmosfera generato con la Web Audio API
 * Tre umori: "silenzio", "tensione", "fretta". Nessun file audio necessario.
 */

const Audio = (() => {
  let ctx = null, master = null, attivo = false, umore = null;
  let nodi = [], timer = null;

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
  }

  function rumore(durata) {
    const len = Math.floor(ctx.sampleRate * durata);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function ferma() {
    clearInterval(timer); timer = null;
    nodi.forEach(n => { try { n.stop ? n.stop() : null; n.disconnect(); } catch (e) {} });
    nodi = [];
  }

  // nota di fondo continua (bordone)
  function bordone(freqs, vol) {
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
      o.type = i === 0 ? "sine" : "triangle";
      o.frequency.value = f;
      g.gain.value = vol;
      lfo.frequency.value = 0.07 + i * 0.05;
      lg.gain.value = vol * 0.6;
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(master);
      o.start(); lfo.start();
      nodi.push(o, lfo, g, lg);
    });
  }

  // vento: rumore filtrato che sale e scende
  function vento(vol) {
    const src = ctx.createBufferSource();
    src.buffer = rumore(4); src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 500; f.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = vol;
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = 0.13; lg.gain.value = 250;
    lfo.connect(lg); lg.connect(f.frequency);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(); lfo.start();
    nodi.push(src, lfo, f, g, lg);
  }

  function colpo(t, freq, vol, dur) { // battito / zoccolo
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.5, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function zoccolo(t, vol) {
    const src = ctx.createBufferSource(); src.buffer = rumore(0.08);
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 900;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t);
    colpo(t, 140, vol * 0.6, 0.06);
  }

  function avvia(nuovo) {
    if (!ctx || !attivo) { umore = nuovo; return; }
    if (nuovo === umore && nodi.length) return;
    umore = nuovo;
    ferma();
    if (umore === "silenzio") {
      bordone([98, 147], 0.035);
      vento(0.05);
    } else if (umore === "tensione") {
      bordone([73.4, 110, 116.5], 0.03);
      vento(0.03);
      timer = setInterval(() => { // battito del cuore
        const t = ctx.currentTime + 0.05;
        colpo(t, 60, 0.35, 0.18); colpo(t + 0.25, 55, 0.25, 0.18);
      }, 1100);
    } else if (umore === "fretta") {
      bordone([110, 165], 0.025);
      const rombo = ctx.createBufferSource(); rombo.buffer = rumore(3); rombo.loop = true;
      const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 180;
      const g = ctx.createGain(); g.gain.value = 0.12;
      rombo.connect(f); f.connect(g); g.connect(master); rombo.start();
      nodi.push(rombo, f, g);
      timer = setInterval(() => { // galoppo: ta-ta-tam
        const t = ctx.currentTime + 0.05;
        zoccolo(t, 0.25); zoccolo(t + 0.11, 0.2); zoccolo(t + 0.24, 0.3);
      }, 520);
    }
  }

  function clic() {
    if (!ctx || !attivo) return;
    const t = ctx.currentTime;
    colpo(t, 520, 0.08, 0.08);
  }

  function attiva(on) {
    init();
    if (!ctx) return false;
    attivo = on;
    if (ctx.state === "suspended") ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(on ? 0.9 : 0, ctx.currentTime + 0.6);
    if (on) { const u = umore; umore = null; avvia(u || "silenzio"); }
    else setTimeout(() => { if (!attivo) { ferma(); } }, 700);
    return true;
  }

  return { attiva, avvia, clic, get attivo() { return attivo; } };
})();
