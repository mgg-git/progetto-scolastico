/*
 * FUGA A VARENNES — flusso del gioco
 * Intro → palazzo 3D → (carrozza | a piedi) → Varennes → finale e punteggio storico
 */

const PIANO_USCITA = 23 * 60 + 30;   // il piano: uscire dal palazzo alle 23:30 del 20 giugno
const PIANO_VARENNES = 1185;          // arrivo previsto a Varennes: 19:45 del 21 giugno

let stato = null;

function nuovoStato() {
  return {
    minuti: 23 * 60, oggetti: [], sospetto: 0, ritardo: 0, modo: null,
    errori: 0, corrette: 0, scelte: [], scorta: false, drouetFermato: false, fersen: false,
    partenza: null, diario: {}, finale: null,
  };
}

/* orario del viaggio in carrozza: orario del piano + ritardo */
const oraViaggio = piano => formatoOra(1440 + piano + stato.ritardo * 60);

function aggiornaHudVN() {
  $("#hud-sospetto").style.width = Math.min(100, stato.sospetto * 10) + "%";
  $("#hud-sospetto").classList.toggle("pericolo", stato.sospetto >= 7);
  $("#hud-sospetto-val").textContent = stato.sospetto + "/10";
  const r = Math.max(0, Math.round(stato.ritardo * 4) / 4);
  $("#hud-ritardo").textContent = r === 0 ? "in orario" : "+" + String(r).replace(".", ",") + " h";
}

function effetti(ef = {}) {
  stato.sospetto = Math.max(0, stato.sospetto + (ef.sospetto || 0));
  stato.ritardo = Math.max(0, stato.ritardo + (ef.ritardo || 0));
  aggiornaHudVN();
}

/* registra una scelta e mostra la scheda "Cosa accadde davvero" */
async function registra(c, fatto) {
  stato.scelte.push({ testo: c.t, h: !!c.h, fatto });
  effetti(c.ef);
  if ($("#opzione-schede").checked && fatto) {
    await scheda(`<h2>Cosa accadde davvero</h2>${c.h
      ? `<p class="esito giusto">✔ Hai seguito la storia vera.</p>`
      : `<p class="esito diverso">✎ Hai cambiato la storia.</p>`}<p>${fatto}</p>`);
  }
}

async function bivio(opzioni, fatto, domanda) {
  const c = await VN.scegli(opzioni, domanda);
  await registra(c, fatto);
  return c;
}

/* ================================ PARTITA ================================ */

async function nuovaPartita() {
  stato = nuovoStato();
  aggiornaHudVN();
  $("#vn-hud").hidden = true;
  await intro();
  Palazzo.avvia(stato, dopoPalazzo);
}

let saltaIntro = false;
async function intro() {
  saltaIntro = false;
  $("#btn-salta").hidden = false;
  for (const parte of INTRO) {
    if (saltaIntro) break;
    VN.scena(parte);
    await VN.dici(parte.testo);
  }
  $("#btn-salta").hidden = true;
}

async function dopoPalazzo() {
  stato.partenza = stato.minuti;
  stato.ritardo = Math.max(0, (stato.minuti - PIANO_USCITA) / 60);
  stato.diario.partenza = formatoOra(stato.minuti);
  $("#vn-hud").hidden = false;
  aggiornaHudVN();

  VN.scena({ luogo: "Cortile delle Tuileries", data: formatoOra(stato.minuti), sfondo: "palazzo", ora: "notte", umore: "tensione", immagini: ["strada"] });
  await VN.dici([
    "La porticina si richiude alle tue spalle. Sei fuori, nel buio del cortile, con la giacca grigia e il cappello tondo da valletto.",
    stato.ritardo > 0.6
      ? "Sei in ritardo sul piano. Nella realtà accadde lo stesso: la regina si perse nelle strade intorno al Louvre e raggiunse il fiacre solo verso le 0:30."
      : "Sei in anticipo sulla storia vera: nella realtà la famiglia salì sul fiacre solo verso le 0:30, con un'ora di ritardo.",
    ["Fersen", "(travestito da cocchiere, dal fiacre) Maestà, presto! Il fiacre è qui, e la berlina ci aspetta fuori città."],
    "Hai due modi per fuggire.",
  ]);
  const c = await bivio([
    { t: "In carrozza: il fiacre di Fersen, poi la grande berlina", h: true, modo: "carrozza" },
    { t: "A piedi, attraverso il labirinto dei vicoli di Parigi", h: false, modo: "piedi" },
  ], "La famiglia uscì da Parigi su un fiacre guidato da Fersen e, fuori città, salì su una grande berlina a sei cavalli: comoda, ma lenta e vistosa.");
  stato.modo = c.modo;
  stato.diario.mezzo = c.modo === "carrozza" ? "In carrozza (fiacre e berlina)" : "A piedi nei vicoli";
  if (c.modo === "carrozza") await viaggioCarrozza();
  else {
    await VN.dici(["Niente carrozze: troppo rumorose. Vi infilate nei vicoli bui, a piccoli gruppi. Dovete raggiungere la barriera Saint-Martin, a nord-est."]);
    Labirinto.avvia(stato, ok => ok ? dopoVicoli() : finale("prigionia"));
  }
}

/* ============================= IN CARROZZA ============================= */

async function viaggioCarrozza() {
  for (let i = 0; i < PERCORSO.length; i++) {
    const tappa = PERCORSO[i];
    const continua = await eventoTappa(i, tappa);
    if (continua === false) return;
    if (stato.sospetto >= 10) return finale("prigionia");

    // dove si va adesso? (bisogna ricordare la mappa)
    const opzioni = [tappa.giusta, ...tappa.sbagliate].map(t => ({ t, giusta: t === tappa.giusta }));
    for (let k = opzioni.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [opzioni[k], opzioni[j]] = [opzioni[j], opzioni[k]]; }
    const scelta = await VN.scegli(opzioni, `🗺 Da ${tappa.da}: dove dici di andare al postiglione?`);
    stato.scelte.push({ testo: "Da " + tappa.da + " verso " + scelta.t, h: scelta.giusta, fatto: "Da " + tappa.da + " la berlina andò verso " + tappa.giusta + "." });
    if (scelta.giusta) {
      stato.corrette++;
    } else {
      stato.errori++;
      const rischio = (tappa.rischio && tappa.rischio[scelta.t]) || 1;
      effetti({ ritardo: 1, sospetto: rischio });
      await VN.dici([`Verso ${scelta.t}... ${tappa.deviazione}`, `Tornate indietro sulla strada giusta, verso ${tappa.giusta}. Avete perso un'ora.`]);
      if (stato.sospetto >= 10) return finale("prigionia");
    }
  }
  stato.diario.percorso = stato.errori === 0 ? "Strada giusta: 10 tappe su 10" : `${stato.corrette} tappe giuste su 10 (${stato.errori} errori)`;

  // esito del viaggio
  if (stato.errori === 0) {
    await scheda(`<h2>Strada giusta!</h2><p>Hai ricordato ogni tappa della mappa, proprio come la percorse la berlina nel 1791.</p>`, "Verso Varennes");
  } else {
    await scheda(`<h2>Strada sbagliata... ma sei ancora libero</h2><p>Hai sbagliato ${stato.errori} ${stato.errori === 1 ? "tappa" : "tappe"} e perso tempo, ma riesci comunque a scappare e ad arrivare vicino a Varennes.</p>`, "Verso Varennes");
  }
  await varennes();
}

async function eventoTappa(i, tappa) {
  const ora = oraViaggio(tappa.piano);
  switch (i) {
    case 0:
      VN.scena({ luogo: "Petit Carrousel", data: ora, sfondo: "strada_citta", ora: "notte", umore: "tensione" });
      effetti({ ritardo: 0.5 });
      await VN.dici([
        "Il fiacre parte. Dentro ci sono i bambini, Madame de Tourzel, Madame Élisabeth e la regina. Fersen, a cassetta, fa giri a vuoto per le strade per depistare eventuali spie.",
        ["Fersen", "Maestà, al postiglione dovrete dire voi la strada: io conosco Parigi, ma il piano l'avete studiato voi."],
      ]);
      return;
    case 1:
      VN.scena({ luogo: "Barriera Saint-Martin", data: ora, sfondo: "strada", ora: "notte", umore: "fretta" });
      await VN.dici([
        "Fuori dalla barriera aspetta la grande berlina verde e gialla a sei cavalli. La famiglia passa dal fiacre alla berlina porta a porta, senza mettere piede a terra.",
        "Tre ex guardie del corpo in livrea gialla, Malden, Moustier e Valory, fanno da corrieri.",
      ]);
      return;
    case 2: {
      VN.scena({ luogo: "Bondy, primo cambio di cavalli", data: ora, sfondo: "strada", ora: "notte", umore: "silenzio" });
      await VN.dici([
        "A Bondy si unisce il cabriolet con le due cameriere. È il momento di salutare Fersen.",
        ["Fersen", "Maestà, posso venire con voi fino a Montmédy, se lo ordinate."],
      ]);
      const c = await bivio([
        { t: "Ringrazia Fersen e lascialo partire per Bruxelles", h: true },
        { t: "Chiedi a Fersen di restare: conosce i piani della scorta", h: false, ef: { ritardo: -0.25 } },
      ], "Il re non volle che Fersen, uno straniero, li accompagnasse oltre Bondy. Fersen partì per Bruxelles, e sulla berlina nessuno conosceva bene gli orari concordati con la scorta.");
      stato.fersen = !c.h;
      return;
    }
    case 3:
      VN.scena({ luogo: "Claye e Meaux", data: ora, sfondo: "strada", ora: "alba", umore: "fretta" });
      await VN.dici([
        "La berlina corre verso est. Il cielo comincia a schiarire. I bambini dormono, il re legge le tappe del viaggio a mente.",
      ]);
      return;
    case 4: {
      VN.scena({ luogo: "Montmirail", data: ora, sfondo: "campagna", ora: "alba", umore: "silenzio" });
      effetti({ ritardo: 0.75 });
      await VN.dici([
        "Alle prime luci si rompono le tirelle, le cinghie che legano i cavalli alla berlina. Bisogna riparare: si perde quasi un'ora.",
        { intanto: "Parigi, ore 7 circa", t: "Alle Tuileries un valletto trova il letto del re vuoto. Suonano le campane, la folla invade il palazzo, Lafayette manda corrieri su tutte le strade che escono dalla città." },
        ["Contadino", "Bella carrozza, monsieur! Andate lontano?"],
      ]);
      await bivio([
        { t: "Scendi a chiacchierare con i contadini", h: true, ef: { ritardo: 0.5, sospetto: 1 } },
        { t: "Resta nascosto nella berlina con le tendine abbassate", h: false },
      ], "Durante i cambi di cavalli il re scese più volte a sgranchirsi le gambe e a parlare con i contadini: era sollevato di essere lontano da Parigi.");
      return;
    }
    case 5: {
      VN.scena({ luogo: "Étoges, Fromentières, Chaintrix", data: ora, sfondo: "villaggio", ora: "giorno", umore: "tensione" });
      effetti({ ritardo: 0.25 });
      await VN.dici([
        "A Chaintrix il mastro di posta guarda a lungo il viaggiatore in grigio... e lo riconosce. Ma non dice nulla.",
      ]);
      await bivio([
        { t: "Ringrazialo con un dono d'argento e riparti", h: true, ef: { sospetto: 1 } },
        { t: "Riparti subito senza dire nulla", h: false },
      ], "A Chaintrix il re fu riconosciuto ma non fermato. Secondo i racconti, la famiglia lasciò in regalo degli oggetti d'argento.");
      return;
    }
    case 6: {
      VN.scena({ luogo: "Châlons-sur-Marne", data: ora, sfondo: "villaggio", ora: "giorno", umore: "tensione", immagini: [] });
      await VN.dici([
        "Châlons, la città più grande del viaggio. La gente si raduna intorno alla berlina, saluta e applaude i viaggiatori.",
        { intanto: "Pont-de-Somme-Vesle, nelle stesse ore", t: "Il duca di Choiseul aspetta con 40 ussari. Intorno a lui i contadini si armano e la campana suona a martello: credono che i soldati siano venuti a riscuotere le tasse. Se la berlina non arriva presto, se ne andrà." },
      ]);
      await bivio([
        { t: "Resta calmo e lascia che cambino i cavalli in fretta", h: true },
        { t: "Saluta la folla dal finestrino", h: false, ef: { sospetto: 2 } },
      ], "La berlina passò da Châlons tra le 16 e le 16:30 con quasi tre ore di ritardo. La popolazione applaudì, ma nessuno la fermò.");
      effetti({ ritardo: 0.5 }); // salite e cavalli stanchi
      return;
    }
    case 7: {
      VN.scena({ luogo: "Pont-de-Somme-Vesle", data: ora, sfondo: "campagna", ora: "tramonto", umore: "tensione" });
      // Choiseul se ne andò alle 17:30, cioè 3 ore dopo l'orario previsto (14:30)
      if (stato.ritardo < 3) {
        stato.scorta = true;
        stato.diario.scorta = "La scorta di Choiseul c'è!";
        await VN.dici([
          "Ecco il ponte. E là, sulla collina, i mantelli blu degli ussari di Lauzun!",
          ["Choiseul", "Maestà! Siete arrivati prima che dovessi andarmene. I miei 40 ussari sono ai vostri ordini."],
        ]);
        await scheda(`<h2>Hai cambiato la storia</h2><p class="esito diverso">✎ Sei arrivato prima delle 17:30.</p><p>Nella realtà Choiseul, circondato da contadini armati, ritirò i suoi ussari alle 17:30. La berlina arrivò verso le 18: mezz'ora dopo.</p>`);
      } else {
        stato.diario.scorta = "Nessuna scorta: Choiseul se n'era andato";
        await VN.dici([
          "Ecco il ponte. Ma dove dovevano esserci gli ussari del duca di Choiseul... non c'è nessuno.",
          "Verso le 17:30, circondato da contadini armati e credendo che la famiglia non sarebbe più arrivata, Choiseul se n'è andato.",
          ["Maria Antonietta", "Siamo soli."],
        ]);
        await bivio([
          { t: "Prosegui senza scorta verso Sainte-Menehould", h: true },
          { t: "Aspetta che gli ussari tornino", h: false, ef: { ritardo: 1, sospetto: 2 } },
        ], "La berlina arrivò a Pont-de-Somme-Vesle verso le 18 e proseguì senza scorta.");
      }
      return;
    }
    case 8: {
      VN.scena({ luogo: "Sainte-Menehould", data: ora, sfondo: "villaggio", ora: "tramonto", umore: "tensione" });
      await VN.dici([
        "Sainte-Menehould. Il mastro di posta, Jean-Baptiste Drouet, ex dragone di 28 anni, guarda dentro la berlina.",
        "Tira fuori un assegnato da 50 lire. Sulla banconota c'è il profilo del re.",
        ["Drouet", "(tra sé) Non può essere..."],
        { intanto: "Strada di Châlons, nelle stesse ore", t: "I corrieri dell'Assemblea, Romeuf e Bayon, galoppano verso est con l'ordine di fermare il re." },
      ]);
      const c = await bivio([
        { t: "Tieni la testa bassa e riparti in fretta verso Clermont", h: true, ef: { sospetto: 2 } },
        { t: "Ordina ai soldati di trattenere il mastro di posta", h: false },
      ], "Tra le 19:30 e le 20 Drouet riconobbe il re confrontandolo con un assegnato. Vedendo i dragoni prepararsi a seguire la berlina diede l'allarme, e alle 21 partì all'inseguimento con Jean Guillaume.");
      if (!c.h) {
        if (stato.scorta) {
          stato.drouetFermato = true; effetti({ sospetto: 2 });
          stato.diario.drouet = "Drouet trattenuto dagli ussari";
          await VN.dici(["Gli ussari di Choiseul circondano Drouet e lo chiudono nella sua stalla. Nessuno inseguirà la berlina... per ora."]);
        } else {
          effetti({ sospetto: 4 });
          stato.diario.drouet = "Hai provato a fermare Drouet, ma la folla ha disarmato i dragoni";
          await VN.dici(["I pochi dragoni esitano. Intorno a loro la gente grida «Viva la Nazione!» e li disarma. Drouet sparisce nella notte."]);
        }
      } else stato.diario.drouet = "Drouet ti riconosce e parte all'inseguimento";
      return;
    }
    case 9: {
      VN.scena({ luogo: "Clermont-en-Argonne", data: ora, sfondo: "villaggio", ora: "notte", umore: "tensione" });
      await VN.dici([
        "Clermont. Il colonnello conte di Damas ha 145 dragoni. Ma le strade sono piene di gente sospettosa.",
        ["Damas", "Sire, se muovo i miei uomini la folla si ribellerà. È meglio che proseguiate da solo."],
        stato.drouetFermato
          ? { intanto: "Sainte-Menehould, nello stesso momento", t: "Drouet batte i pugni contro la porta della stalla dove l'hanno chiuso. Nessuno lo sente." }
          : { intanto: "Nei boschi dell'Argonne, nello stesso momento", t: "Drouet e Guillaume sanno che la berlina ha preso la strada di Varennes. Tagliano per i boschi, al galoppo nel buio, per arrivare prima di lei." },
      ]);
      await bivio([
        { t: "Prosegui senza i dragoni di Damas", h: true },
        { t: "Ordina a Damas di scortarti con tutti i suoi dragoni", h: false, ef: { sospetto: 2 } },
      ], "Verso le 21:30 Damas non mosse la scorta per timore della folla. Quando più tardi diede l'ordine di partire, i suoi dragoni si rifiutarono.");
      return;
    }
  }
}

/* ============================== A PIEDI ============================== */

async function dopoVicoli() {
  stato.diario.percorso = "A piedi nei vicoli di Parigi, poi a cavallo";
  stato.diario.scorta = "Nessuna scorta: la scorta aspettava una berlina";
  stato.ritardo = Math.max(0, (stato.minuti - PIANO_USCITA) / 60) + 1;
  $("#vn-hud").hidden = false; aggiornaHudVN();
  VN.scena({ luogo: "Barriera Saint-Martin", data: formatoOra(stato.minuti), sfondo: "strada", ora: "alba", umore: "fretta" });
  await VN.dici([
    "Ce l'hai fatta: la barriera Saint-Martin è alle tue spalle. Fuori città un servitore di Fersen vi aspetta con dei cavalli da sella.",
    "Senza la berlina, la famiglia cavalca verso est tutto il giorno: Meaux, Montmirail, Châlons. I bambini sono esausti.",
  ]);
  VN.scena({ luogo: "Sainte-Menehould", data: formatoOra(1440 + 975 + stato.ritardo * 60), sfondo: "villaggio", ora: "tramonto", umore: "tensione" });
  await VN.dici(["A Sainte-Menehould, mentre cambiate i cavalli, il mastro di posta Drouet guarda a lungo il cavaliere grassottello con il cappello tondo..."]);
  const c = await bivio([
    { t: "Abbassa il cappello e riparti al galoppo", h: true, ef: { sospetto: 2 } },
    { t: "Dividetevi: il re prende un sentiero nel bosco", h: false, ef: { ritardo: 1 } },
  ], "Drouet riconobbe il re a Sainte-Menehould e partì all'inseguimento verso Varennes.");
  stato.diario.drouet = c.h ? "Drouet ti riconosce e parte all'inseguimento" : "Hai evitato Drouet nel bosco, perdendo tempo";
  await varennes();
}

/* ============================== VARENNES ============================== */

async function varennes() {
  if (stato.sospetto >= 10) return finale("prigionia");
  const ora = formatoOra(1440 + PIANO_VARENNES + stato.ritardo * 60);
  VN.scena({ luogo: "Varennes-en-Argonne", data: ora, sfondo: "ponte", ora: "notte", umore: "tensione", immagini: [] });

  const ponteLibero = stato.scorta && (stato.drouetFermato || stato.ritardo < 2.5);
  if (ponteLibero) {
    await VN.dici([
      "Varennes, divisa in due dal fiume Aire. Questa volta i cavalli freschi sono pronti nella città bassa, e gli ussari di Lauzun aspettano di là dal ponte.",
      ["Choiseul", "Maestà, il ponte è libero! Dall'altra parte c'è la strada per Dun, Stenay e Montmédy."],
    ]);
    const c = await bivio([
      { t: "Attraversa subito il ponte, senza fermarti", h: false },
      { t: "Fermati a far riposare i bambini", h: false, ef: { ritardo: 1 } },
    ], "Nella realtà, a Varennes la berlina non trovò né i cavalli né la scorta: il cambio era stato spostato nella città bassa senza avvisare nessuno.");
    if (c.t.startsWith("Attraversa")) { stato.diario.varennes = "Hai attraversato il ponte prima dell'arrivo di Drouet"; return finale("bouille"); }
    await VN.dici(["Mentre i bambini dormono, due cavalieri arrivano al galoppo dal bosco..."]);
  }

  await VN.dici([
    "Varennes. I cavalli di ricambio non ci sono: sono stati spostati nella città bassa, al di là del ponte, e nessuno lo ha detto ai viaggiatori.",
    "Due cavalieri passano di corsa: sono Drouet e Guillaume. Svegliano il procuratore del comune, il droghiere Jean-Baptiste Sauce, e sbarrano il ponte sull'Aire con un carro.",
    ["Sauce", "Signori, i passaporti, prego. Ordini della municipalità."],
  ]);
  const c = await bivio([
    { t: "Mostra il passaporto della baronessa di Korff", h: true },
    { t: "Ordina di forzare il ponte", h: false, ef: { sospetto: 3 } },
  ], "Tra le 23:15 e le 23:30 la berlina fu fermata a Varennes. Il passaporto era in regola, ma Sauce, prudente, convinse la famiglia a passare la notte in casa sua.");
  if (!c.h && stato.scorta) { stato.diario.varennes = "Gli ussari hanno forzato il ponte"; return finale("fuga"); }
  if (!c.h) await VN.dici(["Le guardie del corpo provano a spostare il carro, ma la Guardia Nazionale punta due cannoni sul ponte. Non c'è niente da fare."]);

  // la notte in casa Sauce
  VN.scena({ luogo: "Varennes, casa del procuratore Sauce", data: "22 giugno, ore 1 – 6", sfondo: "interno", ora: "notte", umore: "silenzio" });
  await VN.dici([
    "Sauce fa salire la famiglia nella sua casa, sopra la bottega. Viene chiamato il giudice Destez, che anni prima è stato a Versailles.",
    ["Destez", "(inginocchiandosi) Ah! Sire..."],
    "Verso le 2 il re smette di fingere.",
    ["Luigi XVI", "Ebbene sì, sono il vostro re."],
    { intanto: "Dintorni di Stenay, prima dell'alba", t: "Il generale Bouillé ha aspettato tutta la notte. Quando sa che il re è fermo a Varennes fa montare a cavallo il reggimento Royal-Allemand. Ma Varennes è lontana." },
    "Verso le 5:30 arriva il comandante Deslon con i suoi ussari.",
    ["Deslon", "Sire, i miei cavalieri possono aprirvi la strada con la forza. Datemi l'ordine."],
  ]);
  const opz = [
    { t: "Rifiuta: niente sangue, aspetta Bouillé", h: true },
    { t: "Accetta: che gli ussari aprano la strada", h: false },
  ];
  if (stato.modo === "piedi") opz.push({ t: "Scappa dalla finestra sul retro mentre la folla dorme", h: false });
  const d = await bivio(opz, "Luigi XVI rifiutò l'offerta di Deslon: non voleva che si versasse sangue francese per lui.");
  if (!d.h) { stato.diario.varennes = d.t.startsWith("Scappa") ? "Fuggito dalla finestra di casa Sauce" : "Hai accettato la liberazione con la forza"; return finale("fuga"); }

  // il decreto
  VN.scena({ luogo: "Varennes, casa Sauce", data: "22 giugno, ore 6", sfondo: "interno", ora: "alba", umore: "tensione" });
  await VN.dici([
    "Alle 6 arrivano da Parigi Romeuf, l'aiutante di Lafayette, e l'ufficiale Bayon, con il decreto dell'Assemblea che ordina di fermare la famiglia reale.",
    ["Romeuf", "(imbarazzato) Sire... è un ordine dell'Assemblea."],
    ["Luigi XVI", "Non c'è più re in Francia."],
    "Fuori la folla grida: «A Parigi! A Parigi!»",
  ]);
  const e = await bivio([
    { t: "Obbedisci al decreto e risali sulla berlina", h: true },
    { t: "Prendi tempo: Bouillé non può essere lontano", h: false },
  ], "Alle 7 il convoglio ripartì verso Parigi. Bouillé arrivò alle 9, troppo tardi.");
  if (e.h) { stato.diario.varennes = "Arrestato a Varennes, il re obbedisce al decreto"; return finale("ritorno"); }

  await VN.dici([
    "Il re finge un malore, chiede da mangiare, si fa aspettare. Alle 9 i cavalieri del Royal-Allemand compaiono sulle colline.",
    ["Bouillé", "Il ponte è sbarrato! Dobbiamo cercare un guado..."],
  ]);
  const f = await bivio([
    { t: "Fai segno a Bouillé di attraversare il fiume", h: false },
    { t: "Rinuncia e parti per Parigi", h: true },
  ], "Nella realtà Bouillé trovò il ponte sbarrato e i suoi cavalli esausti, e rinunciò. Poco dopo fuggì all'estero.");
  if (f.h) { stato.diario.varennes = "Hai aspettato Bouillé, poi hai rinunciato"; return finale("ritorno"); }
  stato.diario.varennes = "Bouillé ha attraversato il fiume per liberarti";
  return finale("bouille");
}

/* ============================== FINALI ============================== */

async function finale(id) {
  stato.finale = id;
  const F = FINALI[id];
  stato.diario.finale = F.titolo;
  $("#vn-hud").hidden = false;
  VN.scena({ luogo: "Finale", data: F.titolo, sfondo: F.sfondo, ora: F.ora, umore: "silenzio" });
  await VN.dici(F.testo);
  mostraRisultato();
}

function calcolaPunteggio() {
  const percorso = stato.modo === "carrozza" ? (stato.corrette / PERCORSO.length) * 100 : 0;
  const scelte = stato.scelte.length ? stato.scelte.filter(c => c.h).length / stato.scelte.length * 100 : 0;
  const scarto = stato.partenza === null ? 120 : Math.abs(stato.partenza - (24 * 60 + 30));
  const orario = Math.max(0, Math.min(100, 100 - (scarto - 30) / 90 * 100));
  const fin = { ritorno: 100, fuga: 40, bouille: 20, prigionia: 0 }[stato.finale] || 0;
  const totale = Math.round(percorso * 0.35 + scelte * 0.4 + orario * 0.1 + fin * 0.15);
  return { totale, percorso: Math.round(percorso), scelte: Math.round(scelte), orario: Math.round(orario), fin };
}

function giudizio(p) {
  if (p >= 90) return ["Storico impeccabile", "Hai rivissuto la fuga quasi esattamente come andò. Gli storici sarebbero fieri di te."];
  if (p >= 70) return ["Fedele alla storia", "Hai seguito la storia vera, con qualche piccola deviazione."];
  if (p >= 45) return ["Storia riscritta in parte", "Hai cambiato diversi eventi rispetto a quello che accadde davvero."];
  if (p >= 20) return ["Storia alternativa", "La tua fuga è molto diversa da quella reale."];
  return ["Fantastoria", "Hai riscritto la storia di Francia! Gioca di nuovo e prova a seguire la storia vera."];
}

function mostraRisultato() {
  const p = calcolaPunteggio();
  const [titolo, desc] = giudizio(p.totale);
  const F = FINALI[stato.finale];
  Audio.avvia("silenzio");
  const riga = (nome, vero, tuo) => `<tr><th>${nome}</th><td>${vero}</td><td class="${tuo === undefined ? "vuoto" : ""}">${tuo === undefined ? "—" : tuo}</td></tr>`;
  const d = stato.diario;
  const deviazioni = stato.scelte.filter(c => !c.h);
  $("#risultato-contenuto").innerHTML = `
    <p class="sopratitolo">Finale: ${F.titolo}</p>
    <div class="punteggio" style="--p:${p.totale}">
      <div class="cerchio"><span>${p.totale}%</span></div>
      <div>
        <h2>${titolo}</h2>
        <p>${desc}</p>
        <p class="dettaglio">Strada della berlina ricordata: <b>${p.percorso}%</b> · Scelte storiche: <b>${p.scelte}%</b><br>
        Orario di partenza: <b>${p.orario}%</b> · Finale storico: <b>${p.fin}%</b></p>
      </div>
    </div>
    <h3>La tua fuga e quella vera</h3>
    <div class="tabella-box"><table class="confronto">
      <tr><th></th><th>Storia vera (1791)</th><th>La tua partita</th></tr>
      ${riga("Uscita", STORIA_VERA.partenza, d.partenza)}
      ${riga("Mezzo", STORIA_VERA.mezzo, d.mezzo)}
      ${riga("Strada", STORIA_VERA.percorso, d.percorso)}
      ${riga("Pont-de-Somme-Vesle", STORIA_VERA.scorta, d.scorta)}
      ${riga("Sainte-Menehould", STORIA_VERA.drouet, d.drouet)}
      ${riga("Varennes", STORIA_VERA.varennes, d.varennes)}
      ${riga("Finale", STORIA_VERA.finale, d.finale)}
    </table></div>
    <h3>Cosa accadde davvero</h3>
    <p>${F.fatto}</p>
    <h3>Dove hai cambiato la storia</h3>
    <ul class="deviazioni">${deviazioni.length ? deviazioni.map(c => `<li>Hai scelto «${c.testo}».<br><span>${c.fatto}</span></li>`).join("") : "<li>Mai: hai fatto sempre la scelta storica!</li>"}</ul>
    <div class="azioni">
      <button class="bottone" onclick="nuovaPartita()">Gioca ancora</button>
      <button class="bottone secondario" onclick="apriDossier()">Dossier storico</button>
      <button class="bottone secondario" onclick="mostraSchermata('titolo')">Menu</button>
    </div>`;
  mostraSchermata("risultato");
  $("#risultato").scrollTop = 0;
}

/* ============================ PAGINE EXTRA ============================ */

function apriDossier() {
  const crono = CRONOLOGIA.map(([d, e]) => `<tr><th>${d}</th><td>${e}</td></tr>`).join("");
  const fonti = FONTI.map(([n, u]) => `<li>${u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : n}</li>`).join("");
  scheda(`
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
    <h3>La strada della berlina</h3>
    <div class="mappa-grande">${disegnaMappaViaggio(false)}</div>
    <h3>Cronologia</h3>
    <table class="cronologia">${crono}</table>
    <h3>Fonti</h3>
    <ul>${fonti}</ul>`, "Chiudi");
}

function apriIstruzioni() {
  scheda(`
    <h2>Come si gioca</h2>
    <p><b>1. La storia.</b> Una breve visual novel ti racconta come la famiglia reale è finita prigioniera alle Tuileries. Tocca il testo per andare avanti.</p>
    <p><b>2. Il palazzo in 3D.</b> Sei Luigi XVI. Esplora le stanze e trova i 5 oggetti per fuggire: chiavi, mappa, documenti falsi, travestimenti e la porta segreta.<br>
    💻 <b>W A S D</b> o frecce per muoverti, trascina con il mouse per guardarti intorno, <b>E</b> per prendere.<br>
    📱 joystick con il pollice sinistro, trascina a destra per guardare, tasto <b>Usa</b>.<br>
    Evita la sentinella nella galleria e fai in fretta: l'orologio corre.</p>
    <p><b>3. La fuga.</b> In carrozza devi <b>ricordare la strada</b> della mappa, tappa per tappa. A piedi devi attraversare il <b>labirinto dei vicoli</b>, dove incontrerai cittadini che ti aiutano e altri che ti ostacolano.</p>
    <p><b>4. Varennes.</b> Tre finali possibili: l'incontro con le truppe di Bouillé, la cattura e il ritorno a Parigi, o la cattura... e una nuova fuga.</p>
    <p><b>Sospetto</b>: se arriva a 10 vieni riconosciuto. <b>Ritardo</b>: se arrivi tardi la scorta se ne va, come accadde davvero.</p>
    <p><b>Punteggio storico</b>: alla fine scopri quanto la tua fuga somiglia a quella vera.</p>`, "Ho capito");
}

/* ============================== AVVIO ============================== */

function aggiornaAudioBtn() {
  document.querySelectorAll(".btn-audio").forEach(b => {
    b.textContent = Audio.attivo ? "🔊" : "🔇";
    b.setAttribute("aria-label", Audio.attivo ? "Disattiva audio" : "Attiva audio");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  $("#btn-inizia").onclick = () => { if (!Audio.attivo) Audio.attiva(true); aggiornaAudioBtn(); nuovaPartita(); };
  $("#btn-istruzioni").onclick = apriIstruzioni;
  $("#btn-dossier").onclick = apriDossier;
  document.querySelectorAll(".btn-audio").forEach(b => b.onclick = () => { Audio.attiva(!Audio.attivo); aggiornaAudioBtn(); });
  document.querySelectorAll(".btn-aiuto").forEach(b => b.onclick = apriIstruzioni);
  $("#btn-salta").onclick = e => { e.stopPropagation(); saltaIntro = true; VN.avanza(); while (VN.attivo()) VN.avanza(); };
  $("#palco").addEventListener("click", e => { if (!e.target.closest("button")) VN.avanza(); });
  document.addEventListener("keydown", e => {
    if ($("#modale").classList.contains("aperta")) return;
    if (!$("#vn").classList.contains("attiva")) return;
    if (e.key === " " || e.key === "Enter") {
      if (document.activeElement && document.activeElement.classList.contains("scelta")) return;
      e.preventDefault(); VN.avanza();
    }
    const n = parseInt(e.key, 10);
    if (n >= 1) { const b = document.querySelectorAll("#scelte.visibili .scelta")[n - 1]; if (b) b.click(); }
  });
  aggiornaAudioBtn();
});
