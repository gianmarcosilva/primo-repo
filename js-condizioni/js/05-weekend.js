// Traccia 05 · Che giorno è?
// La consegna è nel README, alla voce "05 · Che giorno è?".

/*
  STEPS
  1 -chiedo giorno della settimana
  2 -se l'utente risponde 'sabato' o 'domenica' mostro un'alert' il messaggio 'Buon weekend' altrimenti 'Buon Lavoro'
  3 -segno giorno weekend (sabato e domenica)
  4 -mostare alert messaggio
*/

// # Fase di preparazione
const primoweekend='sabato';
const secondoweekend='domenica';
let messaggio ='';

// # Fase di raccolta dati
const giornodellasettimana = prompt('che giorno è oggi?');

// # Fase di elaborazione
if (giornodellasettimana === primoweekend || giornodellasettimana === secondoweekend){
messaggio = "Buon weekend!";
} else {
messaggio = "Buon lavoro";
}

// # Fase di output
alert(messaggio);
