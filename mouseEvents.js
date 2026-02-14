import {
  appendT,
  appendK,
  appendQ,
  appendJ,
  appendTen,
  appendNine,
  appendEight,
  appendSeven,
  appendSix,
  appendFive,
  appendFour,
  appendThree,
  appendTwo,
} from "./AppendCard.js";
import { append } from "./utils.js";


let isMouseDown = false;

export function onMouseDown(event) {
  event.stopPropagation()
  event.target.style.cursor = "grab";
  event.target.style.zIndex = "100";
  isMouseDown = true;
  append.append = false
}
export function onMouseUp(event) {
  event.stopPropagation()
  event.target.style.cursor = "pointer";
  event.target.style.zIndex = "0";
  isMouseDown = false;
  switch (event.target.id.slice(2)) {
    case "T":
      appendT(event);
      break;
    case "K":
      appendK(event);
      break;
    case "Q":
      appendQ(event);
      break;
    case "J":
      appendJ(event);
      break;
    case "10":
      appendTen(event);
      break;
    case "9":
      appendNine(event);
      break;
    case "8":
      appendEight(event);
      break;
    case "7":
      appendSeven(event);
      break;
    case "6":
      appendSix(event);
      break;
    case "5":
      appendFive(event);
      break;
    case "4":
      appendFour(event);
      break;
    case "3":
      appendThree(event);
      break;
    case "2":
      appendTwo(event);
      break;
  }
}
export function onMouseMove(event) {
  event.stopPropagation()
  if (isMouseDown) {
    moveAt(event.clientX, event.clientY, event);
  }
}
function moveAt(clientX, clientY, event) {
  event.target.style.left =
    clientX -
    event.target.parentElement.getBoundingClientRect().x -
    event.target.offsetWidth / 2 +
    "px";
  event.target.style.top =
    clientY -
    event.target.parentElement.getBoundingClientRect().y -
    event.target.offsetHeight / 2 +
    "px";
}
