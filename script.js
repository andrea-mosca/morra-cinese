//PAGINA VERIFIA ETà
const ageForm = document.getElementById("age-form");
if (ageForm) {
  ageForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const age = parseInt(document.getElementById("age-input").value);
    const errorMessageEta = document.getElementById("error-message-eta");
    if (age >= 16) {
      window.location.href = "gamepage.html";
    } else {
      errorMessageEta.textContent = "Devi avere almeno 16 anni.";
    }
  });
}

//PAGINA PRINCIPALE
const nomeUtente = document.getElementById("nome-utente");

let playerName = "";
const nameForm = document.getElementById("name-form");

if (nameForm) {
  nameForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name-input").value.trim();
    playerName = name;
    nomeUtente.textContent = playerName;
    const error = document.getElementById("error-message-name");
    //CONTROLLI
    if (name.length < 3) {
      error.textContent = "Inserisci almeno 3 lettere.";
      return;
    }
    //eventuali numeri nel nome
    if (/\d/.test(name)) {
      error.textContent = "Il nome non può contenere numeri.";
      return;
    }

    // Nasconde il box
    document.getElementById("name-section").style.display = "none";
    document.getElementById("main-content").style.display = "block";
  });
}

//LOGICA GIOCO

const scelte = ["sasso", "carta", "forbici"];
let punteggioUtente = 0;
let punteggioComputer = 0;
let round = 0;
const maxRounds = 4;
let sceltaUtente;

const btnSasso = document.getElementById("sasso");
const btnCarta = document.getElementById("carta");
const btnForbice = document.getElementById("forbice");

const tuaScelta = document.getElementById("tua-scelta");
const computerScelta = document.getElementById("computer-scelta");
const risultato = document.getElementById("risultato");
const punteggio = document.getElementById("punteggio");
const roundSection = document.getElementById("round-section");
const risultatoFinale = document.getElementById("risultato-finale");
const ricomincia = document.getElementById("ricomincia");
const risultatoCard = document.getElementById("risultato-card");
const mainLayout = document.getElementById("main-layout");

function primaLetteraMaiuscola(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
var caricaRisultati = function (
  sceltaUtente,
  sceltaComputer,
  result,
  punteggio,
) {
  tuaScelta.textContent = `${sceltaUtente}`;
  computerScelta.textContent = `${sceltaComputer}`;
  risultato.textContent = `${result}`;
  punteggio.textContent = `${primaLetteraMaiuscola(playerName)}: ${punteggioUtente} - Computer: ${punteggioComputer}`;
};
function checkGameEnd() {
  if (round > maxRounds) {
    let message = "";

    if (punteggioUtente > punteggioComputer) {
      message = "Hai vinto!";
    } else if (punteggioUtente < punteggioComputer) {
      message = "Hai perso!";
    } else {
      message = "Pareggio!";
    }

    risultatoFinale.textContent = message;
    mainLayout.style.display = "none";
    risultatoCard.style.display = "block";
  }
}
var giocoRound = function (sceltaUtente) {
  const sceltaComputer = scelte[Math.floor(Math.random() * scelte.length)];

  let result = "";

  if (sceltaUtente === sceltaComputer) {
    result = "pareggio";
  } else if (
    (sceltaUtente === "sasso" && sceltaComputer === "forbici") ||
    (sceltaUtente === "carta" && sceltaComputer === "sasso") ||
    (sceltaUtente === "forbici" && sceltaComputer === "carta")
  ) {
    result = "vittoria";
    punteggioUtente++;
  } else {
    result = "sconfitta";
    punteggioComputer++;
  }

  round++;
  roundSection.textContent = round;

  caricaRisultati(sceltaUtente, sceltaComputer, result, punteggio);
  checkGameEnd();
};
btnSasso.addEventListener("click", function () {
  sceltaUtente = btnSasso.value.trim();
  giocoRound(sceltaUtente);
});
btnCarta.addEventListener("click", function () {
  sceltaUtente = btnCarta.value.trim();
  giocoRound(sceltaUtente);
});
btnForbice.addEventListener("click", function () {
  sceltaUtente = btnForbice.value.trim();
  giocoRound(sceltaUtente);
});

// reset game

ricomincia.addEventListener("click", function () {
  punteggioUtente = 0;
  punteggioComputer = 0;
  round = 0;
  sceltaUtente = "";
  roundSection.textContent = round;

  tuaScelta.textContent = "";
  computerScelta.textContent = "";
  risultato.textContent = "";
  punteggio.textContent = `${primaLetteraMaiuscola(playerName)}: ${punteggioUtente} - Computer: ${punteggioComputer}`;
  risultatoCard.style.display = "none";
  mainLayout.style.display = "grid";
});
