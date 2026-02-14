import { randomCard, fullArrayOfCards, arrayOfCards } from "./utils.js";
import { onMouseDown, onMouseMove, onMouseUp } from "./mouseEvents.js";

function start() {
  initContainer();
  initBase();
  initColumns();
  initDeck();
  initManagementContainer();
  localStorage.setItem("mod", "3")
}

start();

function initContainer() {
  const container = document.createElement("div");
  container.classList.add("container");
  container.addEventListener("mousemove", onMouseMove);
  document.body.append(container);
}

function initDeck() {
  const container = document.querySelector(".container");
  const deck = document.createElement("div");
  deck.classList.add("deck");
  const arrayOfDeckCards = []
  const arrayToRemove = [];
  document.querySelectorAll(".card").forEach((card) => {
      arrayToRemove.push(card.id);
    });
  const result = fullArrayOfCards.filter(
      (item) => !arrayToRemove.includes(item),
    );
  result.forEach((item) => arrayOfDeckCards.push(item));
  deck.addEventListener("click", onClickDeck.bind(null, arrayOfDeckCards));
  container.append(deck);
}
function onClickDeck(arrayOfDeckCards, event) {
  document.querySelectorAll(".active").forEach((item) => item.remove());
  if (arrayOfDeckCards.length === 0) {
    event.preventDefault();
    return;
  }
  if (document.querySelector(".loader")) {
    document.querySelector(".loader").remove();
    document
      .querySelector(".deck")
      .style.setProperty("background-image", `url(/assets/cardBack.png)`);
  }
  if (localStorage.getItem("mod") == 3) onThreeCard(arrayOfDeckCards)
  if (localStorage.getItem("mod") == 1) onOneCard(arrayOfDeckCards)

}
function onThreeCard(arrayOfDeckCards) {
if (arrayOfDeckCards.length > 3) {
    for (let i = 0; i < 3; i++) {
      createDeckCard(i, arrayOfDeckCards);
    }
  } else {
    switch (arrayOfDeckCards.length % 3) {
      case 0:
        for (let i = 0; i < 3; i++) {
          createDeckCard(i, arrayOfDeckCards);
          isCardEnd(arrayOfDeckCards);
        }
        break;
      case 1:
        createDeckCard(0, arrayOfDeckCards);
        isCardEnd(arrayOfDeckCards);
        break;
      case 2:
        for (let i = 0; i < 2; i++) {
          createDeckCard(i, arrayOfDeckCards);
          isCardEnd(arrayOfDeckCards);
        }
        break;
    }
  }
}
function onOneCard(arrayOfDeckCards) {
if (arrayOfDeckCards.length !== 0) {
      createDeckCard(0, arrayOfDeckCards);
  } 
  if (arrayOfDeckCards.length == 0) {
    createDeckCard(0, arrayOfDeckCards);
    isCardEnd(arrayOfDeckCards)
  }
}
function isCardEnd(arrayOfDeckCards) {
  if (arrayOfDeckCards.length === 0) {
    createLoader();
    const arrayToRemove = [];
    document.querySelectorAll(".card").forEach((card) => {
      arrayToRemove.push(card.id);
    });
  const result = fullArrayOfCards.filter(
      (item) => !arrayToRemove.includes(item),
    );
  result.forEach((item) => arrayOfDeckCards.push(item));
  }
}
function createDeckCard(index, arrayOfDeckCards) {
  const container = document.querySelector(".container");
  const card = document.createElement("div");
  card.classList.add("card");
  card.classList.add("deckItem");
  card.classList.add("active");
  if (arrayOfDeckCards.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * arrayOfDeckCards.length);
  // Удаляем число из массива (чтобы не повторилось) и возвращаем его
  const random = arrayOfDeckCards.splice(randomIndex, 1)[0];
  card.style.setProperty("background-image", `url(assets/${random}.png)`);
  card.style.setProperty("top", "0");
  card.style.setProperty("z-index", "1");
  card.style.setProperty("left", `${150 + index * 30}px`);
  if (index === 2 && localStorage.getItem("mod") == 3) {
card.addEventListener("mousedown", onMouseDown);
  card.addEventListener("mouseup", onMouseUp);
  }
 if (index === 0 && localStorage.getItem("mod") == 1) {
card.addEventListener("mousedown", onMouseDown);
  card.addEventListener("mouseup", onMouseUp);
  }
  card.id = random;
  container.append(card);
}
function createLoader() {
  const deck = document.querySelector(".deck");
  deck.style.setProperty("background-image", `none`);
  const loader = document.createElement("div");
  loader.classList.add("loader");
  deck.append(loader);
}

function initBase() {
  const container = document.querySelector(".container");
  const base = document.createElement("div");
  base.classList.add("base");
  for (let i = 0; i < 4; i++) {
    const baseItem = document.createElement("div");
    baseItem.classList.add("baseItem");
    base.append(baseItem);
  }
  container.append(base);
}
function initColumns() {
  initColumnContainer();
  initColumnContainerItem();
  initColumnItem();
}
function initColumnContainer() {
  const container = document.querySelector(".container");
  const columnContainer = document.createElement("div");
  columnContainer.classList.add("columnContainer");
  container.append(columnContainer);
}
function initColumnContainerItem() {
  const columnContainer = document.querySelector(".columnContainer");
  for (let i = 0; i < 7; i++) {
    const column = document.createElement("div");
    column.classList.add("column");
    column.id = i + 1;
    columnContainer.append(column);
  }
}
function initColumnItem() {
  document.querySelectorAll(".column").forEach((column) => {
    for (let i = 0; i < column.id; i++) {
      const random = randomCard();
      const card = document.createElement("div");
      card.classList.add("card");
      card.style.setProperty("top", `${i * 17}px`);
      card.id = random;
      column.append(card);
      if (i == column.id - 1) {
        card.addEventListener("mousedown", onMouseDown);
        card.addEventListener("mouseup", onMouseUp);
        card.style.setProperty(
          "background-image",
          `url(/assets/${card.id}.png)`,
        );
      } else {
        card.style.setProperty("background-image", `url(/assets/cardBack.png)`);
      }
    }
  });
}

function initManagementContainer() {
  initManagement();
  initOneCard();
  initRestart();
  initThreeCard();
}
function initManagement() {
  const container = document.querySelector(".container");
  const management = document.createElement("div");
  management.classList.add("management");
  container.append(management);
}
function initRestart() {
  const management = document.querySelector(".management");
  const restart = document.createElement("div");
  restart.classList.add("restart");
  restart.innerHTML = "R E S T A R T";
  restart.addEventListener("click", restartCallback)
  management.append(restart);
}
function restartCallback() {
  document.querySelector(".container").remove()
  arrayOfCards.length = 0
  fullArrayOfCards.forEach(card=>arrayOfCards.push(card))
  start()
}
function initOneCard() {
  const management = document.querySelector(".management");
  const oneCard = document.createElement("div");
  oneCard.classList.add("oneCard");
  oneCard.innerText = "O N E   C A R D";
  oneCard.addEventListener("click", ()=>{
    restartCallback()
    localStorage.setItem("mod", "1")
  })
  management.append(oneCard);
}
function initThreeCard() {
  const management = document.querySelector(".management");
  const threeCard = document.createElement("div");
  threeCard.classList.add("threeCard");
  threeCard.innerText = "T H R E E   C A R D";
  threeCard.addEventListener("click", ()=>{
    restartCallback()
    localStorage.setItem("mod", "3")
  })
  management.append(threeCard);
}
