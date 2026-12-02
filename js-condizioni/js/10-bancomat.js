// Traccia 10 · Il bancomat
// La consegna è nel README, alla voce "10 · Il bancomat".

/*
  STEPS
  1 -chiedi il saldo del conto e quanto vuoi prelevare
  2 -Prima controlla che l'importo sia maggiore di 0
  3 -se non lo è, il messaggio è `Importo non valido`. Se l'importo è valido e il saldo basta, il messaggio è `Prelievo effettuato. Nuovo saldo: ..... €`; se il saldo non basta, `Saldo insufficiente`. 
  4 -Mostra il messaggio con `alert`.
*/

// # Fase di preparazione
let messaggio="";
// # Fase di raccolta dati
const saldoConto = parseInt(prompt("Quanto è il saldo del conto?"));
const prelievo = parseInt(prompt("Quanto vuoi prelevare?"));

// # Fase di elaborazione
if (prelievo > 0) {

  if (saldoConto >= prelievo) {
    const nuovoSaldo = saldoConto - prelievo;

    // # Fase di output
    alert(`Prelievo effettuato. Nuovo saldo: ${nuovoSaldo}€`);

  } else {
    alert("Saldo insufficiente");
  }

} else {
  alert(messaggio);
}

