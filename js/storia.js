/*
 * FUGA A VARENNES — dati della storia
 *
 * Ogni scena ha:
 *  - col:   il "momento" della storia (asse orizzontale del rombo)
 *  - lane:  la corsia (0 = storia vera, ±1 = variazioni, ±2 = storie alternative)
 *  - luogo, data, sfondo, umore (audio), testo (righe di dialogo)
 *  - scelte: { t: testo, vai: id scena, h: true se è la scelta storica,
 *              ef: { sospetto, ritardo }, se: condizione (funzione sullo stato) }
 *  - fatto: scheda "Cosa accadde davvero"
 *  - finale: presente solo nelle scene finali
 *
 * Righe di testo: una stringa = narratore; [nome, frase] = personaggio parla.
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
  "Barnave":          { ini: "B",  colore: "#6b2b3b" },
  "Bouillé":          { ini: "BO", colore: "#2b3b2b" },
  "Arno":             { ini: "A",  colore: "#1c2a44" },
};

const SCENE = {

  /* ============================== PROLOGO ============================== */

  prologo: {
    col: 0, lane: 0, atto: "Prologo",
    luogo: "Parigi, Palazzo delle Tuileries", data: "Primavera 1791",
    sfondo: "palazzo", ora: "giorno", umore: "silenzio",
    testo: [
      "Dall'ottobre 1789 la famiglia reale vive alle Tuileries. Il popolo di Parigi l'ha portata via da Versailles con la forza, e ora il palazzo è sorvegliato giorno e notte dalla Guardia Nazionale di Lafayette.",
      "Il 18 aprile 1791 la folla ha bloccato la carrozza del re che voleva passare la Pasqua a Saint-Cloud. Per quasi due ore Luigi XVI è rimasto fermo, insultato, senza che nessuno gli ubbidisse.",
      ["Luigi XVI", "Sono un re prigioniero nel mio stesso palazzo. Non posso più restare."],
      "Un piano esiste già. Lo hanno preparato il conte svedese Axel von Fersen, il barone di Breteuil e il generale marchese di Bouillé, che comanda le truppe dell'Est.",
      ["Fersen", "Maestà, la meta è Montmédy, una fortezza vicino al confine con i Paesi Bassi austriaci. Il generale Bouillé vi aspetterà lì con soldati fedeli. Lungo la strada, distaccamenti di cavalleria vi proteggeranno."],
      ["Maria Antonietta", "E come usciremo da Parigi senza che nessuno se ne accorga?"],
    ],
    scelte: [
      { t: "Ascolta il piano del conte Fersen", vai: "consiglio", h: true },
    ],
    fatto: "La fuga fu decisa dopo l'episodio di Saint-Cloud (18 aprile 1791) e la morte di Mirabeau (2 aprile), che aveva cercato di riconciliare re e Rivoluzione. La destinazione era Montmédy, piazzaforte vicina al confine, dove il marchese di Bouillé comandava le truppe dell'Est.",
  },

  consiglio: {
    col: 1, lane: 0, atto: "Atto I · La fuga dal palazzo",
    luogo: "Tuileries, appartamenti della regina", data: "Maggio 1791",
    sfondo: "interno", ora: "sera", umore: "silenzio",
    testo: [
      ["Fersen", "Il mio consiglio, Maestà, è usare due carrozze leggere e veloci. Il re e il Delfino in una, la regina e le principesse nell'altra. Daremo meno nell'occhio e guadagneremo ore preziose."],
      ["Maria Antonietta", "Separarci? Mai. Se dobbiamo cadere, cadremo insieme."],
      ["Mme Élisabeth", "C'è anche chi propone di uscire travestiti, a piedi, mescolandoci ai servitori."],
      "Dal carrozziere Jean Louis, sul lungosenna, è già pronta una grande berlina verde e gialla per sei persone, tirata da sei cavalli, con provviste, argenteria e perfino un fornelletto per scaldare il cibo.",
      ["Luigi XVI", "Dobbiamo scegliere come partire."],
    ],
    scelte: [
      { t: "Una sola grande berlina: tutta la famiglia insieme", vai: "tuileries", h: true },
      { t: "Due carrozze leggere, come suggerisce Fersen", vai: "divisi", h: false, ef: { ritardo: -1 } },
      { t: "Travestimenti e fuga a piedi dai cancelli", vai: "cancelli", h: false, ef: { sospetto: 1 } },
    ],
    fatto: "Fersen avrebbe preferito carrozze leggere e separate, ma la famiglia reale rifiutò di dividersi. Fu costruita una grande berlina, comoda e carica di bagagli, ma lenta e molto vistosa. Viaggiavano in sei: il re, la regina, i due figli, la sorella del re Madame Élisabeth e la governante Madame de Tourzel.",
  },

  /* ============================== ATTO I ============================== */

  tuileries: {
    col: 2, lane: 0, atto: "Atto I · La fuga dal palazzo",
    luogo: "Tuileries, camera del re", data: "20 giugno 1791, ore 22:30 – 23:30",
    sfondo: "interno", ora: "notte", umore: "tensione",
    testo: [
      "20 giugno. Tutto il giorno si è finto che fosse un giorno normale: dalle 17 alle 19 la regina ha portato i figli a passeggio a Tivoli, alle 20:30 il Delfino ha cenato come sempre.",
      "Da dodici notti il cavaliere di Coigny esce dal palazzo alla stessa ora, vestito e truccato come il re. Le guardie si sono abituate a vedere \"il re\" uscire di sera.",
      { intanto: "Petit Carrousel, ore 22:30", t: "Madame de Tourzel è uscita con i bambini ed è salita su un fiacre guidato da Fersen, travestito da cocchiere. Il Delfino Luigi Carlo, sei anni, è vestito da bambina: per tutti si chiamerà Aglaé. Fersen fa giri a vuoto per le strade per depistare, poi aspetta al Petit Carrousel." },
      "Nei documenti Madame de Tourzel è la ricca \"baronessa di Korff\". La regina è la governante \"Madame Rochet\". Il re è il suo intendente, \"monsieur Durand\".",
      "Come ogni sera inizia il coucher, la cerimonia in cui il re va a letto davanti ai cortigiani. Ma stasera il generale Lafayette si trattiene più del solito a chiacchierare.",
      ["Lafayette", "Una serata tranquilla, Maestà. Parigi dorme."],
      ["Luigi XVI", "(Ogni minuto che passa è un minuto perso...)"],
    ],
    scelte: [
      { t: "Recita il coucher fino in fondo, con calma", vai: "regina_persa", h: true, ef: { ritardo: 0.5 } },
      { t: "Congeda Lafayette in fretta, fingendo un gran sonno", vai: "sospetto_lafayette", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "La sera del 20 giugno Lafayette e il suo aiutante Romeuf fecero la solita visita di cortesia al coucher del re, ritardando la partenza. Il re aspettò che tutti se ne andassero, poi si fece mettere a letto e alle 23:30 si travestì da valletto. Per dodici notti il cavaliere di Coigny era uscito alla stessa ora imitando il re, così le guardie non fecero caso a lui.",
  },

  divisi: {
    col: 2, lane: 1, atto: "Atto I · La fuga dal palazzo",
    luogo: "Tuileries, scuderie", data: "20 giugno 1791, ore 22",
    sfondo: "palazzo", ora: "notte", umore: "fretta",
    testo: [
      "La famiglia accetta il consiglio di Fersen. Due carrozze leggere aspettano in vicoli diversi.",
      "Nella prima salgono il re, il Delfino e Madame de Tourzel. Nella seconda la regina, Madame Élisabeth e Madame Royale.",
      ["Maria Antonietta", "(stringendo la mano del figlio) Ci rivedremo a Bondy. Promettimelo."],
      ["Fersen", "Più leggeri si viaggia, più lontano si arriva. Partite subito, prima del coucher!"],
    ],
    scelte: [
      { t: "Parti subito, senza aspettare la cerimonia", vai: "partenza_veloce", h: false, ef: { ritardo: -0.5, sospetto: 1 } },
      { t: "All'ultimo momento la regina non vuole separarsi: tornate alla berlina", vai: "regina_persa", h: true, ef: { ritardo: 1 } },
    ],
    fatto: "Nella storia vera le carrozze leggere restarono solo un'idea di Fersen. La famiglia volle partire unita nella grande berlina. Molti storici pensano che con mezzi più rapidi i fuggitivi avrebbero avuto ore di vantaggio.",
  },

  cancelli: {
    col: 2, lane: -1, atto: "Atto I · La fuga dal palazzo",
    luogo: "Tuileries, cancello del Carrousel", data: "20 giugno 1791, ore 23",
    sfondo: "palazzo", ora: "notte", umore: "tensione",
    testo: [
      "Mantelli scuri, cappelli calati sugli occhi. La famiglia esce a piedi, a piccoli gruppi, mescolata ai servitori che finiscono il turno.",
      ["Guardia", "Ehi, voi! Dove andate a quest'ora?"],
      ["Malden", "A casa, cittadino. Abbiamo servito la cena dei signori e ora abbiamo le gambe a pezzi."],
      "La sentinella vi squadra a lungo... poi alza le spalle.",
    ],
    scelte: [
      { t: "Continua a piedi per i vicoli di Parigi", vai: "vicoli", h: false, ef: { sospetto: 1 } },
      { t: "È troppo rischioso: raggiungi il fiacre di Fersen al Petit Carrousel", vai: "regina_persa", h: true, ef: { ritardo: 0.5 } },
    ],
    fatto: "In parte è vero: la notte del 20 giugno i membri della famiglia lasciarono il palazzo a piedi, uno alla volta e travestiti. Poi però salirono su una carrozza da noleggio guidata da Fersen, che li aspettava al Petit Carrousel. Nessuno pensò di attraversare Parigi a piedi.",
  },

  regina_persa: {
    col: 3, lane: 0, atto: "Atto I · La fuga dal palazzo",
    luogo: "Petit Carrousel, vicino al Louvre", data: "20 – 21 giugno 1791, ore 23:30 – 0:30",
    sfondo: "strada_citta", ora: "notte", umore: "tensione",
    testo: [
      "Fersen, travestito da cocchiere, aspetta sul fiacre. Dentro ci sono già i bambini, Madame de Tourzel, Madame Élisabeth e il re, uscito travestito da valletto.",
      "Manca la regina.",
      { intanto: "Cortile delle Tuileries, poco prima", t: "Uscita dal palazzo con una guardia del corpo, la regina ha incrociato la carrozza di Lafayette con la sua scorta, illuminata dalle torce. Si è nascosta nell'ombra e poi, nel buio, ha sbagliato strada." },
      ["Luigi XVI", "È quasi un'ora... dov'è finita?"],
      ["Fersen", "Maestà, ogni minuto conta. Il piano ha orari precisi: gli ussari ci aspettano a Pont-de-Somme-Vesle."],
    ],
    scelte: [
      { t: "Aspetta la regina, costi quel che costi", vai: "villette", h: true, ef: { ritardo: 1 } },
      { t: "Parti senza di lei: vi raggiungerà con un'altra vettura", vai: "senza_regina", h: false, ef: { sospetto: 1 } },
    ],
    fatto: "Maria Antonietta incrociò la carrozza scortata di Lafayette, si nascose e si smarrì nel buio. Salì sul fiacre solo verso le 0:30, con circa un'ora di ritardo. Il re l'aspettò.",
  },

  sospetto_lafayette: {
    col: 3, lane: 1, atto: "Atto I · La fuga dal palazzo",
    luogo: "Tuileries, corridoio della guardia", data: "20 giugno 1791, ore 23",
    sfondo: "interno", ora: "notte", umore: "tensione",
    testo: [
      "Lafayette se ne va, ma sulla soglia si ferma.",
      ["Lafayette", "Strano. Il re sembrava avere molta fretta di dormire, stasera..."],
      "Ordina a una pattuglia di fare un giro in più intorno al palazzo.",
      ["Malden", "Maestà, ci sono più guardie del solito nei cortili. Se usciamo adesso rischiamo di essere visti."],
    ],
    scelte: [
      { t: "Aspetta che la pattuglia passi, poi esci travestito", vai: "villette", h: false, ef: { ritardo: 1, sospetto: 1 } },
      { t: "Esci subito, approfittando del cambio della guardia", vai: "fine_tuileries", h: false, ef: { sospetto: 3 } },
    ],
    fatto: "Lafayette era stato avvertito di voci su una possibile fuga, ma non le prese sul serio. La sorveglianza intorno al palazzo restò quella di sempre e il re uscì senza problemi. Proprio per questo dopo la fuga lo accusarono di complicità o di incompetenza.",
  },

  partenza_veloce: {
    col: 3, lane: 1, atto: "Atto I · La fuga dal palazzo",
    luogo: "Barriera Saint-Martin", data: "20 giugno 1791, ore 23:30",
    sfondo: "strada_citta", ora: "notte", umore: "fretta",
    testo: [
      "Le due carrozze leggere superano le barriere di Parigi a pochi minuti di distanza. Nessuno le guarda due volte: sembrano vetture qualsiasi.",
      ["Luigi XVI", "(guardando indietro) Ecco. Parigi è alle nostre spalle."],
      "Il Delfino dorme sulle ginocchia di Madame de Tourzel. Nella seconda carrozza la regina non chiude occhio.",
    ],
    scelte: [
      { t: "Tirate dritto senza fermarvi a Bondy", vai: "strada_libera", h: false, ef: { ritardo: -0.5 } },
      { t: "Il re si ferma a Bondy per aspettare la regina e salire tutti sulla berlina", vai: "villette", h: true, ef: { ritardo: 0.5 } },
    ],
    fatto: "Bondy fu davvero il primo cambio di cavalli: lì la berlina proseguì e Fersen si separò dalla famiglia. Le carrozze leggere invece non partirono mai.",
  },

  vicoli: {
    col: 3, lane: -1, atto: "Atto I · La fuga dal palazzo",
    luogo: "Vicoli del Faubourg Saint-Martin", data: "21 giugno 1791, ore 1",
    sfondo: "strada_citta", ora: "notte", umore: "tensione",
    testo: [
      "Camminate per un'ora nei vicoli bui. Il Delfino è stanco e piange. La regina ha le scarpe rovinate dal fango.",
      ["Mme de Tourzel", "Il bambino non ce la fa più. E la barriera è ancora lontana."],
      ["Malden", "Alla barriera Saint-Martin controllano chiunque esca a piedi di notte. Però ho sentito che stasera c'è una festa di nozze tra i doganieri..."],
    ],
    scelte: [
      { t: "Prova a passare a piedi, mescolati agli invitati alle nozze", vai: "fine_barriera", h: false, ef: { sospetto: 3 } },
      { t: "Manda Malden a chiamare la berlina che aspetta fuori città", vai: "villette", h: false, ef: { ritardo: 2 } },
    ],
    fatto: "Nella realtà nessuno attraversò Parigi a piedi: la famiglia uscì dalla città in fiacre verso le 2 di notte, dalla barriera Saint-Martin, senza essere fermata.",
  },

  /* ============================== ATTO II ============================== */

  villette: {
    col: 4, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Barriera Saint-Martin → Bondy", data: "21 giugno 1791, ore 2 circa",
    sfondo: "strada", ora: "notte", umore: "fretta",
    testo: [
      "Verso le 2 il fiacre esce da Parigi dalla barriera Saint-Martin. Poco fuori aspetta la grande berlina verde e gialla a sei cavalli: la famiglia passa da una carrozza all'altra, porta a porta, senza mettere piede a terra.",
      "Tre ex guardie del corpo, Malden, Moustier e Valory, in livrea gialla da corriere, sono pronte a scortarla. A Bondy, al primo cambio di cavalli, si unisce il cabriolet con le due cameriere.",
      ["Fersen", "Maestà, qui le mie strade si dividono dalle vostre. Ma posso ancora venire con voi fino a Montmédy, se lo ordinate."],
      ["Luigi XVI", "Conte, avete già fatto tanto per noi..."],
    ],
    scelte: [
      { t: "Ringrazia Fersen e lascialo partire per Bruxelles", vai: "chaintrix", h: true },
      { t: "Chiedi a Fersen di restare e guidare il viaggio", vai: "fersen_resta", h: false, ef: { ritardo: -0.5 } },
    ],
    fatto: "Fersen guidò il fiacre fuori Parigi; verso le 2 la famiglia passò porta a porta sulla berlina e a Bondy Fersen la lasciò. Il re non volle che uno straniero li accompagnasse oltre, e Fersen partì verso il Belgio. Nessuno, sulla berlina, conosceva bene il percorso e gli orari del piano.",
  },

  senza_regina: {
    col: 4, lane: -1, atto: "Atto II · La strada per Varennes",
    luogo: "Bondy, stazione di posta", data: "21 giugno 1791, ore 2",
    sfondo: "strada", ora: "notte", umore: "tensione",
    testo: [
      "La berlina aspetta a Bondy. Il re cammina avanti e indietro. Della regina nessuna notizia.",
      ["Mme Élisabeth", "Fratello, non possiamo partire senza di lei. Se la prendono, tutto è perduto."],
      ["Malden", "Se restiamo qui, all'alba ci troveranno tutti."],
    ],
    scelte: [
      { t: "Aspetta la regina fino all'ultimo", vai: "chaintrix", h: false, ef: { ritardo: 1.5, sospetto: 1 } },
      { t: "Prosegui senza di lei", vai: "fine_regina", h: false },
    ],
    fatto: "Nella realtà il re non partì mai senza la moglie. Il vero problema fu il tempo perso aspettando: la regina salì sul fiacre con circa un'ora di ritardo e la berlina lasciò Parigi solo verso le 2.",
  },

  strada_libera: {
    col: 5, lane: 1, atto: "Atto II · La strada per Varennes",
    luogo: "Strada di Châlons", data: "21 giugno 1791, mattina",
    sfondo: "strada", ora: "alba", umore: "fretta",
    testo: [
      "Le carrozze leggere corrono come il vento. Ai cambi di posta bastano pochi minuti per attaccare cavalli nuovi.",
      ["Luigi XVI", "Siamo in anticipo! Se continua così saremo a Montmédy prima di sera."],
      "Nella seconda carrozza la regina guarda fuori dal finestrino: contadini al lavoro nei campi, nessuno che vi riconosca.",
    ],
    scelte: [
      { t: "Rallentate: siete in anticipo, riposatevi a Châlons", vai: "chalons", h: true, ef: { ritardo: 1.5 } },
      { t: "Tirate dritto fino a Pont-de-Somme-Vesle", vai: "ussari", h: false },
    ],
    fatto: "La vera berlina era lenta. Tra Meaux, Montmirail e Chaintrix perse altro tempo con un guasto e le soste, e arrivò a Châlons verso le 16 con quasi tre ore di ritardo.",
  },

  fersen_resta: {
    col: 5, lane: 1, atto: "Atto II · La strada per Varennes",
    luogo: "Strada di Montmirail", data: "21 giugno 1791, mattina",
    sfondo: "strada", ora: "alba", umore: "fretta",
    testo: [
      "Fersen siede a cassetta accanto al postiglione. Conosce gli orari, i nomi degli ufficiali e i segnali concordati.",
      ["Fersen", "Niente soste inutili. Chi chiacchiera coi contadini perde tempo e si fa riconoscere."],
      ["Maria Antonietta", "Con voi qui mi sento più sicura, conte."],
    ],
    scelte: [
      { t: "Segui gli ordini di Fersen: nessuna sosta", vai: "ussari", se: s => s.ritardo < 2, h: false },
      { t: "Segui gli ordini di Fersen: nessuna sosta", vai: "sommevesle", se: s => s.ritardo >= 2, h: false },
      { t: "Fermatevi comunque a Châlons per far riposare i bambini", vai: "chalons", h: true, ef: { ritardo: 1 } },
    ],
    fatto: "Fersen non proseguì con il re: partì per Bruxelles da solo. Più tardi scrisse nel suo diario di essersi pentito di averli lasciati.",
  },

  chaintrix: {
    col: 5, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Meaux, Montmirail, Étoges, Fromentières, Chaintrix", data: "21 giugno 1791, alba e mattina",
    sfondo: "campagna", ora: "alba", umore: "silenzio",
    testo: [
      "Alle prime luci, sulla strada dopo Meaux, si rompono le tirelle, le cinghie che legano i cavalli alla berlina. Bisogna fermarsi a riparare: si perde da mezz'ora a un'ora.",
      { intanto: "Parigi, ore 7 circa", t: "Alle Tuileries un valletto entra nella camera del re e trova il letto vuoto. In poche ore tutta Parigi lo sa: suonano le campane, la folla invade il palazzo, Lafayette manda corrieri su tutte le strade che escono dalla città." },
      "Ai cambi di cavalli, a Montmirail, Étoges, Fromentières, il re, sollevato di essere lontano da Parigi, scende a sgranchirsi le gambe e parla con i contadini.",
      ["Contadino", "Bella carrozza, monsieur. Andate lontano?"],
      ["Luigi XVI", "Molto lontano, amico mio. Com'è il raccolto quest'anno?"],
      "A Chaintrix il mastro di posta riconosce il re. Ma non dice niente a nessuno e lo lascia ripartire.",
    ],
    scelte: [
      { t: "Scendi a chiacchierare con i contadini ai cambi di cavalli", vai: "chalons", h: true, ef: { ritardo: 1, sospetto: 1 } },
      { t: "Resta chiuso nella berlina con le tendine abbassate", vai: "chalons", h: false, ef: { ritardo: 0.5 } },
    ],
    fatto: "Alle prime luci del 21 giugno si ruppero le tirelle della berlina e si perse da mezz'ora a un'ora. Durante i cambi di cavalli il re parlò con i contadini; a Chaintrix fu riconosciuto, ma nessuno lo fermò. Intanto, verso le 7, a Parigi si scopriva la fuga.",
  },

  chalons: {
    col: 6, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Châlons-sur-Marne", data: "21 giugno 1791, ore 16 – 16:30",
    sfondo: "villaggio", ora: "giorno", umore: "tensione",
    testo: [
      "Châlons è la città più grande del percorso. La berlina cambia cavalli alla posta di monsieur Viet.",
      "La gente si raduna intorno alla carrozza, saluta e applaude i viaggiatori. Qualcuno guarda con troppa attenzione.",
      ["Mme de Tourzel", "Siamo in ritardo di quasi tre ore. Speriamo che gli ussari ci abbiano aspettato."],
      ["Luigi XVI", "Dopo Châlons saremo al sicuro. La scorta ci aspetta a Pont-de-Somme-Vesle."],
      { intanto: "Pont-de-Somme-Vesle, nelle stesse ore", t: "Il duca di Choiseul aspetta da mezzogiorno con 40 ussari. Ma intorno a lui i contadini si armano e la campana suona a martello: credono che i soldati siano venuti a riscuotere le tasse. La berlina non arriva..." },
    ],
    scelte: [
      { t: "Riparti in fretta verso Pont-de-Somme-Vesle", vai: "sommevesle", h: true },
      { t: "Saluta la folla dal finestrino", vai: "sommevesle", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "La berlina transitò da Châlons tra le 16 e le 16:30, con quasi tre ore di ritardo; la popolazione salutò e applaudì i viaggiatori. Luigi XVI credeva che superata Châlons il pericolo fosse finito.",
  },

  sommevesle: {
    col: 7, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Pont-de-Somme-Vesle", data: "21 giugno 1791, ore 18 circa",
    sfondo: "campagna", ora: "tramonto", umore: "tensione",
    testo: s => s.ritardo < 1.5 ? [
      "Ecco il ponte. E là, sulla collina, i mantelli blu degli ussari di Lauzun!",
      ["Choiseul", "Maestà! Siete in orario, Dio sia lodato. I miei quaranta ussari sono ai vostri ordini."],
    ] : [
      "Ecco il ponte. Ma dove dovevano esserci gli ussari del duca di Choiseul... non c'è nessuno.",
      "Verso le 17:30, circondato da contadini armati al suono della campana a martello, e credendo che la famiglia non sarebbe più arrivata, Choiseul ha ritirato i suoi 40 ussari attraverso i campi. Il parrucchiere della regina, Léonard, ha ripetuto lungo la strada che la carrozza non sarebbe passata.",
      ["Maria Antonietta", "Siamo soli."],
    ],
    scelte: [
      { t: "Prosegui con la scorta di Choiseul", vai: "ussari", se: s => s.ritardo < 1.5, h: false },
      { t: "Prosegui senza scorta verso Sainte-Menehould", vai: "stemenehould", se: s => s.ritardo >= 1.5, h: true },
      { t: "Fermati ad aspettare che gli ussari tornino", vai: "attesa", se: s => s.ritardo >= 1.5, h: false, ef: { ritardo: 1, sospetto: 2 } },
    ],
    fatto: "Verso le 18 la berlina arrivò a Pont-de-Somme-Vesle e non trovò nessuna scorta. Il duca di Choiseul, circondato da contadini armati al suono della campana a martello, aveva ritirato i suoi 40 ussari verso le 17:30: mezz'ora prima. Il parrucchiere Léonard ripeté lungo la strada che la carrozza non sarebbe passata, facendo allontanare anche altri distaccamenti.",
  },

  ussari: {
    col: 8, lane: 1, atto: "Atto II · La strada per Varennes",
    luogo: "Pont-de-Somme-Vesle", data: "21 giugno 1791, pomeriggio",
    sfondo: "campagna", ora: "giorno", umore: "fretta",
    testo: [
      "Gli ussari di Lauzun circondano la carrozza. I contadini guardano da lontano, ma nessuno osa avvicinarsi a quaranta cavalieri armati.",
      ["Choiseul", "Maestà, a Sainte-Menehould e a Clermont ci aspettano i dragoni. A Varennes troveremo i cavalli freschi e altri ussari."],
      ["Luigi XVI", "Allora andiamo, e che Dio ci accompagni."],
    ],
    scelte: [
      { t: "Avanti verso Sainte-Menehould con la scorta", vai: "dragoni", h: false },
    ],
    fatto: "Questo è il piano di Bouillé come doveva funzionare. Nella realtà la berlina arrivò troppo tardi e non trovò mai la scorta che doveva proteggerla.",
  },

  attesa: {
    col: 8, lane: -1, atto: "Atto II · La strada per Varennes",
    luogo: "Pont-de-Somme-Vesle", data: "21 giugno 1791, sera",
    sfondo: "campagna", ora: "tramonto", umore: "tensione",
    testo: [
      "Passa un'ora. Degli ussari nessuna traccia. In compenso i contadini si avvicinano alla berlina, sempre più numerosi.",
      ["Contadino", "Chi siete? Che cosa portate? Prima i soldati, ora questa carrozza dorata..."],
      "Da lontano si sente suonare a stormo la campana di un villaggio.",
    ],
    scelte: [
      { t: "Riparti di corsa verso Sainte-Menehould", vai: "stemenehould", h: false, ef: { sospetto: 1 } },
      { t: "Resta e prova a calmare la folla", vai: "fine_sommevesle", h: false, ef: { sospetto: 3 } },
    ],
    fatto: "Nella realtà la berlina non si fermò ad aspettare. Proseguì subito verso Sainte-Menehould, anche se ormai senza scorta.",
  },

  stemenehould: {
    col: 9, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Sainte-Menehould", data: "21 giugno 1791, ore 19:30 – 20",
    sfondo: "villaggio", ora: "tramonto", umore: "tensione",
    testo: [
      "Sainte-Menehould. Cambio di cavalli. Il mastro di posta è un ex dragone di 28 anni, Jean-Baptiste Drouet.",
      "Drouet guarda dentro la berlina. Quel signore grassottello con la faccia stanca... dove l'ha già visto?",
      "Tira fuori dalla tasca un assegnato da 50 lire. Sulla banconota c'è il ritratto del re.",
      ["Drouet", "(tra sé) Non può essere..."],
      "In città ci sono dei dragoni fedeli al re. Drouet li vede prepararsi a partire dietro la berlina... e capisce.",
      { intanto: "Strada di Châlons, nelle stesse ore", t: "I corrieri dell'Assemblea, Romeuf e Bayon, galoppano verso est con l'ordine di fermare il re. Sono alcune ore dietro la berlina." },
    ],
    scelte: [
      { t: "Tieni la testa bassa e riparti in fretta verso Clermont", vai: "clermont", h: true, ef: { sospetto: 2 } },
      { t: "Ordina ai dragoni di trattenere il mastro di posta", vai: "dragoni_ribelli", h: false, ef: { sospetto: 3 } },
      { t: "Lascia la strada maestra e taglia per i boschi dell'Argonne", vai: "bosco", h: false, ef: { ritardo: 1 } },
    ],
    fatto: "Tra le 19:30 e le 20 il mastro di posta Jean-Baptiste Drouet riconobbe il profilo del re confrontandolo con un assegnato da 50 lire. Vedendo i dragoni prepararsi a seguire la berlina, diede l'allarme. Alle 21 partì all'inseguimento con Jean Guillaume.",
  },

  dragoni: {
    col: 9, lane: 1, atto: "Atto II · La strada per Varennes",
    luogo: "Sainte-Menehould → Clermont", data: "21 giugno 1791, sera",
    sfondo: "villaggio", ora: "tramonto", umore: "fretta",
    testo: [
      "A Sainte-Menehould i dragoni del capitano d'Andoins si uniscono agli ussari. La berlina avanza al centro di un piccolo esercito.",
      "Sulla porta della posta, il giovane Drouet osserva tutto. Ma davanti a tanti soldati non osa muoversi.",
      ["Choiseul", "Una scorta così grande dà nell'occhio, Maestà. Ma nessuno potrà fermarci."],
    ],
    scelte: [
      { t: "Avanti verso Varennes con tutta la scorta", vai: "varennes_scorta", h: false },
      { t: "Congeda la scorta: meglio passare inosservati", vai: "varennes", h: true, ef: { sospetto: 1 } },
    ],
    fatto: "A Sainte-Menehould c'erano davvero dei dragoni, ma la popolazione, insospettita, li circondò e li disarmò. A Clermont i dragoni del conte di Damas si rifiutarono di seguire i loro ufficiali.",
  },

  dragoni_ribelli: {
    col: 10, lane: 1, atto: "Atto II · La strada per Varennes",
    luogo: "Sainte-Menehould – Clermont", data: "21 giugno 1791, sera",
    sfondo: "villaggio", ora: "notte", umore: "tensione",
    testo: [
      "I dragoni esitano. Intorno a loro la gente grida: «Viva la Nazione!»",
      ["Guardia", "Non spareremo sui nostri fratelli!"],
      "La campana suona a stormo. Drouet, intanto, è già sparito.",
    ],
    scelte: [
      { t: "Fuggi verso Varennes prima che la folla si chiuda", vai: "fine_ponte", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "A Sainte-Menehould e a Clermont molti soldati non obbedirono agli ufficiali che volevano proteggere il re: la popolazione e la Guardia Nazionale li convinsero a stare dalla parte della Nazione.",
  },

  bosco: {
    col: 10, lane: -1, atto: "Atto II · La strada per Varennes",
    luogo: "Foresta dell'Argonne", data: "21 giugno 1791, notte",
    sfondo: "bosco", ora: "notte", umore: "silenzio",
    testo: [
      "La berlina sobbalza su un sentiero di terra. Gli alberi si chiudono sopra di voi. È buio pesto.",
      "Una ruota si infila in una buca. Le guardie del corpo spingono, i cavalli sbuffano.",
      ["Malden", "Maestà, la carrozza non si muove più. Possiamo continuare a piedi verso est, oppure cercare aiuto in qualche fattoria."],
    ],
    scelte: [
      { t: "Cerca aiuto in una fattoria", vai: "fine_argonne", h: false, ef: { sospetto: 3 } },
      { t: "Prosegui a piedi verso est fino all'alba", vai: "fine_dun", h: false, ef: { ritardo: 3 } },
    ],
    fatto: "Nella foresta dell'Argonne non entrò la berlina ma Guillaume, il compagno di Drouet: prese le scorciatoie del bosco per arrivare a Varennes prima del re.",
  },

  /* ============================== ATTO III ============================== */

  clermont: {
    col: 9.5, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Clermont-en-Argonne", data: "21 giugno 1791, ore 21:30 circa",
    sfondo: "villaggio", ora: "notte", umore: "tensione",
    testo: [
      "Clermont. Qui aspetta il colonnello conte di Damas con 145 dragoni. Ma le strade sono piene di gente sospettosa.",
      ["Mme Élisabeth", "Fratello, ci sono i soldati! Siamo salvi?"],
      "Damas si avvicina alla berlina e parla a bassa voce con il re. Ha paura che la folla si ribelli: non vuole muovere la scorta.",
      { intanto: "Nei boschi dell'Argonne, nello stesso momento", t: "Drouet e Guillaume sanno che la berlina ha preso la strada di Varennes. Invece di passare per Clermont tagliano per i boschi, al galoppo nel buio, per arrivare prima di lei." },
    ],
    scelte: [
      { t: "Prosegui senza scorta: meglio non provocare la folla", vai: "varennes", h: true, ef: { ritardo: 0.5 } },
      { t: "Ordina a Damas di scortarvi con tutti i suoi dragoni", vai: "dragoni_ribelli", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "Verso le 21:30, a Clermont-en-Argonne, il colonnello de Damas con 145 dragoni non mosse la scorta per timore della folla. Quando più tardi diede l'ordine di partire, i suoi soldati si rifiutarono. Intanto Drouet tagliava per i boschi evitando la città e superava la berlina.",
  },

  varennes: {
    col: 10, lane: 0, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes-en-Argonne, città alta", data: "21 giugno 1791, ore 23:15 – 23:30",
    sfondo: "villaggio", ora: "notte", umore: "tensione",
    testo: [
      "Varennes. Una cittadina divisa in due dal fiume Aire. Qui dovevano esserci i cavalli freschi.",
      "Ma i cavalli non ci sono. Il cambio è stato spostato nella città bassa, al di là del ponte, e nessuno l'ha detto ai viaggiatori. Il postiglione bussa alle porte nel buio.",
      "Due cavalieri passano di corsa accanto alla berlina: sono Drouet e Guillaume. Svegliano il procuratore del comune, il droghiere Jean-Baptiste Sauce, e sbarrano il ponte sull'Aire con un carro.",
      "La berlina viene fermata sotto una volta, vicino alla casa di Sauce.",
      ["Sauce", "Signori, i passaporti, prego. Ordini della municipalità."],
    ],
    scelte: [
      { t: "Mostra il passaporto della baronessa di Korff", vai: "casa_sauce", h: true },
      { t: "Ordina alle guardie del corpo di forzare il ponte", vai: "fine_ponte", h: false, ef: { sospetto: 3 } },
    ],
    fatto: "Tra le 23:15 e le 23:30 la berlina arrivò a Varennes. I cavalli di ricambio erano stati spostati nella città bassa senza avvisare il re. Drouet sbarrò il ponte sull'Aire con un carro e la berlina fu fermata sotto una volta, presso la casa del procuratore Sauce.",
  },

  varennes_scorta: {
    col: 10, lane: 1, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes-en-Argonne", data: "21 giugno 1791, ore 21",
    sfondo: "villaggio", ora: "notte", umore: "fretta",
    testo: [
      "La berlina entra a Varennes circondata da ussari e dragoni. I cavalli freschi sono pronti nella città bassa, di là dal ponte.",
      "Gli abitanti guardano dalle finestre. Nessuno osa fare domande.",
      ["Choiseul", "Maestà, il ponte è libero. Dall'altra parte c'è la strada per Dun e Stenay, e poi Montmédy."],
    ],
    scelte: [
      { t: "Attraversa subito il ponte, senza fermarti", vai: "fine_confine", h: false },
      { t: "Fermati per far riposare i bambini", vai: "fine_ponte", h: false, ef: { ritardo: 1, sospetto: 2 } },
    ],
    fatto: "Questa è la Varennes che Bouillé aveva immaginato: a lui sarebbero bastate due o tre ore di anticipo per mettere al sicuro la famiglia reale.",
  },

  casa_sauce: {
    col: 11, lane: 0, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes, casa del procuratore Sauce", data: "22 giugno 1791, ore 1 – 6",
    sfondo: "interno", ora: "notte", umore: "silenzio",
    testo: [
      "Il passaporto è in regola, firmato dal ministro. Ma Sauce è prudente: con la scusa che è troppo tardi per ripartire, fa salire la famiglia nella sua casa, sopra la bottega.",
      "Viene chiamato il giudice Destez, che anni prima è stato a Versailles.",
      ["Destez", "(inginocchiandosi) Ah! Sire..."],
      "Verso le 2 il re smette di fingere.",
      ["Luigi XVI", "Ebbene sì, sono il vostro re."],
      "Durante la notte arrivano Choiseul, Goguelat e Damas con pochi ussari. Provano a liberare la famiglia, ma la folla e la Guardia Nazionale li bloccano. Verso le 5:30 arriva il comandante Deslon.",
      { intanto: "Dintorni di Stenay, prima dell'alba", t: "Il generale Bouillé ha aspettato tutta la notte notizie che non arrivano. Quando finalmente sa che il re è fermo a Varennes, fa montare a cavallo il reggimento Royal-Allemand. Ma Varennes è lontana." },
      ["Deslon", "Sire, i miei cavalieri possono aprirvi la strada con la forza. Datemi l'ordine."],
    ],
    scelte: [
      { t: "Rifiuta: niente sangue, aspetta l'arrivo di Bouillé", vai: "romeuf", h: true, ef: { ritardo: 1 } },
      { t: "Accetta: che gli ussari aprano la strada con la forza", vai: "scontro", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "Il giudice Jacques Destez riconobbe il re, che verso le 2 ammise la propria identità. Fallì il tentativo di liberazione di Choiseul, Damas e Goguelat. Il re rifiutò di usare la forza: non voleva spargimento di sangue e sperava nell'arrivo di Bouillé.",
  },

  scontro: {
    col: 12, lane: 1, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes, ponte sull'Aire", data: "22 giugno 1791, alba",
    sfondo: "ponte", ora: "alba", umore: "fretta",
    testo: [
      "Gli ussari montano a cavallo. Le guardie nazionali di Varennes puntano due cannoni sul ponte. Migliaia di contadini sono arrivati nella notte dai villaggi vicini.",
      ["Deslon", "Sciabole in pugno! Per il re!"],
      ["Maria Antonietta", "(stringendo i figli) Mio Dio..."],
    ],
    scelte: [
      { t: "Dai l'ordine di caricare", vai: "fine_guerra", h: false },
      { t: "Ferma tutto: «Non voglio che si versi sangue francese per me»", vai: "romeuf", h: true, ef: { ritardo: 1 } },
    ],
    fatto: "All'alba del 22 giugno a Varennes erano accorsi migliaia di contadini e guardie nazionali dai villaggi vicini. Un attacco degli ussari avrebbe probabilmente causato una strage.",
  },

  romeuf: {
    col: 13, lane: 0, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes, casa Sauce", data: "22 giugno 1791, ore 6 – 7",
    sfondo: "interno", ora: "alba", umore: "tensione",
    testo: [
      "Alle 6 arrivano da Parigi Romeuf, l'aiutante di Lafayette, e l'ufficiale Bayon. Portano il decreto dell'Assemblea Nazionale che ordina di fermare la famiglia reale.",
      ["Romeuf", "(a voce bassa, imbarazzato) Sire... è un ordine dell'Assemblea."],
      ["Luigi XVI", "Non c'è più re in Francia."],
      "La regina strappa il decreto e lo getta a terra: non vuole che tocchi il letto dove dormono i suoi figli.",
      "Fuori, la folla grida: «A Parigi! A Parigi!»",
    ],
    scelte: [
      { t: "Obbedisci al decreto e risali sulla berlina", vai: "ritorno", h: true },
      { t: "Prendi tempo: Bouillé non può essere lontano", vai: "bouille_tardi", h: false, ef: { ritardo: 1, sospetto: 2 } },
    ],
    fatto: "Alle 6 giunsero Bayon e Romeuf con il decreto dell'Assemblea. Il re cercò di prendere tempo, ma alle 7 il convoglio ripartì verso Parigi. Bouillé arrivò alle 9, troppo tardi.",
  },

  bouille_tardi: {
    col: 14, lane: 1, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes, sponda dell'Aire", data: "22 giugno 1791, ore 9",
    sfondo: "ponte", ora: "giorno", umore: "fretta",
    testo: [
      "Il re finge un malore, chiede da mangiare, si fa aspettare. Alle nove i cavalieri del Royal-Allemand compaiono sulle colline.",
      ["Bouillé", "Il fiume è sbarrato e la città è piena di guardie nazionali! Non possiamo passare senza una battaglia."],
      "Dall'altra parte dell'Aire, la folla circonda la berlina.",
    ],
    scelte: [
      { t: "Fai segno a Bouillé di attaccare", vai: "fine_battaglia", h: false },
      { t: "Rinuncia e parti per Parigi", vai: "finale_storico", h: true },
    ],
    fatto: "Bouillé arrivò sulle alture vicino a Varennes quando la berlina era già partita. Il ponte era sbarrato e i suoi cavalli erano stanchi. Rinunciò all'inseguimento e poco dopo fuggì all'estero.",
  },

  ritorno: {
    col: 14, lane: 0, atto: "Epilogo · Il ritorno",
    luogo: "Châlons e Dormans", data: "22 – 23 giugno 1791",
    sfondo: "strada", ora: "giorno", umore: "silenzio",
    testo: [
      "La berlina torna indietro lentamente, scortata da circa 6.000 guardie nazionali e da una folla immensa. Il 22 alle 23:30 arriva a Châlons.",
      { intanto: "Parigi, gli stessi giorni", t: "L'Assemblea sospende il re dalle sue funzioni. Sui muri compaiono manifesti: chi applaudirà il re sarà frustato, chi lo insulterà sarà impiccato." },
      "La mattina del 23, tra Épernay e Dormans, salgono a bordo i commissari dell'Assemblea: Barnave, Pétion e Latour-Maubourg. Il giovane avvocato Antoine Barnave e Jérôme Pétion si siedono in mezzo alla famiglia reale.",
      ["Barnave", "Madame, non tutti i rivoluzionari vogliono la fine della monarchia."],
    ],
    scelte: [
      { t: "Ascolta Barnave e parla con lui con rispetto", vai: "finale_storico", h: true },
      { t: "Resta in un silenzio sdegnoso per tutto il viaggio", vai: "finale_storico", h: false },
    ],
    fatto: "Durante il viaggio di ritorno la regina e Barnave parlarono a lungo. Dopo Varennes Barnave diventò un consigliere segreto di Maria Antonietta e sostenne una monarchia costituzionale.",
  },

  /* ============================== FINALI ============================== */

  finale_storico: {
    col: 15, lane: 0, finale: "La storia vera",
    luogo: "Parigi: barriera des Ternes, Champs-Élysées, Tuileries", data: "25 giugno 1791, pomeriggio e sera",
    sfondo: "palazzo", ora: "tramonto", umore: "silenzio",
    testo: [
      "La berlina entra a Parigi dalla barriera des Ternes e scende lungo gli Champs-Élysées. Migliaia di persone sono in strada, ma nessuno parla e nessuno si toglie il cappello davanti al re.",
      "Le guardie nazionali tengono il fucile rovesciato, come a un funerale. Alle Tuileries il re viene messo sotto sorveglianza.",
      "Il re è sospeso dalle sue funzioni. Il 17 luglio, al Campo di Marte, la Guardia Nazionale spara sulla folla che firma una petizione per la repubblica. Ad agosto Austria e Prussia firmano la Dichiarazione di Pillnitz.",
      "Nessuno si fida più del re. Nell'agosto 1792 la monarchia cade. Luigi XVI sarà ghigliottinato il 21 gennaio 1793, Maria Antonietta il 16 ottobre dello stesso anno.",
    ],
    fatto: "La fuga a Varennes distrusse la fiducia nel re. Prima molti francesi credevano a una monarchia costituzionale. Dopo, l'idea di una repubblica divenne sempre più forte.",
  },

  /* ===================== BIVI: qui la storia cambia strada =====================
   * Non sono finali: da qui si prosegue verso "L'arresto" o "Rapiti dalla Confraternita". */

  fine_tuileries: {
    col: 4, lane: 2, atto: "Atto I · La fuga dal palazzo",
    luogo: "Tuileries, cortile dei Principi", data: "21 giugno 1791, notte",
    sfondo: "palazzo", ora: "notte", umore: "tensione",
    testo: [
      "Una sentinella riconosce il passo pesante del re sotto il cappello da valletto.",
      ["Guardia", "Alt! Chi va là? ... Ma... Sire?!"],
      "Dal palazzo arrivano grida e torce. Lafayette sta correndo verso il cortile.",
      "In quel momento una porticina di servizio si apre nel muro. Un giovane con un cappuccio scuro vi fa segno di entrare, senza dire una parola.",
    ],
    scelte: [
      { t: "Arrenditi: è inutile resistere", vai: "finale_arresto", h: false },
      { t: "Segui l'uomo incappucciato nel passaggio", vai: "finale_assassini", h: false },
    ],
    fatto: "Nella realtà la famiglia uscì dalle Tuileries senza essere scoperta. Il pericolo arrivò solo dopo, lungo la strada.",
  },

  fine_barriera: {
    col: 4, lane: -2, atto: "Atto I · La fuga dal palazzo",
    luogo: "Barriera Saint-Martin", data: "21 giugno 1791, notte",
    sfondo: "strada_citta", ora: "notte", umore: "tensione",
    testo: [
      "Gli invitati alle nozze sono allegri, ma un doganiere nota il bambino vestito da femmina e le mani troppo bianche della \"governante\".",
      ["Guardia", "Fermi tutti! Questi non sono servitori!"],
      "Sui tetti sopra la barriera, una sagoma scura vi osserva. Poi salta giù, senza un rumore.",
    ],
    scelte: [
      { t: "Alza le mani e consegnati ai doganieri", vai: "finale_arresto", h: false },
      { t: "Approfitta della confusione e corri verso la sagoma", vai: "finale_assassini", h: false },
    ],
    fatto: "Nella realtà la famiglia uscì da Parigi in fiacre verso le 2, dalla barriera Saint-Martin, e nessuno la fermò.",
  },

  fine_regina: {
    col: 5, lane: -2, atto: "Atto II · La strada per Varennes",
    luogo: "Parigi e la strada di Bondy", data: "21 giugno 1791, alba",
    sfondo: "strada_citta", ora: "alba", umore: "silenzio",
    testo: [
      "La berlina parte senza la regina. All'alba, per le strade di Parigi, una donna sola con un mantello scuro cammina in fretta verso la barriera.",
      "Una pattuglia della Guardia Nazionale la nota. Ma anche qualcun altro la sta seguendo dai tetti.",
      ["Luigi XVI", "(nella berlina) Non posso lasciarla... non posso."],
    ],
    scelte: [
      { t: "Il re fa tornare indietro la berlina per cercarla", vai: "finale_arresto", h: false },
      { t: "La regina segue l'uomo che le fa segno da un vicolo", vai: "finale_assassini", h: false },
    ],
    fatto: "Nella realtà la famiglia restò sempre unita: la scelta di non separarsi fu anzi una delle cause della lentezza della fuga.",
  },

  fine_sommevesle: {
    col: 9, lane: -2, atto: "Atto II · La strada per Varennes",
    luogo: "Pont-de-Somme-Vesle", data: "21 giugno 1791, notte",
    sfondo: "campagna", ora: "notte", umore: "tensione",
    testo: [
      "La folla cresce. Qualcuno porta una lanterna vicino al finestrino.",
      ["Contadino", "È il re! È il re che scappa!"],
      "Da Châlons stanno arrivando le guardie nazionali. Ai margini del bosco, tre figure con il cappuccio aspettano immobili.",
    ],
    scelte: [
      { t: "Aspetta le guardie nazionali di Châlons", vai: "finale_arresto", h: false },
      { t: "Scendi dalla berlina e corri verso il bosco", vai: "finale_assassini", h: false },
    ],
    fatto: "A Pont-de-Somme-Vesle i contadini erano davvero agitati, ma contro gli ussari, non contro la berlina, che passò senza fermarsi.",
  },

  fine_argonne: {
    col: 11, lane: -2, atto: "Atto III · La notte di Varennes",
    luogo: "Una fattoria dell'Argonne", data: "22 giugno 1791, alba",
    sfondo: "bosco", ora: "alba", umore: "silenzio",
    testo: [
      "Il contadino vi apre la porta, vi offre del pane... e manda il figlio di corsa al villaggio.",
      "All'alba si sentono i tamburi delle guardie nazionali. Ma nel fienile c'è un uomo che non avevate visto entrare.",
      ["Arno", "Se volete vivere, venite con me. Adesso."],
    ],
    scelte: [
      { t: "Resta: non ti fidi di uno sconosciuto", vai: "finale_arresto", h: false },
      { t: "Segui lo sconosciuto fuori dal retro", vai: "finale_assassini", h: false },
    ],
    fatto: "Nella realtà la famiglia non lasciò mai la strada maestra: fu fermata a Varennes.",
  },

  fine_dun: {
    col: 12, lane: -2, atto: "Atto III · La notte di Varennes",
    luogo: "Dintorni di Dun-sur-Meuse", data: "22 giugno 1791",
    sfondo: "campagna", ora: "giorno", umore: "silenzio",
    testo: [
      "Dopo una notte di cammino, laceri e affamati, vedete dei soldati sulla strada. Sono cavalieri di Bouillé o guardie nazionali? Da lontano non si capisce.",
      "Dietro di voi, tra i cespugli, qualcuno sussurra il vostro vero nome.",
    ],
    scelte: [
      { t: "Vai incontro ai soldati sulla strada", vai: "finale_arresto", h: false },
      { t: "Voltati verso chi ti ha chiamato", vai: "finale_assassini", h: false },
    ],
    fatto: "Bouillé aspettava davvero con le sue truppe tra Dun, Stenay e Montmédy, ma il re non arrivò mai.",
  },

  fine_ponte: {
    col: 11, lane: 2, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes, ponte sull'Aire", data: "21 giugno 1791, notte",
    sfondo: "ponte", ora: "notte", umore: "tensione",
    testo: [
      "Le guardie del corpo tentano di spostare il carro che blocca il ponte. Parte un colpo di fucile, poi un altro.",
      "Nel buio è il caos. Qualcuno spalanca lo sportello della berlina.",
      ["Arno", "Giù la testa, Maestà! Di qua!"],
    ],
    scelte: [
      { t: "Resta nella berlina e aspetta che finisca", vai: "finale_arresto", h: false },
      { t: "Afferra la mano dello sconosciuto", vai: "finale_assassini", h: false },
    ],
    fatto: "A Varennes nessuno sparò: il re si arrese pacificamente e non diede mai l'ordine di usare la forza.",
  },

  fine_confine: {
    col: 12, lane: 2, atto: "Atto III · La notte di Varennes",
    luogo: "Strada di Stenay, verso Montmédy", data: "22 giugno 1791, alba",
    sfondo: "fortezza", ora: "alba", umore: "fretta",
    testo: [
      "All'alba la fortezza di Montmédy è già in vista. Ce l'avete quasi fatta.",
      "Ma a Stenay la Guardia Nazionale ha saputo del vostro passaggio e ha sbarrato la strada. Choiseul guarda la barricata e impallidisce.",
      "Un uomo con un mantello e un cappuccio si avvicina a cavallo. Dice di venire da parte di Bouillé e indica un sentiero nel bosco.",
    ],
    scelte: [
      { t: "Prova a passare il posto di blocco", vai: "finale_arresto", h: false },
      { t: "Fidati dell'uomo col cappuccio e prendi il sentiero", vai: "finale_assassini", h: false },
    ],
    fatto: "Il re non arrivò mai vicino a Montmédy: fu fermato a Varennes, a circa 50 km dalla meta.",
  },

  fine_guerra: {
    col: 13, lane: 2, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes", data: "22 giugno 1791, alba",
    sfondo: "ponte", ora: "alba", umore: "fretta",
    testo: [
      "Le sciabole brillano al sole. I cannoni della Guardia Nazionale sparano. Il fiume Aire si tinge di rosso.",
      "Gli ussari sono troppo pochi contro migliaia di persone. La carica si spezza sul ponte.",
      "Tra il fumo, una figura incappucciata salta da un tetto all'altro, dritta verso la vostra carrozza.",
    ],
    scelte: [
      { t: "Ordina la resa per fermare la strage", vai: "finale_arresto", h: false },
      { t: "Lasciati portare via dall'incappucciato", vai: "finale_assassini", h: false },
    ],
    fatto: "Luigi XVI rifiutò sempre di usare la forza contro i francesi, a Varennes come più tardi, il 10 agosto 1792.",
  },

  fine_battaglia: {
    col: 14.5, lane: 2, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes, guado dell'Aire", data: "22 giugno 1791, mattina",
    sfondo: "ponte", ora: "giorno", umore: "fretta",
    testo: [
      "I cavalieri del Royal-Allemand cercano un guado e si gettano nel fiume. Le guardie nazionali sparano dalle case.",
      ["Maria Antonietta", "A che prezzo, mio Dio... a che prezzo."],
      "Nella confusione la berlina resta ferma in mezzo alla piazza. Un giovane in mantello blu scuro si arrampica fino al finestrino.",
    ],
    scelte: [
      { t: "Aspetta l'esito della battaglia", vai: "finale_arresto", h: false },
      { t: "Apri lo sportello al giovane", vai: "finale_assassini", h: false },
    ],
    fatto: "Bouillé arrivò davvero vicino a Varennes verso le 9 del 22 giugno, ma il re era già partito. Il ponte era sbarrato, i suoi cavalli erano esausti, e rinunciò.",
  },

  fine_sospetto: {
    col: null, lane: -2, atto: "Svolta",
    luogo: "Lungo la strada", data: "Giugno 1791",
    sfondo: "villaggio", ora: "notte", umore: "tensione",
    testo: [
      "Troppi sguardi, troppe domande, troppi gesti strani. Qualcuno ha capito chi viaggia nella berlina.",
      ["Contadino", "Suonate le campane! È il re!"],
      "La strada si riempie di gente armata di forconi e fucili. Solo un vicolo buio resta libero, e in fondo c'è qualcuno che vi aspetta.",
    ],
    scelte: [
      { t: "Arrenditi alla folla", vai: "finale_arresto", h: false },
      { t: "Infilati nel vicolo buio", vai: "finale_assassini", h: false },
    ],
    fatto: "Il sospetto degli abitanti fu davvero l'arma più forte contro la fuga: la notizia corse di villaggio in villaggio più veloce della berlina.",
  },

  /* ============================== GLI ALTRI DUE FINALI ============================== */

  finale_arresto: {
    col: 15, lane: -1, finale: "L'arresto",
    luogo: "Sulla strada del ritorno", data: "Giugno 1791",
    sfondo: "strada", ora: "tramonto", umore: "silenzio",
    testo: [
      "La Guardia Nazionale circonda la famiglia reale. Questa volta non c'è un procuratore gentile né una casa dove riposare: ci sono baionette, grida e una carrozza scortata da centinaia di uomini armati.",
      ["Luigi XVI", "Fate di me ciò che volete, ma risparmiate i miei figli."],
      "Il viaggio verso Parigi è lento e umiliante. In città la notizia corre: il re ha tentato di scappare, e non è arrivato nemmeno a Varennes.",
      "La fiducia del popolo nel re è distrutta. Come nella storia vera, la strada porta alla caduta della monarchia e alla ghigliottina.",
    ],
    fatto: "Anche nella realtà la fuga finì con un arresto e un ritorno a Parigi, ma a Varennes, dopo quasi 24 ore di viaggio e oltre 200 km. Il re fu sospeso e poi, nel 1792, deposto.",
  },

  finale_assassini: {
    col: 15, lane: 1, finale: "Rapiti dalla Confraternita",
    luogo: "Parigi, un rifugio segreto", data: "Giugno 1791",
    sfondo: "interno", ora: "notte", umore: "tensione",
    testo: [
      "Passaggi segreti, tetti, cantine. Quando finalmente vi fermate, siete in una stanza nascosta sotto le strade di Parigi. Intorno a voi uomini e donne con il cappuccio, e un simbolo inciso sul muro.",
      ["Arno", "Mi chiamo Arno Dorian. Non vi abbiamo salvati, Maestà: vi abbiamo presi. La Confraternita degli Assassini non può lasciare il re di Francia nelle mani dei Templari."],
      ["Maria Antonietta", "Templari? Assassini? Di che cosa state parlando?"],
      ["Arno", "Di chi muove davvero i fili di questa Rivoluzione. Da oggi siete sotto la nostra protezione... e sotto la nostra sorveglianza."],
      "A Parigi nessuno sa più dove sia il re. L'Assemblea dichiara che è stato rapito. La storia di Francia prende una strada che nessun libro racconterà mai.",
    ],
    fatto: "Questo finale è pura fantasia. Arno Dorian è il protagonista del videogioco Assassin's Creed Unity (Ubisoft, 2014), ambientato nella Parigi della Rivoluzione francese. Curiosità vera: dopo Varennes l'Assemblea Nazionale sostenne davvero che il re era stato \"rapito\", per salvare la monarchia costituzionale.",
  },
};

/* Cronologia reale mostrata nel "Dossier storico" */
const CRONOLOGIA = [
  ["5–6 ottobre 1789", "La folla porta la famiglia reale da Versailles alle Tuileries."],
  ["2 aprile 1791", "Muore Mirabeau, che cercava un accordo tra re e Rivoluzione."],
  ["18 aprile 1791", "La folla impedisce al re di andare a Saint-Cloud per Pasqua."],
  ["20 giugno, 17:00–20:30", "Parigi (Tivoli e Tuileries): la regina passeggia con i figli a Tivoli; alle 20:30 il Delfino cena. Da dodici notti il cavaliere di Coigny esce alla stessa ora imitando il re."],
  ["20 giugno, ~22:30", "Tuileries / Petit Carrousel: i bambini escono con Madame de Tourzel sul fiacre guidato da Fersen, che fa giri di depistaggio."],
  ["20–21 giugno, 23:30–0:30", "Cortile delle Tuileries: il re si traveste; la regina incrocia la carrozza di La Fayette, si nasconde, si smarrisce e sale sul fiacre verso le 0:30."],
  ["21 giugno, ~2:00", "Barriera Saint-Martin e Bondy: trasbordo porta a porta sulla berlina a sei cavalli; a Bondy si unisce il cabriolet con le due cameriere."],
  ["21 giugno, alba e mattina", "Meaux, Montmirail, Étoges, Fromentières, Chaintrix: guasto alle tirelle; il re parla con i contadini; a Chaintrix viene riconosciuto ma non fermato. Verso le 7, a Parigi, si scopre la fuga."],
  ["21 giugno, 16:00–16:30", "Châlons-sur-Marne: quasi 3 ore di ritardo; la popolazione applaude."],
  ["21 giugno, 17:30", "Pont-de-Somme-Vesle: Choiseul, circondato da contadini armati, ritira i suoi 40 ussari."],
  ["21 giugno, ~18:00", "Pont-de-Somme-Vesle: la berlina non trova nessuna scorta."],
  ["21 giugno, 19:30–20:00", "Sainte-Menehould: Drouet riconosce il re confrontandolo con un assegnato da 50 lire; alle 21 parte all'inseguimento con Guillaume."],
  ["21 giugno, ~21:30", "Clermont-en-Argonne: Damas (145 dragoni) non muove la scorta. Drouet taglia per i boschi e supera la berlina."],
  ["21 giugno, 23:15–23:30", "Varennes-en-Argonne: cavalli spostati nella città bassa; Drouet sbarra il ponte sull'Aire; la berlina è fermata presso la casa di Sauce."],
  ["22 giugno, 1:00–7:00", "Casa Sauce: verso le 2 il re ammette la sua identità; fallisce la liberazione tentata da Choiseul, Damas e Goguelat. Alle 6 arrivano Bayon e Romeuf; alle 7 si riparte per Parigi."],
  ["22 giugno, 9:00", "Bouillé arriva a Varennes, troppo tardi."],
  ["22–23 giugno", "Châlons e Dormans: scorta di circa 6.000 guardie nazionali; il 23 salgono a bordo Barnave, Pétion e Latour-Maubourg."],
  ["25 giugno, pomeriggio/sera", "Parigi: barriera des Ternes, Champs-Élysées, Tuileries. Folla silenziosa e a capo coperto; il re è messo sotto sorveglianza."],
  ["17 luglio 1791", "Strage del Campo di Marte."],
  ["27 agosto 1791", "Dichiarazione di Pillnitz di Austria e Prussia."],
  ["21 gennaio 1793", "Luigi XVI viene ghigliottinato."],
];

const FONTI = [
  ["Wikipedia (francese) – Fuite de Varennes", "https://fr.wikipedia.org/wiki/Fuite_de_Varennes"],
  ["Wikipedia (inglese) – Flight to Varennes", "https://en.wikipedia.org/wiki/Flight_to_Varennes"],
  ["World History Encyclopedia – Flight to Varennes", "https://www.worldhistory.org/Flight_to_Varennes/"],
  ["Wikipedia – Jean-Baptiste Drouet", "https://en.wikipedia.org/wiki/Jean-Baptiste_Drouet_(revolutionary)"],
  ["T. Tackett, When the King Took Flight, Harvard University Press, 2003", ""],
];
