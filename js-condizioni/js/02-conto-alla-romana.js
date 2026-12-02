// Traccia 02 · Il conto alla romana
// La consegna è nel README, alla voce "02 · Il conto alla romana".

/*
  STEPS
1 - preparo la mancia (10 €)
2 - chiedo il conto e le persone con prompt, e li trasformo in numero
3 - al conto aggiungo la mancia poi divido il risultato per il totale delle persone
4- mostro con un alert "A testa:  sono ...€" con due decimali
  
*/

// # Fase di preparazione

const mancia=10;
// # Fase di raccolta dati

const conto=parseInt(prompt("quanto viene il conto?"));
const persone =parseInt(prompt("quante persone siete?"));

// # Fase di elaborazione


const totaleAtesta=(conto+mancia)/persone;


// # Fase di output
alert(`A testa: ${totaleAtesta.toFixed(2)} €`);
