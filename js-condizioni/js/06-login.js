// Traccia 06 · Il login
// La consegna è nel README, alla voce "06 · Il login".

/*
  STEPS
1-chiedo username (admin)
2-chiedo password (1234)
3-se username (admin) e passowrd (1234) sono giusti esce il messaggio `Login effettuato`, altrimenti `Credenziali errate`
4-mostro alert messaggio
*/

// # Fase di preparazione
const usernamecorretto='admin';
const passwordcorretto='1234';
letmessaggiologin=''

// # Fase di raccolta dati
const inserisciusername=prompt('inserisciusername');
const inseriscipassword=prompt('inseriscipassword');

// # Fase di elaborazione
if (inserisciusername===usernamecorretto &&inseriscipassword===passwordcorretto) {
  messaggiologin="login effettuato";
}else {
  messaggiologin="credenziali errate";}

// # Fase di output
alert(messaggiologin);
