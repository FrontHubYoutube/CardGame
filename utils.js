const arrayOfValues = [
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "T",
];
const arrayOfSuit = ["c", "h", "p", "d"];
export const arrayOfCards = [];
arrayOfSuit.forEach((suit) => {
  arrayOfValues.forEach((value) => {
    arrayOfCards.push(`${suit}_${value}`);
  });
});
export const fullArrayOfCards = [];
arrayOfSuit.forEach((suit) => {
  arrayOfValues.forEach((value) => {
    fullArrayOfCards.push(`${suit}_${value}`);
  });
});
export function randomCard() {
  if (arrayOfCards.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * arrayOfCards.length);
  // Удаляем число из массива (чтобы не повторилось) и возвращаем его
  return arrayOfCards.splice(randomIndex, 1)[0];
}
const _append = {
  append: false,
};
export const append = {
  get append() {
    return _append.append;
  },
  set append(newAppend) {
    _append.append = newAppend;
  },
};