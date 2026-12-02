// Traccia 07 · Le montagne russe
// La consegna è nel README, alla voce "07 · Le montagne russe".

/*
  STEPS
  1 -segno l'altezza minima (140 cm) ed età (14 anni) per poter salire
  2 -chiedo alteza e età
  3 -se i dati non sono un numero esce il messaggio `Dati non validi` invece se è altro 140cm e ha 14 `Puoi salire!` altrimenti `Mi dispiace, non puoi salire`
  4 -mostro alert messaggio
*/

 // # Fase di preparazione
const EtaMinima = 14;
const AltezzaMinima = 140;
let messaggio = '';

// # Fase di raccolta dati
const altezzapasseggero = parseInt(prompt('Quanto sei alto in cm?'));
const etapasseggero = parseInt(prompt('Quanti anni hai?'));

// # Fase di elaborazione
if (isNaN(altezzapasseggero) || isNaN(etapasseggero)) {
    messaggio = 'Dati non validi';
} else if (altezzapasseggero >= AltezzaMinima && etapasseggero >= EtaMinima) {
    messaggio = 'Puoi salire!';
} else {
    messaggio = 'Mi dispiace, non puoi salire';
}

// # Fase di output
alert(messaggio);



