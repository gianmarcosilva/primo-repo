// Traccia 09 · Come mi vesto?
// La consegna è nel README, alla voce "09 · Come mi vesto?".

/*
  STEPS
  1 -chiedi la temperatura esterna
  2 -Se la temperatura non è un numero, il messaggio è `Scrivi la temperatura`
  3 -Se è sotto i 15 °C, chiedi anche se piove (si risponde `si` o `no`, senza accento)
  4 - Da 15 °C in su il messaggio è `Vai leggero`, e la domanda sulla pioggia **non** compare.
*/


// # Fase di preparazione
let messaggio;
let risposta;
let temperaturaesterna;

// # Fase di raccolta dati
temperaturaesterna = parseInt(prompt("Chiedi la temperatura esterna"));

// # Fase di elaborazione
if (isNaN(temperaturaesterna)) {
  messaggio = "Scrivi la temperatura";

} else if (temperaturaesterna < 15) {

  risposta = prompt("Piove? Rispondi si o no");

  if (risposta === "si") {
    messaggio = "Metti l'impermeabile";
  } else {
    messaggio = "Metti la giacca";
  }

} else {
  messaggio = "Vai leggero";
}

// # Fase di output
alert(messaggio);

