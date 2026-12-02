// Traccia 03 · La valigia
// La consegna è nel README, alla voce "03 · La valigia".

/*
  STEPS
  1 -biglietto costa 36
  2 -costo bagaglio 20
  3 -fino a 23 kg non paghi il bagaglio
  4 -superi i 23 kg paghi il bagaglio
*/

// # Fase di preparazione
let biglietto=36;
let bagaglio=20;
let pesante=24

// # Fase di raccolta dati
let peso=parseInt(prompt('quanto pesa la valigia?'));

// # Fase di elaborazione
if (peso>23) {
  alert(biglietto+bagaglio)
}
if (peso<=23) {
  alert (`prezzo del biglietto:36`)
}

  

// # Fase di output
console.log('Prezzo del biglietto: ' + biglietto +'€');



