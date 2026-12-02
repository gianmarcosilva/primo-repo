// Bonus 1 · La pagella
// La consegna è nel README, alla voce "Bonus 1 · La pagella".

/*
  STEPS
  1 -chiedi un voto da 1 a 10.
  2 -Mostra con `alert` `Insufficiente` sotto il 6, `Sufficiente` per 6 e 7, `Buono` per 8 e 9, `Ottimo` per 10.
  3 -Se il voto non è un numero o è fuori da 1-10, il messaggio è `Voto non valido`.
  4 -Mostra il voto finale con `alert`.
*/

// # Fase di preparazione
let votofinale="";

// # Fase di raccolta dati
const voto=parseInt(prompt("inserisci un voto da 1 a 10:"));

// # Fase di elaborazione
if (isNaN(voto) || voto <1 || voto>10) {
  votofinale="Voto non valido";
}
else if (voto<6) {
  votofinale="Insufficiente";
} else if (voto<=7) {
  votofinale="Sufficiente";
}else if (voto<=9) {
  votofinale ="Buono";
} else{
  votofinale="Ottimo";
}

// # Fase di output
alert(votofinale);
