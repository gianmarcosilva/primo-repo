// Bonus 2 · La tessera fedeltà
// La consegna è nel README, alla voce "Bonus 2 · La tessera fedeltà".

/*
  STEPS
  1 -
  2 -
  3 -
  4 -
*/

// # Fase di preparazione
const prezzoIniziale = parseInt(prompt("Inserisci il prezzo:"));
const Tessera = prompt("Hai la tessera fedeltà? (si/no)");

// # Fase di elaborazione
let prezzoFinale = prezzoIniziale;
if (Tessera === "si") {
  const sconto = (prezzoIniziale * 10) / 100;
  prezzoFinale = prezzoIniziale - sconto;
}
// # Fase di output
alert(`Prezzo da pagare: ${prezzoFinale.toFixed(2)} €`);

