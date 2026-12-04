# Fuga a Varennes – visual novel a scelte

Visual novel in HTML, CSS e JavaScript sulla fuga della famiglia reale francese da Parigi a Varennes (20–25 giugno 1791).

## Come si gioca

Apri `index.html` in un browser (va bene anche sul telefono). Non serve installare niente.

- Tocca il riquadro del testo per andare avanti, poi scegli cosa fare (anche con i tasti 1, 2, 3).
- **Sospetto**: quanto la gente ha capito chi siete. A 10 venite riconosciuti.
- **Ritardo**: le ore perse sul piano. Se arrivi tardi la scorta di Choiseul se ne va, come accadde davvero.
- Dopo ogni scelta compare la scheda **"Cosa accadde davvero"**.
- Alla fine c'è il **punteggio di accuratezza storica** e la mappa del tuo percorso.

## La struttura a rombo

```
                 alternativa   ◆            ◆  ◆  ◆
            variazione   ●──●──●──●──●──●──●──●──●──◆
 START ●──●──●──●──●──●──●──●──●──●──●──●──●──●──◆  STORIA VERA (asse più lungo)
            variazione   ●──●──●──●──●──●──●
                 alternativa   ◆  ◆        ◆  ◆  ◆
```

- La **linea centrale** è la storia vera ed è la più lunga (15 scene), con orari e luoghi presi dalla cronologia reale del 20–25 giugno 1791.
- Sopra e sotto ci sono **variazioni** (±1), da cui si può tornare alla storia vera.
- Ai bordi ci sono le **storie alternative** (±2), che finiscono prima.
- 43 scene e 12 finali.

**Punteggio** = 50% tempo passato sulla linea centrale + 50% scelte storiche fatte. Se la fuga finisce prima, le tappe mancanti contano come perse.

## File

| File | Contenuto |
|---|---|
| `index.html` | la pagina del gioco |
| `css/style.css` | lo stile "pergamena" |
| `js/storia.js` | **tutte le scene, le scelte e le schede storiche** (il file da modificare per cambiare la storia) |
| `js/grafica.js` | sfondi disegnati in SVG e mappa del rombo |
| `js/audio.js` | musica d'atmosfera generata dal browser (fretta, tensione, silenzio) |
| `js/motore.js` | il motore della visual novel |

## Fonti

- [Wikipedia (francese) – Fuite de Varennes](https://fr.wikipedia.org/wiki/Fuite_de_Varennes)
- [Wikipedia (inglese) – Flight to Varennes](https://en.wikipedia.org/wiki/Flight_to_Varennes)
- [World History Encyclopedia – Flight to Varennes](https://www.worldhistory.org/Flight_to_Varennes/)
- [Wikipedia – Jean-Baptiste Drouet](https://en.wikipedia.org/wiki/Jean-Baptiste_Drouet_(revolutionary))
- T. Tackett, *When the King Took Flight*, Harvard University Press, 2003
