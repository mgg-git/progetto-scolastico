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
    luogo: "Tuileries, camera del re", data: "20 giugno 1791, ore 23",
    sfondo: "interno", ora: "notte", umore: "tensione",
    testo: [
      "È la notte del 20 giugno. La fuga, già rimandata più volte, è fissata per stanotte.",
      "Madame de Tourzel ha già portato fuori i bambini. Il Delfino Luigi Carlo, sei anni, è vestito da bambina: per tutti si chiamerà Aglaé.",
      "Nei documenti Madame de Tourzel è la ricca \"baronessa di Korff\". La regina è la governante \"Madame Rochet\". Il re è il suo intendente, \"monsieur Durand\".",
      "Come ogni sera inizia il coucher, la cerimonia in cui il re va a letto davanti ai cortigiani. Ma stasera il generale Lafayette si trattiene più del solito a chiacchierare.",
      ["Lafayette", "Una serata tranquilla, Maestà. Parigi dorme."],
      ["Luigi XVI", "(Ogni minuto che passa è un minuto perso...)"],
    ],
    scelte: [
      { t: "Recita il coucher fino in fondo, con calma", vai: "regina_persa", h: true, ef: { ritardo: 0.5 } },
      { t: "Congeda Lafayette in fretta, fingendo un gran sonno", vai: "sospetto_lafayette", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "La sera del 20 giugno Lafayette e il suo aiutante Romeuf fecero la solita visita di cortesia al coucher del re, ritardando la partenza. Il re aspettò che tutti se ne andassero, poi si fece mettere a letto e uscì vestito da valletto.",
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
      { t: "È troppo rischioso: raggiungi la carrozza di Fersen in rue de l'Échelle", vai: "regina_persa", h: true, ef: { ritardo: 0.5 } },
    ],
    fatto: "In parte è vero: la notte del 20 giugno i membri della famiglia lasciarono il palazzo a piedi, uno alla volta e travestiti. Poi però salirono su una carrozza da noleggio guidata da Fersen, che li aspettava in rue de l'Échelle. Nessuno pensò di attraversare Parigi a piedi.",
  },

  regina_persa: {
    col: 3, lane: 0, atto: "Atto I · La fuga dal palazzo",
    luogo: "Rue de l'Échelle, vicino al Louvre", data: "21 giugno 1791, ore 0:30",
    sfondo: "strada_citta", ora: "notte", umore: "tensione",
    testo: [
      "Fersen, travestito da cocchiere, aspetta su una carrozza da noleggio. Dentro ci sono già i bambini, Madame de Tourzel, Madame Élisabeth e il re.",
      "Manca la regina.",
      "Uscita dal palazzo con una guardia del corpo, si è persa nelle stradine intorno al Louvre. A un certo punto ha visto passare a pochi metri la carrozza di Lafayette, illuminata dalle torce, e si è nascosta nell'ombra.",
      ["Luigi XVI", "Mezz'ora... dov'è finita?"],
      ["Fersen", "Maestà, ogni minuto conta. Il piano ha orari precisi: gli ussari ci aspettano a Pont-de-Somme-Vesle."],
    ],
    scelte: [
      { t: "Aspetta la regina, costi quel che costi", vai: "villette", h: true, ef: { ritardo: 1 } },
      { t: "Parti senza di lei: vi raggiungerà con un'altra vettura", vai: "senza_regina", h: false, ef: { sospetto: 1 } },
    ],
    fatto: "Maria Antonietta si perse davvero nelle strade intorno al Louvre e arrivò alla carrozza verso le 0:35, circa mezz'ora dopo il previsto. Secondo il racconto tradizionale si nascose al passaggio della carrozza di Lafayette. Il re l'aspettò.",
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
    luogo: "Barriera di Saint-Martin", data: "20 giugno 1791, ore 23:30",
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
      ["Malden", "Alla barriera controllano chiunque esca a piedi di notte. Ho sentito che stasera c'è una festa di nozze tra i doganieri..."],
    ],
    scelte: [
      { t: "Prova a passare a piedi, mescolati agli invitati alle nozze", vai: "fine_barriera", h: false, ef: { sospetto: 3 } },
      { t: "Manda Malden a chiamare la berlina che aspetta fuori città", vai: "villette", h: false, ef: { ritardo: 2 } },
    ],
    fatto: "Il dettaglio delle nozze è vero: secondo le fonti, alla barriera della Villette i doganieri stavano festeggiando un matrimonio e lasciarono passare la carrozza senza controlli. Ma la famiglia viaggiava in carrozza, non a piedi.",
  },

  /* ============================== ATTO II ============================== */

  villette: {
    col: 4, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Barriera della Villette → Bondy", data: "21 giugno 1791, ore 1:20 – 2:30",
    sfondo: "strada", ora: "notte", umore: "fretta",
    testo: [
      "Alla barriera della Villette i doganieri festeggiano un matrimonio. Nessuno controlla la carrozza.",
      "A Bondy aspetta la grande berlina verde e gialla. Tre ex guardie del corpo, Malden, Moustier e Valory, in livrea gialla da corriere, sono pronte a scortarla. Due cameriere seguono in un calesse.",
      ["Fersen", "Maestà, qui le mie strade si dividono dalle vostre. Ma posso ancora venire con voi fino a Montmédy, se lo ordinate."],
      ["Luigi XVI", "Conte, avete già fatto tanto per noi..."],
    ],
    scelte: [
      { t: "Ringrazia Fersen e lascialo partire per Bruxelles", vai: "chaintrix", h: true },
      { t: "Chiedi a Fersen di restare e guidare il viaggio", vai: "fersen_resta", h: false, ef: { ritardo: -0.5 } },
    ],
    fatto: "Fersen guidò la carrozza da noleggio fuori Parigi e lasciò la famiglia a Bondy. Il re non volle che uno straniero li accompagnasse oltre, e Fersen partì verso il Belgio. Nessuno, sulla berlina, conosceva bene il percorso e gli orari del piano.",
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
    fatto: "Nella realtà il re non partì mai senza la moglie. Il vero problema fu il tempo perso aspettando: a Bondy la berlina arrivò con oltre un'ora di ritardo sul programma.",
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
    fatto: "La vera berlina era lenta. Montmirail fu raggiunta con circa tre ore di ritardo, Châlons con quasi quattro. Il ritardo crebbe ad ogni tappa.",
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
    luogo: "Fromentières – Chaintrix", data: "21 giugno 1791, pomeriggio",
    sfondo: "campagna", ora: "giorno", umore: "silenzio",
    testo: [
      "Il sole è alto, fa caldo. Il re, sollevato di essere lontano da Parigi, scende a sgranchirsi le gambe e parla con i contadini.",
      "Poco dopo Chaintrix i cavalli cadono e i finimenti si rompono. Bisogna riparare.",
      ["Contadino", "Bella carrozza, monsieur. Andate lontano?"],
      ["Luigi XVI", "Molto lontano, amico mio. Com'è il raccolto quest'anno?"],
      "A Chaintrix il mastro di posta sembra riconoscere qualcuno. La regina regala un oggetto d'argento.",
    ],
    scelte: [
      { t: "Chiacchiera con i contadini mentre riparano i finimenti", vai: "chalons", h: true, ef: { ritardo: 1, sospetto: 1 } },
      { t: "Resta chiuso nella berlina con le tendine abbassate", vai: "chalons", h: false, ef: { ritardo: 0.5 } },
    ],
    fatto: "Le fonti raccontano che il re scese più volte dalla berlina e parlò con la gente. Dopo Chaintrix i cavalli caddero e i finimenti si spezzarono: servì circa mezz'ora per ripararli. A ogni sosta qualcuno poteva riconoscere il re.",
  },

  chalons: {
    col: 6, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Châlons", data: "21 giugno 1791, pomeriggio",
    sfondo: "villaggio", ora: "giorno", umore: "tensione",
    testo: [
      "Châlons è la città più grande del percorso. La berlina cambia cavalli alla posta di monsieur Viet.",
      "Una piccola folla si raduna intorno alla carrozza. Qualcuno applaude, qualcuno guarda con troppa attenzione.",
      ["Mme de Tourzel", "Siamo in ritardo di quasi quattro ore. Speriamo che gli ussari ci abbiano aspettato."],
      ["Luigi XVI", "Dopo Châlons saremo al sicuro. La scorta ci aspetta a Pont-de-Somme-Vesle."],
    ],
    scelte: [
      { t: "Riparti in fretta verso Pont-de-Somme-Vesle", vai: "sommevesle", h: true },
      { t: "Saluta la folla dal finestrino", vai: "sommevesle", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "A Châlons la berlina arrivò con circa quattro ore di ritardo. Alcune persone probabilmente riconobbero il re, ma nessuno lo fermò. Luigi XVI credeva che superata Châlons il pericolo fosse finito.",
  },

  sommevesle: {
    col: 7, lane: 0, atto: "Atto II · La strada per Varennes",
    luogo: "Pont-de-Somme-Vesle", data: "21 giugno 1791, ore 18",
    sfondo: "campagna", ora: "tramonto", umore: "tensione",
    testo: s => s.ritardo < 1.5 ? [
      "Ecco il ponte. E là, sulla collina, i mantelli blu degli ussari di Lauzun!",
      ["Choiseul", "Maestà! Siete in orario, Dio sia lodato. I miei quaranta ussari sono ai vostri ordini."],
    ] : [
      "Ecco il ponte. Ma dove dovevano esserci gli ussari del duca di Choiseul... non c'è nessuno.",
      "Choiseul aspettava da ore. I contadini, insospettiti da tutti quei soldati, pensavano che fossero venuti a riscuotere le tasse e si erano fatti minacciosi. Il messaggio portato dal parrucchiere della regina, Léonard, parlava di un tesoro e non di una carrozza. Credendo che la famiglia non sarebbe più arrivata, Choiseul se n'è andato con i suoi uomini attraverso i campi.",
      ["Maria Antonietta", "Siamo soli."],
    ],
    scelte: [
      { t: "Prosegui con la scorta di Choiseul", vai: "ussari", se: s => s.ritardo < 1.5, h: false },
      { t: "Prosegui senza scorta verso Sainte-Menehould", vai: "stemenehould", se: s => s.ritardo >= 1.5, h: true },
      { t: "Fermati ad aspettare che gli ussari tornino", vai: "attesa", se: s => s.ritardo >= 1.5, h: false, ef: { ritardo: 1, sospetto: 2 } },
    ],
    fatto: "Choiseul, con circa 40 ussari, aspettò a Pont-de-Somme-Vesle fino a metà pomeriggio. La berlina, attesa verso le 14:30, era in grave ritardo e i contadini del posto erano diffidenti. Choiseul se ne andò e mandò a dire che la carrozza non sarebbe passata. Il parrucchiere Léonard ripeté il messaggio lungo la strada, facendo allontanare anche altri distaccamenti.",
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
    luogo: "Sainte-Menehould", data: "21 giugno 1791, ore 20 circa",
    sfondo: "villaggio", ora: "tramonto", umore: "tensione",
    testo: [
      "Sainte-Menehould. Cambio di cavalli. Il mastro di posta è un ex dragone di 28 anni, Jean-Baptiste Drouet.",
      "Drouet guarda dentro la berlina. Quel signore grassottello con la faccia stanca... dove l'ha già visto?",
      "Tira fuori dalla tasca un assegnato da 50 lire. Sulla banconota c'è il ritratto del re.",
      ["Drouet", "(tra sé) Non può essere..."],
      "In città ci sono dei dragoni fedeli al re, ma la popolazione li circonda e li disarma.",
    ],
    scelte: [
      { t: "Tieni la testa bassa e riparti in fretta", vai: "varennes", h: true, ef: { sospetto: 2 } },
      { t: "Ordina ai dragoni di trattenere il mastro di posta", vai: "dragoni_ribelli", h: false, ef: { sospetto: 3 } },
      { t: "Lascia la strada maestra e taglia per i boschi dell'Argonne", vai: "bosco", h: false, ef: { ritardo: 1 } },
    ],
    fatto: "Drouet riconobbe il re, secondo la tradizione confrontando il suo volto con il ritratto su un assegnato. Lì per lì non fece nulla. Poco dopo arrivò la notizia della fuga da Parigi, e verso le 21 Drouet e il suo amico Guillaume partirono a cavallo all'inseguimento, prendendo una scorciatoia nel bosco.",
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
    luogo: "Sainte-Menehould", data: "21 giugno 1791, sera",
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

  varennes: {
    col: 10, lane: 0, atto: "Atto III · La notte di Varennes",
    luogo: "Varennes-en-Argonne, città alta", data: "21 giugno 1791, ore 23",
    sfondo: "villaggio", ora: "notte", umore: "tensione",
    testo: [
      "Varennes. Una cittadina divisa in due dal fiume Aire. Qui dovevano esserci i cavalli freschi.",
      "Ma i cavalli non ci sono. Il cambio è stato spostato nella città bassa, al di là del ponte, e nessuno l'ha detto ai viaggiatori. Il postiglione bussa alle porte nel buio.",
      "Due cavalieri passano di corsa accanto alla berlina: sono Drouet e Guillaume. Svegliano il procuratore del comune, il droghiere Jean-Baptiste Sauce, e bloccano il ponte con un carro di mobili.",
      ["Sauce", "Signori, i passaporti, prego. Ordini della municipalità."],
    ],
    scelte: [
      { t: "Mostra il passaporto della baronessa di Korff", vai: "casa_sauce", h: true },
      { t: "Ordina alle guardie del corpo di forzare il ponte", vai: "fine_ponte", h: false, ef: { sospetto: 3 } },
    ],
    fatto: "Verso le 23 la berlina si fermò all'ingresso di Varennes perché non trovava il cambio di cavalli, spostato nella città bassa. Drouet e Guillaume arrivarono pochi minuti dopo, avvertirono il procuratore Sauce e bloccarono il ponte sull'Aire. La Guardia Nazionale prese le armi.",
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
    luogo: "Varennes, casa del procuratore Sauce", data: "22 giugno 1791, notte",
    sfondo: "interno", ora: "notte", umore: "silenzio",
    testo: [
      "Il passaporto è in regola, firmato dal ministro. Ma Sauce è prudente: con la scusa che è troppo tardi per ripartire, fa salire la famiglia nella sua casa, sopra la bottega.",
      "Viene chiamato il giudice Destez, che anni prima è stato a Versailles.",
      ["Destez", "(inginocchiandosi) Ah! Sire..."],
      ["Luigi XVI", "Ebbene sì, sono il vostro re."],
      "Durante la notte arrivano Choiseul, Goguelat e Damas con pochi ussari. Verso le 5:30 arriva il comandante Deslon.",
      ["Deslon", "Sire, i miei cavalieri possono aprirvi la strada con la forza. Datemi l'ordine."],
    ],
    scelte: [
      { t: "Rifiuta: niente sangue, aspetta l'arrivo di Bouillé", vai: "romeuf", h: true, ef: { ritardo: 1 } },
      { t: "Accetta: che gli ussari aprano la strada con la forza", vai: "scontro", h: false, ef: { sospetto: 2 } },
    ],
    fatto: "Il giudice Jacques Destez riconobbe ufficialmente il re, che ammise la sua identità. Nella notte arrivarono Choiseul, Damas e Goguelat, e verso le 5:30 il comandante Deslon offrì di liberare la famiglia con la forza. Luigi XVI rifiutò: non voleva spargimento di sangue e sperava nell'arrivo di Bouillé.",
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
    luogo: "Varennes, casa Sauce", data: "22 giugno 1791, ore 7",
    sfondo: "interno", ora: "alba", umore: "tensione",
    testo: [
      "All'alba arrivano da Parigi Romeuf, l'aiutante di Lafayette, e l'ufficiale Bayon. Portano il decreto dell'Assemblea Nazionale che ordina di fermare la famiglia reale.",
      ["Romeuf", "(a voce bassa, imbarazzato) Sire... è un ordine dell'Assemblea."],
      ["Luigi XVI", "Non c'è più re in Francia."],
      "La regina strappa il decreto e lo getta a terra: non vuole che tocchi il letto dove dormono i suoi figli.",
      "Fuori, la folla grida: «A Parigi! A Parigi!»",
    ],
    scelte: [
      { t: "Obbedisci al decreto e risali sulla berlina", vai: "ritorno", h: true },
      { t: "Prendi tempo: Bouillé non può essere lontano", vai: "bouille_tardi", h: false, ef: { ritardo: 1, sospetto: 2 } },
    ],
    fatto: "Romeuf e Bayon arrivarono verso le 7 del mattino con il decreto dell'Assemblea. Il re cercò di prendere tempo, ma verso le 8 la berlina ripartì per Parigi. Il reggimento Royal-Allemand di Bouillé arrivò poco dopo, quando ormai era troppo tardi.",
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
    luogo: "Strada per Parigi", data: "22 – 25 giugno 1791",
    sfondo: "strada", ora: "giorno", umore: "silenzio",
    testo: [
      "La berlina torna indietro lentamente, in mezzo a una folla immensa. Il viaggio di ritorno dura quattro giorni.",
      "Vicino a Épernay salgono sulla carrozza i tre commissari dell'Assemblea. Due di loro, il giovane avvocato Antoine Barnave e Jérôme Pétion, si siedono in mezzo alla famiglia reale.",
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
    luogo: "Parigi, Tuileries", data: "25 giugno 1791, sera",
    sfondo: "palazzo", ora: "tramonto", umore: "silenzio",
    testo: [
      "La berlina entra a Parigi dagli Champs-Élysées. Migliaia di persone sono in strada, ma nessuno parla. I manifesti dicono: «Chi applaudirà il re sarà bastonato, chi lo insulterà sarà impiccato.»",
      "Le guardie nazionali tengono il fucile rovesciato, come a un funerale.",
      "Il re è sospeso dalle sue funzioni. Il 17 luglio, al Campo di Marte, la Guardia Nazionale spara sulla folla che firma una petizione per la repubblica. Ad agosto Austria e Prussia firmano la Dichiarazione di Pillnitz.",
      "Nessuno si fida più del re. Nell'agosto 1792 la monarchia cade. Luigi XVI sarà ghigliottinato il 21 gennaio 1793, Maria Antonietta il 16 ottobre dello stesso anno.",
    ],
    fatto: "La fuga a Varennes distrusse la fiducia nel re. Prima molti francesi credevano a una monarchia costituzionale. Dopo, l'idea di una repubblica divenne sempre più forte.",
  },

  fine_tuileries: {
    col: 4, lane: 2, finale: "Scoperti prima di partire",
    luogo: "Tuileries", data: "21 giugno 1791, notte",
    sfondo: "palazzo", ora: "notte", umore: "tensione",
    testo: [
      "Una sentinella riconosce il passo pesante del re sotto il cappello da valletto.",
      ["Guardia", "Alt! Chi va là? ... Ma... Sire?!"],
      "In pochi minuti il palazzo è sveglio. Lafayette arriva di corsa. La fuga finisce prima ancora di iniziare.",
    ],
    fatto: "Nella realtà la famiglia uscì dalle Tuileries senza essere scoperta. Il pericolo arrivò solo dopo, lungo la strada.",
  },

  fine_barriera: {
    col: 4, lane: -2, finale: "Fermati alla barriera",
    luogo: "Barriera della Villette", data: "21 giugno 1791, notte",
    sfondo: "strada_citta", ora: "notte", umore: "tensione",
    testo: [
      "Gli invitati alle nozze sono allegri, ma un doganiere nota il bambino vestito da femmina e le mani troppo bianche della \"governante\".",
      ["Guardia", "Fermi tutti! Questi non sono servitori!"],
      "Riportati alle Tuileries tra le grida, i reali diventano prigionieri veri e propri.",
    ],
    fatto: "Alla vera barriera la carrozza passò indisturbata proprio grazie ai festeggiamenti dei doganieri.",
  },

  fine_regina: {
    col: 5, lane: -2, finale: "La regina rimasta indietro",
    luogo: "Parigi", data: "21 giugno 1791",
    sfondo: "strada_citta", ora: "alba", umore: "silenzio",
    testo: [
      "La berlina parte. All'alba, per le strade di Parigi, una donna sola con un mantello scuro viene fermata da una pattuglia.",
      "La regina è presa. Il re arriverà forse a Montmédy, ma nessuno in Francia gli perdonerà di aver abbandonato la moglie.",
    ],
    fatto: "Nella realtà la famiglia restò sempre unita: la scelta di non separarsi fu anzi una delle cause della lentezza della fuga.",
  },

  fine_sommevesle: {
    col: 9, lane: -2, finale: "Presi a Somme-Vesle",
    luogo: "Pont-de-Somme-Vesle", data: "21 giugno 1791, notte",
    sfondo: "campagna", ora: "notte", umore: "tensione",
    testo: [
      "La folla cresce. Qualcuno porta una lanterna vicino al finestrino.",
      ["Contadino", "È il re! È il re che scappa!"],
      "La berlina viene circondata. Arriveranno le guardie nazionali di Châlons a prenderla in consegna.",
    ],
    fatto: "A Pont-de-Somme-Vesle i contadini erano davvero agitati, ma contro gli ussari, non contro la berlina, che passò senza fermarsi.",
  },

  fine_argonne: {
    col: 11, lane: -2, finale: "Catturati nell'Argonne",
    luogo: "Una fattoria dell'Argonne", data: "22 giugno 1791",
    sfondo: "bosco", ora: "alba", umore: "silenzio",
    testo: [
      "Il contadino vi apre la porta, vi offre del pane... e manda il figlio di corsa al villaggio.",
      "All'alba la fattoria è circondata dalle guardie nazionali.",
    ],
    fatto: "Nella realtà la famiglia non lasciò mai la strada maestra: fu fermata a Varennes.",
  },

  fine_dun: {
    col: 12, lane: -2, finale: "Una corona nel fango",
    luogo: "Dintorni di Dun-sur-Meuse", data: "22 giugno 1791",
    sfondo: "campagna", ora: "giorno", umore: "silenzio",
    testo: [
      "Dopo una notte di cammino, laceri e affamati, incontrate una pattuglia del reggimento Royal-Allemand.",
      ["Bouillé", "Sire! In questo stato... Venite, vi portiamo a Montmédy."],
      "Siete salvi. Ma la notizia arriva a Parigi: il re è fuggito a piedi come un ladro. La Francia si prepara alla guerra contro il suo stesso sovrano.",
    ],
    fatto: "Bouillé aspettava davvero con le sue truppe tra Dun, Stenay e Montmédy, ma il re non arrivò mai.",
  },

  fine_ponte: {
    col: 11, lane: 2, finale: "Sangue sul ponte",
    luogo: "Varennes, ponte sull'Aire", data: "21 giugno 1791, notte",
    sfondo: "ponte", ora: "notte", umore: "tensione",
    testo: [
      "Le guardie del corpo tentano di spostare il carro che blocca il ponte. Parte un colpo di fucile, poi un altro.",
      "Nel buio è il caos. La famiglia viene trascinata fuori dalla carrozza.",
      "La notizia di un re che ha fatto sparare sul suo popolo corre fino a Parigi.",
    ],
    fatto: "A Varennes nessuno sparò: il re si arrese pacificamente e non diede mai l'ordine di usare la forza.",
  },

  fine_confine: {
    col: 12, lane: 2, finale: "Salvi a Montmédy",
    luogo: "Montmédy", data: "22 giugno 1791",
    sfondo: "fortezza", ora: "alba", umore: "silenzio",
    testo: [
      "All'alba la berlina sale verso la fortezza di Montmédy. Il generale Bouillé si inginocchia davanti al re.",
      ["Bouillé", "Sire, qui siete al sicuro. L'esercito è con voi."],
      ["Maria Antonietta", "Ce l'abbiamo fatta..."],
      "Ma a Parigi l'Assemblea dichiara il re traditore. Ora la Francia ha due governi, e la guerra civile sembra inevitabile.",
    ],
    fatto: "Questo è il finale che la famiglia reale sognava, ma non andò così. Il re non arrivò mai a Montmédy: fu fermato a Varennes, a circa 50 km dalla meta.",
  },

  fine_guerra: {
    col: 13, lane: 2, finale: "La guerra civile",
    luogo: "Varennes", data: "22 giugno 1791",
    sfondo: "ponte", ora: "alba", umore: "fretta",
    testo: [
      "Le sciabole brillano al sole. I cannoni della Guardia Nazionale sparano. Il fiume Aire si tinge di rosso.",
      "La famiglia reale passa il ponte tra i morti. Ma da quel giorno in Francia il re è il nemico che ha fatto massacrare il suo popolo.",
      "Scoppia la guerra civile.",
    ],
    fatto: "Luigi XVI rifiutò sempre di usare la forza contro i francesi, a Varennes come più tardi, il 10 agosto 1792.",
  },

  fine_battaglia: {
    col: 15, lane: 1, finale: "La battaglia di Varennes",
    luogo: "Varennes, guado dell'Aire", data: "22 giugno 1791, mattina",
    sfondo: "ponte", ora: "giorno", umore: "fretta",
    testo: [
      "I cavalieri del Royal-Allemand cercano un guado e si gettano nel fiume. Le guardie nazionali sparano dalle case.",
      "Dopo un'ora di combattimento la berlina è libera e corre verso Montmédy, ma dietro di sé lascia decine di morti.",
      ["Maria Antonietta", "A che prezzo, mio Dio... a che prezzo."],
      "A Parigi l'Assemblea dichiara la patria in pericolo. È la guerra tra il re e la Nazione.",
    ],
    fatto: "Bouillé arrivò davvero vicino a Varennes verso le 9 del 22 giugno, ma il re era già partito. Il ponte era sbarrato, i suoi cavalli erano esausti, e non trovando un guado rinunciò.",
  },

  fine_sospetto: {
    col: null, lane: -2, finale: "Riconosciuti!",
    luogo: "Lungo la strada", data: "Giugno 1791",
    sfondo: "villaggio", ora: "notte", umore: "tensione",
    testo: [
      "Troppi sguardi, troppe domande, troppi gesti strani. Qualcuno ha capito chi viaggia nella berlina.",
      ["Contadino", "Suonate le campane! È il re!"],
      "La strada si riempie di gente armata di forconi e fucili. La fuga finisce qui.",
    ],
    fatto: "Il sospetto degli abitanti fu davvero l'arma più forte contro la fuga: la notizia corse di villaggio in villaggio più veloce della berlina.",
  },
};

/* Cronologia reale mostrata nel "Dossier storico" */
const CRONOLOGIA = [
  ["5–6 ottobre 1789", "La folla porta la famiglia reale da Versailles alle Tuileries."],
  ["2 aprile 1791", "Muore Mirabeau, che cercava un accordo tra re e Rivoluzione."],
  ["18 aprile 1791", "La folla impedisce al re di andare a Saint-Cloud per Pasqua."],
  ["20 giugno, ore 23 circa", "Dopo la visita di Lafayette, la famiglia esce travestita dalle Tuileries."],
  ["21 giugno, ore 0:35", "La regina, che si era persa, raggiunge la carrozza di Fersen."],
  ["21 giugno, ore 1:20", "Passaggio alla barriera della Villette; a Bondy si sale sulla berlina e Fersen se ne va."],
  ["21 giugno, pomeriggio", "Guasto dopo Chaintrix; arrivo a Châlons con circa 4 ore di ritardo."],
  ["21 giugno, pomeriggio", "Gli ussari di Choiseul hanno lasciato Pont-de-Somme-Vesle."],
  ["21 giugno, ore 20 circa", "A Sainte-Menehould il mastro di posta Drouet riconosce il re."],
  ["21 giugno, ore 23", "A Varennes manca il cambio di cavalli; Drouet blocca il ponte, Sauce ferma la berlina."],
  ["22 giugno, ore 5:30", "Deslon offre di liberare il re con la forza; il re rifiuta."],
  ["22 giugno, ore 7–8", "Romeuf porta il decreto dell'Assemblea; la berlina riparte per Parigi."],
  ["25 giugno, sera", "Rientro a Parigi tra la folla silenziosa. Il re viene sospeso."],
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
