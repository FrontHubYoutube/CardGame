import { append } from "./utils.js";
import { onMouseDown, onMouseUp } from "./mouseEvents.js";

export function appendT(event) {
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    const childrenInBaseItem = baseItem.children;
    if (checkeventInBox(event, baseItem) && childrenInBaseItem.length === 0) {
      if (!event.target.classList.contains("deckItem"))
        createNextCardInColumn(event.target);
      if (event.target.classList.contains("active"))
        event.target.classList.remove("active");
    const activeCards = document.querySelectorAll(".active");
    if (activeCards.length > 0) {
      const nextActiveCard = activeCards[activeCards.length - 1];
      nextActiveCard.addEventListener("mousedown", onMouseDown);
      nextActiveCard.addEventListener("mouseup", onMouseUp);
    }
      baseItem.append(event.target);
      event.target.style.top = "0";
      event.target.style.left = "0";
      append.append = true;
    }
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendK(event) {
  document.querySelectorAll(".column").forEach((column) => {
    const cardsInColumn = column.children;
    if (checkeventInBox(event, column) && cardsInColumn.length === 0) {
      if (!event.target.classList.contains("deckItem"))
        createNextCardInColumn(event.target);
      if (event.target.classList.contains("active"))
        event.target.classList.remove("active");
    const activeCards = document.querySelectorAll(".active");
    if (activeCards.length > 0) {
      const nextActiveCard = activeCards[activeCards.length - 1];
      nextActiveCard.addEventListener("mousedown", onMouseDown);
      nextActiveCard.addEventListener("mouseup", onMouseUp);
    }
      column.append(event.target);
      event.target.style.top = "0";
      event.target.style.left = "0";
      append.append = true;
    }
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "Q", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendQ(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "K", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "J", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendJ(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "Q", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "10", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendTen(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "J", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "9", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendNine(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "10", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "8", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendEight(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "9", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "7", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendSeven(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "8", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "6", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendSix(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "7", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "5", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendFive(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "6", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "4", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendFour(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "5", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "3", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendThree(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "4", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "2", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
export function appendTwo(event) {
  document.querySelectorAll(".column").forEach((column) => {
    mergeCards(event, "3", column, "column");
  });
  document.querySelectorAll(".baseItem").forEach((baseItem) => {
    mergeCards(event, "T", baseItem, "baseItem");
  });
  if (append.append) return;
  returnCardBack(event);
}
function returnCardBack(event) {
  if (event.target.classList.contains("deckItem")) {
    event.target.style.top = "0";
    const activeCards = document.querySelectorAll(".active");
    event.target.style.left = `${150 + (activeCards.length - 1) * 30}px`;
    event.target.style.zIndex = "1";
    return;
  }
  const childrenInColumn = event.target.parentElement.children;
  event.target.style.top = `${(childrenInColumn.length - 1) * 17}px`;
  event.target.style.left = "0";
}
function checkeventInBox(event, box) {
  const cardsInContainer = box.children;
  const cardTranslation = (cardsInContainer.length - 1) * 17;
  return (
    event.clientX > box.getBoundingClientRect().x &&
    event.clientX < box.getBoundingClientRect().x + box.offsetWidth &&
    event.clientY > box.getBoundingClientRect().y + cardTranslation &&
    event.clientY <
      box.getBoundingClientRect().y + box.offsetHeight + cardTranslation
  );
}
function createNextCardInColumn(card) {
  const cardsInColumn = card.parentElement.children;
  const nextCardInColumn = cardsInColumn[cardsInColumn.length - 2];
  if (nextCardInColumn) {
    nextCardInColumn.style.setProperty(
      "background-image",
      `url(/assets/${nextCardInColumn.id}.png)`,
    );
    nextCardInColumn.addEventListener("mousedown", onMouseDown);
    nextCardInColumn.addEventListener("mouseup", onMouseUp);
  }
}
function mergeCards(event, targetMerge, container, mergeArea) {
  const targetSuit = event.target.id.slice(0, 1);
  const cardsInContainer = container.children;
  if (
    checkeventInBox(event, container) &&
    cardsInContainer.length > 0 &&
    cardsInContainer[cardsInContainer.length - 1].id.slice(2) === targetMerge &&
    cardsInContainer[cardsInContainer.length - 1].id.slice(0, 1) === targetSuit
  ) {
    if (event.target.classList.contains("active"))
      event.target.classList.remove("active");
    if (!event.target.classList.contains("deckItem")) {
      createNextCardInColumn(event.target);
    }
    container.append(event.target);
    if (mergeArea === "baseItem") {
      event.target.style.top = "0";
    } else {
      event.target.style.top = `${(cardsInContainer.length - 1) * 17}px`;
    }
    event.target.style.left = "0";
    event.target.style.zIndex = "1";
    append.append = true;
    const activeCards = document.querySelectorAll(".active");
    if (activeCards.length > 0) {
      const nextActiveCard = activeCards[activeCards.length - 1];
      nextActiveCard.addEventListener("mousedown", onMouseDown);
      nextActiveCard.addEventListener("mouseup", onMouseUp);
    }
  }
}
