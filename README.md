# Fuga a Varennes – il gioco

Gioco in HTML, CSS e JavaScript sulla fuga della famiglia reale francese da Parigi a Varennes (20–25 giugno 1791). Funziona anche sul telefono e non serve installare niente: basta aprire `index.html`.

## Com'è fatto

1. **Visual novel iniziale.** Immagini fluttuanti e dialoghi spiegano il contesto: la presa della Bastiglia, la famiglia reale portata da Versailles alle Tuileries, Saint-Cloud, il piano di Fersen e Bouillé.
2. **Esplorazione 3D del palazzo.** Sei Luigi XVI e ti muovi tra le stanze delle Tuileries per trovare i 5 oggetti per fuggire:
   - 🗝 **Chiavi** (nella toletta della regina)
   - 🗺 **Mappa** con la strada della berlina e quella a piedi (nello studio del re)
   - 📜 **Documenti falsi**: il passaporto della baronessa di Korff (dalla governante)
   - 🎩 **Travestimenti** (nel guardaroba)
   - 🚪 **Porta segreta** (nell'appartamento vuoto del duca di Villequier)

   Una sentinella pattuglia la galleria: se ti vede, torni in camera. L'orologio corre: più tardi esci, più ritardo avrai.
3. **Due modi per fuggire.**
   - **In carrozza**: devi ricordare la strada esatta della mappa, tappa per tappa. Tre esiti: *morte o prigionia*, *strada sbagliata ma riesci comunque a scappare*, *strada giusta*.
   - **A piedi**: un labirinto di vicoli con cittadini che ti aiutano (lavandaia, panettiere, prete, ragazzo) e altri che ti ostacolano (Guardia Nazionale, sanculotto, oste).
4. **Arrivo a Varennes (21 giugno)** con 3 finali: *incontro con le truppe di Bouillé*, *cattura e ritorno forzato a Parigi* (la storia vera), *cattura, ma riesci comunque a fuggire*.

Durante il viaggio i riquadri **"Nel frattempo…"** mostrano gli eventi in contemporanea (la scoperta della fuga a Parigi, Choiseul che se ne va, Drouet nei boschi, Bouillé). Alla fine c'è il **punteggio di accuratezza storica** e una tabella che confronta la tua fuga con quella vera.

## Comandi

- 💻 **W A S D** o frecce per muoverti, trascina con il mouse per guardare, **E** per prendere gli oggetti. Nei vicoli: frecce.
- 📱 joystick con il pollice sinistro, trascina a destra per guardare, tasto **Usa**. Nei vicoli: swipe o frecce sullo schermo.

## File

| File | Contenuto |
|---|---|
| `index.html` | la pagina del gioco |
| `css/style.css` | lo stile |
| `js/dati.js` | **tutti i testi**: intro, oggetti, percorso, incontri, finali, cronologia (il file da modificare per cambiare la storia) |
| `js/vn.js` | il motore della visual novel |
| `js/palazzo.js` | il palazzo in 3D |
| `js/labirinto.js` | i vicoli di Parigi |
| `js/gioco.js` | lo svolgimento della partita e il punteggio |
| `js/grafica.js` | sfondi, immagini e mappa del viaggio disegnati in SVG |
| `js/audio.js` | audio d'atmosfera generato dal browser |
| `js/lib/three.min.js` | la libreria [Three.js](https://threejs.org) r128 per il 3D (licenza MIT) |

## Fonti

- [Wikipedia (francese) – Fuite de Varennes](https://fr.wikipedia.org/wiki/Fuite_de_Varennes)
- [Wikipedia (inglese) – Flight to Varennes](https://en.wikipedia.org/wiki/Flight_to_Varennes)
- [World History Encyclopedia – Flight to Varennes](https://www.worldhistory.org/Flight_to_Varennes/)
- [Wikipedia – Jean-Baptiste Drouet](https://en.wikipedia.org/wiki/Jean-Baptiste_Drouet_(revolutionary))
- T. Tackett, *When the King Took Flight*, Harvard University Press, 2003
