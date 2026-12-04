/*
 * FUGA A VARENNES — dati del gioco (testi, oggetti, percorso, incontri, finali)
 * Modifica questo file per cambiare i testi della storia.
 */

const PERSONAGGI = {
  "Luigi XVI":        { ini: "L",  colore: "#3b5b8c" },
  "Maria Antonietta": { ini: "MA", colore: "#8c3b5b" },
  "Fersen":           { ini: "F",  colore: "#4a6b3b" },
  "Mme de Tourzel":   { ini: "T",  colore: "#6b5a3b" },
  "Mme Élisabeth":    { ini: "É",  colore: "#5b3b8c" },
  "Lafayette":        { ini: "LF", colore: "#1f3f6b" },
  "Malden":           { ini: "M",  colore: "#7a6a20" },
  "Contadino":        { ini: "C",  colore: "#6b4a2b" },
  "Guardia":          { ini: "G",  colore: "#2b4a6b" },
  "Choiseul":         { ini: "CH", colore: "#4b2b6b" },
  "Drouet":           { ini: "D",  colore: "#8c2b2b" },
  "Sauce":            { ini: "S",  colore: "#5a4a3a" },
  "Destez":           { ini: "DZ", colore: "#4a4a4a" },
  "Deslon":           { ini: "DL", colore: "#3b6b6b" },
  "Romeuf":           { ini: "R",  colore: "#2b5b8c" },
  "Bouillé":          { ini: "BO", colore: "#2b3b2b" },
  "Damas":            { ini: "DA", colore: "#3b4b2b" },
  "Lavandaia":        { ini: "La", colore: "#7a5a6a" },
  "Panettiere":       { ini: "P",  colore: "#8a6a3a" },
  "Prete":            { ini: "Pr", colore: "#2a2a2a" },
  "Ragazzo":          { ini: "Ra", colore: "#5a7a3a" },
  "Sanculotto":       { ini: "Sc", colore: "#8c2b2b" },
  "Oste":             { ini: "O",  colore: "#6a4a2a" },
  "Narratore":        { ini: "⚜",  colore: "#6d5220" },
};

/* ------------------------------ INTRO ------------------------------ */

const INTRO = [
  {
    luogo: "Parigi", data: "14 luglio 1789", sfondo: "bastiglia", ora: "giorno", umore: "fretta",
    immagini: ["bastiglia", "folla"],
    testo: [
      "Francia, 1789. Il regno è senza soldi, il pane costa troppo e il popolo ha fame.",
      "Il 14 luglio la folla di Parigi assalta la Bastiglia, la prigione-fortezza simbolo del potere del re. È l'inizio della Rivoluzione francese.",
    ],
  },
  {
    luogo: "Versailles → Parigi", data: "5–6 ottobre 1789", sfondo: "folla", ora: "tramonto", umore: "tensione",
    immagini: ["folla", "palazzo"],
    testo: [
      "Il 5 ottobre migliaia di donne marciano da Parigi a Versailles chiedendo pane. Il giorno dopo costringono la famiglia reale a seguirle nella capitale.",
      "Da allora il re Luigi XVI, la regina Maria Antonietta e i loro figli vivono nel palazzo delle Tuileries, sorvegliati giorno e notte dalla Guardia Nazionale del generale Lafayette.",
    ],
  },
  {
    luogo: "Parigi, Tuileries", data: "1790 – aprile 1791", sfondo: "palazzo", ora: "sera", umore: "silenzio",
    immagini: ["palazzo", "interno"],
    testo: [
      "L'Assemblea Nazionale scrive una Costituzione e toglie al re gran parte dei suoi poteri. Il re deve accettare leggi che non approva, anche contro la Chiesa.",
      "Il 18 aprile 1791 la folla blocca per quasi due ore la carrozza del re che vuole passare la Pasqua a Saint-Cloud. Ormai è chiaro: il re è un prigioniero.",
      ["Luigi XVI", "Non posso più restare qui. Devo lasciare Parigi."],
    ],
  },
  {
    luogo: "Tuileries, appartamenti della regina", data: "Maggio – giugno 1791", sfondo: "interno", ora: "notte", umore: "silenzio",
    immagini: ["mappa", "strada"],
    testo: [
      ["Fersen", "Maestà, il piano è pronto. La meta è Montmédy, una fortezza vicino al confine. Il generale Bouillé vi aspetterà con soldati fedeli, e lungo la strada vi proteggeranno distaccamenti di cavalleria."],
      ["Maria Antonietta", "E come usciremo da un palazzo pieno di guardie?"],
      ["Fersen", "Travestiti. Con passaporti falsi: Madame de Tourzel sarà la baronessa russa di Korff, voi la sua governante, il re il suo intendente. Una grande berlina aspetterà fuori città."],
    ],
  },
  {
    luogo: "Tuileries, camera del re", data: "20 giugno 1791, ore 23", sfondo: "interno", ora: "notte", umore: "tensione",
    immagini: ["interno", "chiavi"],
    testo: [
      "È la notte del 20 giugno 1791. Lafayette ha appena finito la sua visita serale. Il palazzo sembra dormire.",
      "Tu sei Luigi XVI. Prima di fuggire devi trovare nel palazzo tutto ciò che serve: le chiavi, la mappa del viaggio, i documenti falsi, i travestimenti... e la porta segreta per uscire.",
      "Attento alle sentinelle di Lafayette nella galleria: se ti vedono troppo a lungo, ti riportano in camera. E ricorda: ogni minuto perso è ritardo sul piano.",
    ],
  },
];

/* --------------------------- OGGETTI DEL PALAZZO --------------------------- */

const OGGETTI = {
  chiavi: {
    nome: "Chiavi", icona: "🗝",
    testo: "Un mazzo di chiavi nascosto nella toletta della regina. Aprono l'appartamento vuoto del duca di Villequier, da cui si può uscire senza passare davanti alle sentinelle.",
    fatto: "Per uscire la famiglia usò davvero l'appartamento del duca di Villequier, rimasto vuoto perché il duca aveva lasciato la Francia: la sua porta dava su un cortile poco sorvegliato.",
  },
  mappa: {
    nome: "Mappa", icona: "🗺",
    testo: "Sul tavolo dello studio c'è la mappa del viaggio. Mostra la strada della berlina fino a Varennes e i vicoli per uscire da Parigi a piedi. Studiala bene: in carrozza non potrai riguardarla!",
    fatto: "Luigi XVI era appassionato di geografia e di carte: studiò personalmente l'itinerario della fuga, tappa per tappa.",
  },
  documenti: {
    nome: "Documenti falsi", icona: "📜",
    testo: "Il passaporto della \"baronessa di Korff\", in viaggio verso Francoforte con due figli, una governante, un intendente e tre domestici. È firmato dal ministro degli Esteri.",
    fatto: "Fersen ottenne il passaporto per una vera baronessa russa di Korff, sua amica. Il ministro Montmorin lo firmò senza sospettare nulla. Nel viaggio Madame de Tourzel fece la parte della baronessa.",
  },
  travestimenti: {
    nome: "Travestimenti", icona: "🎩",
    testo: "Abiti semplici: un vestito da governante per la regina, una giacca grigia e un cappello tondo da valletto per il re, un vestito da bambina per il Delfino.",
    fatto: "Il re si travestì da valletto, \"monsieur Durand\". La regina era \"Madame Rochet\", governante. Il Delfino, sei anni, fu vestito da bambina e chiamato Aglaé.",
  },
  porta: {
    nome: "Porta segreta", icona: "🚪",
    testo: "Dietro un arazzo dell'appartamento del duca di Villequier c'è una porticina di servizio. Con le chiavi si apre su una scala buia che porta fuori.",
    fatto: "La sera del 20 giugno i membri della famiglia uscirono uno alla volta, a piedi, travestiti, e raggiunsero il fiacre guidato da Fersen al Petit Carrousel.",
  },
};

/* --------------------------- PERCORSO IN CARROZZA ---------------------------
 * piano: orario previsto dal piano (minuti dalla mezzanotte del 21 giugno; -30 = 23:30 del 20).
 * L'orario reale del gioco è piano + ritardo. Varennes era prevista alle 19:45 (1185). */

const PERCORSO = [
  { da: "Petit Carrousel", giusta: "Barriera Saint-Martin", sbagliate: ["Barriera d'Enfer (verso sud)", "Barriera di Passy (verso ovest)"], piano: -30,
    deviazione: "La strada porta dalla parte opposta! Il fiacre deve riattraversare mezza Parigi di notte." },
  { da: "Barriera Saint-Martin", giusta: "Bondy", sbagliate: ["Saint-Denis", "Vincennes"], piano: 30,
    deviazione: "Non è lì che aspetta la berlina. Fersen deve tornare indietro sulla strada per Bondy." },
  { da: "Bondy", giusta: "Claye e Meaux", sbagliate: ["Senlis", "Melun"], piano: 60,
    deviazione: "Strada sbagliata: la berlina finisce verso un'altra regione e torna indietro tra i campi." },
  { da: "Meaux", giusta: "La Ferté-sous-Jouarre e Montmirail", sbagliate: ["Soissons", "Château-Thierry"], piano: 240,
    deviazione: "Il postiglione si accorge dell'errore solo dopo molte leghe. Ore perse." },
  { da: "Montmirail", giusta: "Étoges, Fromentières e Chaintrix", sbagliate: ["Épernay", "Sézanne"], piano: 480,
    deviazione: "La berlina gira per strade secondarie piene di buche prima di ritrovare la via." },
  { da: "Chaintrix", giusta: "Châlons", sbagliate: ["Reims", "Vitry-le-François"], piano: 600,
    deviazione: "Strada sbagliata! Se è Reims è ancora peggio: è la città dove i re vengono incoronati, e lì tutti conoscono il volto di Luigi XVI.",
    rischio: { "Reims": 3 } },
  { da: "Châlons", giusta: "Pont-de-Somme-Vesle", sbagliate: ["Suippes", "Vitry-le-François"], piano: 780,
    deviazione: "La scorta aspetta a Pont-de-Somme-Vesle, non qui. Bisogna tornare indietro." },
  { da: "Pont-de-Somme-Vesle", giusta: "Sainte-Menehould", sbagliate: ["Vouziers", "Bar-le-Duc"], piano: 870,
    deviazione: "Strada sbagliata nel buio della sera. I cavalli sono sfiniti." },
  { da: "Sainte-Menehould", giusta: "Clermont-en-Argonne", sbagliate: ["Grandpré", "Saint-Mihiel"], piano: 975,
    deviazione: "Strade di bosco, strette e buie. La berlina rischia di ribaltarsi." },
  { da: "Clermont-en-Argonne", giusta: "Varennes", sbagliate: ["Verdun", "Saint-Mihiel"], piano: 1080,
    deviazione: "Verdun è una grande città con una guarnigione patriottica: troppo pericolosa! Il piano evitava proprio Verdun.",
    rischio: { "Verdun": 3 } },
];

/* --------------------------- INCONTRI NEI VICOLI ---------------------------
 * amico: true = ti aiuta; false = ti ostacola. */

const INCONTRI = [
  { chi: "Lavandaia", amico: true,
    testo: "Una lavandaia stende i panni a mezzanotte. Ti guarda e sorride: «Anche voi scappate dalle guardie? Per la barriera prendete a destra, poi sempre dritto.»",
    scelte: [
      { t: "Ringraziala e chiedi la strada", ef: { aiuto: true } },
      { t: "Tira dritto senza parlare", ef: { sospetto: 1 } },
    ] },
  { chi: "Panettiere", amico: true,
    testo: "Un panettiere sta già impastando per l'alba. «Il pane per i bambini, cittadini. E se vedete la Guardia, entrate nel mio forno: c'è un'uscita sul retro.»",
    scelte: [
      { t: "Accetta il pane e il suo aiuto", ef: { sospetto: -2 } },
      { t: "Rifiuta: non ti fidi", ef: {} },
    ] },
  { chi: "Prete", amico: true,
    testo: "Un prete che non ha giurato fedeltà alla Costituzione vive nascosto. Riconosce il re e si inginocchia: «Sire, conosco questi vicoli. Seguitemi per un tratto.»",
    scelte: [
      { t: "Segui il prete", ef: { aiuto: true, sospetto: -1 } },
      { t: "Allontanati: è troppo pericoloso", ef: {} },
    ] },
  { chi: "Ragazzo", amico: true,
    testo: "Un ragazzino scalzo vi segue incuriosito. «Per una moneta vi porto fino alla barriera senza passare dalle guardie!»",
    scelte: [
      { t: "Dagli una moneta", ef: { aiuto: true } },
      { t: "Mandalo via", ef: { sospetto: 1 } },
    ] },
  { chi: "Guardia", amico: false,
    testo: "Una pattuglia della Guardia Nazionale vi sbarra la strada. «Alt! Chi siete? Dove andate a quest'ora?»",
    scelte: [
      { t: "Mostra il passaporto della baronessa di Korff", ef: { sospetto: 1 } },
      { t: "Scappa in un vicolo laterale", ef: { sospetto: 3, indietro: true } },
      { t: "Offri del denaro", ef: { sospetto: 2 } },
    ] },
  { chi: "Sanculotto", amico: false,
    testo: "Un sanculotto con il berretto rosso vi squadra. «Quel bambino... perché ha le mani così bianche? E voi, cittadino, avete una faccia che ho già visto!»",
    scelte: [
      { t: "«Sono solo un valletto, cittadino»", ef: { sospetto: 2 } },
      { t: "Fingi di non sentire e allunga il passo", ef: { sospetto: 3 } },
    ] },
  { chi: "Oste", amico: false,
    testo: "Un oste ubriaco esce dalla taverna e vi si para davanti. «Ehi! Venite a bere alla salute della Nazione!» Intorno si radunano altri curiosi.",
    scelte: [
      { t: "Brinda alla Nazione e vattene", ef: { sospetto: 1, tempo: 10 } },
      { t: "Spingilo via", ef: { sospetto: 3 } },
    ] },
];

/* ------------------------------ FINALI ------------------------------ */

const FINALI = {
  ritorno: {
    titolo: "Cattura e ritorno forzato a Parigi", tipo: "storico",
    sfondo: "palazzo", ora: "tramonto",
    testo: [
      "Alle 7 del 22 giugno la berlina riparte da Varennes, ma verso Parigi. Bouillé arriva alle 9: troppo tardi.",
      "Il viaggio di ritorno dura tre giorni, scortato da circa 6.000 guardie nazionali. Il 23 salgono a bordo i commissari dell'Assemblea: Barnave, Pétion e Latour-Maubourg.",
      "Il 25 giugno la berlina entra a Parigi dalla barriera des Ternes. La folla è immensa e silenziosa, nessuno si toglie il cappello. I manifesti dicono: chi applaude il re sarà frustato, chi lo insulta sarà impiccato.",
      "Il re è sospeso dalle sue funzioni. Nessuno si fida più di lui: nell'agosto 1792 la monarchia cade, e il 21 gennaio 1793 Luigi XVI viene ghigliottinato.",
    ],
    fatto: "Questo è ciò che accadde davvero. La fuga a Varennes distrusse la fiducia nel re e rese sempre più forte l'idea di una repubblica.",
  },
  bouille: {
    titolo: "Incontro con le truppe di Bouillé", tipo: "salvi",
    sfondo: "fortezza", ora: "alba",
    testo: [
      "All'alba, sulla strada di Montmédy, compaiono le giubbe dei cavalieri del Royal-Allemand. In testa c'è il generale Bouillé.",
      ["Bouillé", "Sire! Siete salvo. L'esercito è con voi."],
      ["Maria Antonietta", "Ce l'abbiamo fatta... ce l'abbiamo fatta davvero."],
      "La famiglia reale entra nella fortezza di Montmédy. Ma a Parigi l'Assemblea dichiara il re traditore: ora la Francia ha due governi, e la guerra civile sembra inevitabile.",
    ],
    fatto: "Nella realtà il re non incontrò mai Bouillé: fu fermato a Varennes, a circa 50 km da Montmédy. Bouillé arrivò a Varennes la mattina dopo, quando la famiglia era già ripartita per Parigi.",
  },
  fuga: {
    titolo: "Catturati, ma di nuovo in fuga", tipo: "fuga",
    sfondo: "bosco", ora: "alba",
    testo: [
      "Le sciabole degli ussari aprono un varco tra la folla. La berlina resta indietro: la famiglia fugge a cavallo, ognuno stretto a un soldato.",
      "Dietro di voi suonano le campane a stormo di tutti i villaggi dell'Argonne. Siete liberi, ma braccati.",
      ["Luigi XVI", "Non sono più un re. Sono un fuggiasco nel mio stesso regno."],
      "Nessuno sa come finirà questa corsa nei boschi. Una cosa è certa: a Parigi ora tutti sanno che il re ha tentato di scappare.",
    ],
    fatto: "Nella realtà il re rifiutò l'offerta del comandante Deslon di liberarlo con la forza: non voleva che si versasse sangue francese per lui.",
  },
  prigionia: {
    titolo: "Morte o prigionia", tipo: "presi",
    sfondo: "villaggio", ora: "notte",
    testo: [
      "Troppi errori, troppi sguardi, troppe domande. La notizia corre di villaggio in villaggio più veloce di voi.",
      ["Contadino", "Suonate le campane! È il re che scappa!"],
      "La folla armata di forconi e fucili vi circonda. Nella confusione parte un colpo. La famiglia reale viene trascinata in prigione, e non tutti arriveranno vivi a Parigi.",
    ],
    fatto: "Nella realtà la fuga non finì nel sangue: a Varennes la famiglia fu fermata in modo pacifico e riportata a Parigi sotto scorta.",
  },
};

/* Confronto finale tra la tua fuga e quella vera */
const STORIA_VERA = {
  partenza: "Verso le 0:30 la regina, che si era persa, raggiunge il fiacre",
  mezzo: "In carrozza: fiacre fino alla barriera, poi la grande berlina",
  percorso: "Saint-Martin, Bondy, Meaux, Montmirail, Chaintrix, Châlons, Somme-Vesle, Sainte-Menehould, Clermont, Varennes",
  scorta: "Nessuna scorta: Choiseul se n'era andato alle 17:30",
  drouet: "Drouet riconosce il re e parte all'inseguimento",
  varennes: "Fermati alle 23:15; il re rifiuta di usare la forza",
  finale: "Ritorno forzato a Parigi, 25 giugno 1791",
};

/* Cronologia reale mostrata nel "Dossier storico" */
const CRONOLOGIA = [
  ["14 luglio 1789", "Presa della Bastiglia."],
  ["5–6 ottobre 1789", "La folla porta la famiglia reale da Versailles alle Tuileries."],
  ["18 aprile 1791", "La folla impedisce al re di andare a Saint-Cloud per Pasqua."],
  ["20 giugno, 17:00–20:30", "Parigi (Tivoli e Tuileries): la regina passeggia con i figli; da dodici notti il cavaliere di Coigny esce alla stessa ora imitando il re."],
  ["20 giugno, ~22:30", "I bambini escono con Madame de Tourzel sul fiacre guidato da Fersen, che fa giri di depistaggio e attende al Petit Carrousel."],
  ["20–21 giugno, 23:30–0:30", "Il re si traveste; la regina incrocia la carrozza di La Fayette, si nasconde, si smarrisce e sale sul fiacre verso le 0:30."],
  ["21 giugno, ~2:00", "Barriera Saint-Martin e Bondy: trasbordo sulla berlina a sei cavalli."],
  ["21 giugno, alba e mattina", "Meaux, Montmirail, Étoges, Fromentières, Chaintrix: guasto alle tirelle; a Chaintrix il re è riconosciuto ma non fermato."],
  ["21 giugno, 16:00–16:30", "Châlons-sur-Marne: quasi 3 ore di ritardo; la popolazione applaude."],
  ["21 giugno, 17:30 / 18:00", "Choiseul ritira i suoi 40 ussari; la berlina arriva a Pont-de-Somme-Vesle e non trova la scorta."],
  ["21 giugno, 19:30–20:00", "Sainte-Menehould: Drouet riconosce il re grazie a un assegnato; alle 21 parte all'inseguimento con Guillaume."],
  ["21 giugno, ~21:30", "Clermont-en-Argonne: Damas (145 dragoni) non muove la scorta; Drouet taglia per i boschi."],
  ["21 giugno, 23:15–23:30", "Varennes: cavalli spostati nella città bassa; Drouet sbarra il ponte; la berlina è fermata presso la casa del procuratore Sauce."],
  ["22 giugno, 1:00–7:00", "Verso le 2 il re ammette chi è; fallisce la liberazione tentata da Choiseul, Damas e Goguelat; alle 6 arrivano Bayon e Romeuf con il decreto; alle 7 si riparte per Parigi."],
  ["22 giugno, 9:00", "Bouillé arriva a Varennes, troppo tardi."],
  ["22–25 giugno", "Ritorno a Parigi tra 6.000 guardie nazionali; il 25 ingresso dalla barriera des Ternes tra una folla silenziosa."],
  ["21 gennaio 1793", "Luigi XVI viene ghigliottinato."],
];

const FONTI = [
  ["Wikipedia (francese) – Fuite de Varennes", "https://fr.wikipedia.org/wiki/Fuite_de_Varennes"],
  ["Wikipedia (inglese) – Flight to Varennes", "https://en.wikipedia.org/wiki/Flight_to_Varennes"],
  ["World History Encyclopedia – Flight to Varennes", "https://www.worldhistory.org/Flight_to_Varennes/"],
  ["Wikipedia – Jean-Baptiste Drouet", "https://en.wikipedia.org/wiki/Jean-Baptiste_Drouet_(revolutionary)"],
  ["T. Tackett, When the King Took Flight, Harvard University Press, 2003", ""],
];
