// Traccia 04 · Testa o croce
// La consegna è nel README, alla voce "04 · Testa o croce".

/*
  STEPS
  1 -testa e croce differenza (0.5)
  2 -pesco un numero a caso
  3 -se il numero è minore di 0.5 esce testa altriementi croce
  4 -mostro risultato con alert e stampo in console numero estratto
*/

// # Fase di preparazione
const differenza =0.5;
let risultatolancio='';

// # Fase di raccolta dati
const numeroestratto=Math.random()

// # Fase di elaborazione
if (numeroestratto < differenza){
  risultatolancio='testa'
}else{
  risultatolancio='croce'
}

// # Fase di output
alert(risultatolancio);
console.log(numeroestratto);

