//Constantes
const palos = ["♦", "♥", "♠", "♣"];
const valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "J", "Q", "K"];

const colores = ["bg-primary", "bg-primary-subtle", "bg-secondary-subtle", "bg-success", "bg-success-subtle", "bg-danger", "bg-danger-subtle",
  "bg-warning", "bg-warning-subtle", "bg-info", "bg-info-subtle", "bg-dark-subtle"]
let bgCount = 0;

const container = document.createElement("div");
const game = document.createElement("div");

let playing = false; //Que para ver si aparece o no el boton de plantarse, y así hacer que solo salga una vez

//Funciones
function createPage() {
  document.body.classList.add(colores[0]);
  container.className = "d-flex gap-3 justify-content-center my-4";
  container.id = "container"
  document.body.appendChild(container);
  game.id = "game";
  game.className = "text-center my-3 fs-4 fw-bold";
  game.innerText = "";
  document.body.appendChild(game);
}

function randomValue(arr) {
  let random = Math.floor(Math.random() * arr.length);
  return arr[random];
}

function createCard() {
  const div = document.createElement("div");
  div.classList.add("bg-light", "rounded", "text-center", "d-flex", "flex-column", "justify-content-between", "align-items-center");
  div.style.width = "100px";
  div.style.height = "150px";

  const palo = randomValue(palos);
  const valor = randomValue(valores);
  if (palo === "♦" || palo === "♥") {
    div.classList.add("text-danger")
  } else { div.classList.add("text-dark") };

  div.innerHTML = `
  <div class="align-self-start px-2 fs-3">${palo}</div>
  <div class="display-4" id="valor">${valor}</div>
  <div class="align-self-end px-2 fs-3" style="transform:rotate(180deg)">${palo}</div>`;

  container.innerHTML = "";
  container.appendChild(div);
  const game = document.querySelector("#game");
  game.innerHTML = "";

}

function createButtonDivs() {
  const buttonsDiv = document.createElement("div");
  buttonsDiv.classList.add("d-flex", "justify-content-center", "flex-wrap", "gap-2");
  buttonsDiv.id = "buttonsDiv";
  document.body.appendChild(buttonsDiv);
  createButtonCard();
  createSecondButton();
  bgButton();
  createBJButton();
}

function createButtonCard() {
  const resetBtn = document.createElement("button");
  resetBtn.id = "boton";
  resetBtn.className = "btn btn-secondary m-2 justify-content-center";
  resetBtn.innerHTML = "GENERAR DE NUEVO";
  let buttonsDiv = document.querySelector("#buttonsDiv")
  buttonsDiv.appendChild(resetBtn);
  resetBtn.addEventListener("click", createCard);
}

function createSecondButton() {
  const newCardBtn = document.createElement("button");
  newCardBtn.id = "newCardBtn";
  newCardBtn.className = "btn btn-secondary m-2 justify-content-center";
  newCardBtn.innerHTML = "GENERAR MÁS CARTAS";
  let buttonsDiv = document.querySelector("#buttonsDiv")
  buttonsDiv.appendChild(newCardBtn);
  newCardBtn.addEventListener("click", createMoreCards);
}

function createBJButton() {
  const blackJackBtn = document.createElement("button");
  blackJackBtn.id = "butBJ";
  blackJackBtn.className = "btn btn-secondary m-2 justify-content-center";
  blackJackBtn.innerHTML = "JUGAR AL BLACKJACK";
  let buttonsDiv = document.querySelector("#buttonsDiv")
  buttonsDiv.appendChild(blackJackBtn);
  blackJackBtn.addEventListener("click", createBJGame);
}

function createMoreCards() {
  const newDiv = document.createElement("div");
  newDiv.classList.add("bg-light", "rounded", "text-center", "d-flex", "flex-column", "justify-content-between", "align-items-center");
  newDiv.style.width = "100px";
  newDiv.style.height = "150px";

  const palo = randomValue(palos);
  const valor = randomValue(valores);
  if (palo === "♦" || palo === "♥") {
    newDiv.classList.add("text-danger")
  } else { newDiv.classList.add("text-dark") };

  newDiv.innerHTML = `
  <div class="align-self-start px-2 fs-3">${palo}</div>
  <div class="display-4">${valor}</div>
  <div class="align-self-end px-2 fs-3" style="transform:rotate(180deg)">${palo}</div>`; //¿Hay otra forma de girarlo sin estilo en linea?

  container.appendChild(newDiv);

  if (playing === true) {
    updatePoints();
  } else { }
}

function bgButton() {
  const bgColorBtn = document.createElement("button");
  bgColorBtn.id = "bgColorBtn";
  bgColorBtn.className = "btn btn-secondary m-2 justify-content-center";
  bgColorBtn.innerHTML = "CAMBIO DE TAPETE";
  let buttonsDiv = document.querySelector("#buttonsDiv")
  buttonsDiv.appendChild(bgColorBtn);
  bgColorBtn.addEventListener("click", bgButtonClick);
}

function bgButtonClick() {
  document.body.classList.remove(colores[bgCount]);
  bgCount++;
  if (bgCount >= colores.length) {
    bgCount = 0;
  }
  document.body.classList.add(colores[bgCount]);
}

function updatePoints() {
  const cartas = document.querySelectorAll("#container .display-4");
  const game = document.querySelector("#game");
  let house = Math.floor(Math.random() * 5) + 17;
  let points = 0;

  cartas.forEach(carta => {
    let valor = carta.textContent;
    if (valor === "J" || valor === "Q" || valor === "K") {
      points += 10;
    } else if (valor === "A") {
      points += 1; //Cómo hago que valgas 11 o 1??????? AAAAAAAAAAAAAA
    } else {
      points += parseInt(valor);
    }
  });

  if (points === 21) {
    game.innerHTML = `Tienes ${points}.<br>¡BLACKJACK!<br>Pulsa "JUGAR AL BLACKJACK" para intentarlo de nuevo`;
  } else if (points > 21) {
    game.innerHTML = `Tienes ${points}.<br> La casa sacó ${house}.<br> Te has pasado.<br>Pulsa "JUGAR AL BLACKJACK" para intentarlo de nuevo`;
  } else {
    game.innerHTML = `Saca cartas sin pasarte de 21.<br> Ahora mismo tienes ${points}.`;
  }
}

function createBJGame() {
  playing = true;
  container.innerHTML = "";
  createCard();
  updatePoints();
  if (!document.querySelector("#standBtn")) { //HAY QUE MIRAR QUE NO ESTÉ CREADO, QUE LOS MULTIPLICAS
    const standBtn = document.createElement("button");
    standBtn.id = "standBtn";
    standBtn.className = "btn btn-light m-2";
    standBtn.innerText = "PLANTARSE";
    document.querySelector("#buttonsDiv").appendChild(standBtn);

    standBtn.addEventListener("click", () => {
      const cartas = document.querySelectorAll(".display-4");
      let points = 0;
      cartas.forEach(carta => {
        let valor = carta.textContent;
        if (valor === "J" || valor === "Q" || valor === "K") points += 10;
        else if (valor === "A") points += 1;
        else points += parseInt(valor);
      });

      let house = Math.floor(Math.random() * 5) + 17;
      const game = document.querySelector("#game");

      if (points >= house) {
        game.innerHTML = `Te plantas con ${points}.<br>La casa tenía ${house}.<br>¡Has ganado!<br>Pulsa "JUGAR AL BLACKJACK" para intentarlo de nuevo`;
      } else {
        game.innerHTML = `Te plantas con ${points}.<br>La casa tenía ${house}.<br>¡Perdiste!<br>Pulsa "JUGAR AL BLACKJACK" para intentarlo de nuevo`;
      }
    });
  }
}


window.onload = function () {
  createPage();
  createCard();
  createButtonDivs();
};
