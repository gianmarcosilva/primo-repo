// Traccia 08 · Il parcheggio
// La consegna è nel README, alla voce "08 · Il parcheggio".

/*
  STEPS
  1 -chidere quante ore resta l'auto nel parecheggio
  2 -controllare validità del dato
  3 -cacolare il costo del parcheggio
  4 -stampare il risultato
*/

// # Fase di preparazione
let messaggio="";

// # Fase di raccolta dati
const oreParcheggio=parseInt(prompt("quante ore resta l'auto nel pracheggio?"));

// # Fase di elaborazione
if (isNaN(oreParcheggio) ||(oreParcheggio<1)){
  messaggio='Scrivi il numero di ore';
}
else if (oreParcheggio<=2){
  messaggio='Da pagare: 5€';
}
else if (oreParcheggio<=5){
  messaggio='Da pagare: 10€';
}
else {
  messaggio='Da pagare: 15€';
}
// # Fase di output
console.log(messaggio);
