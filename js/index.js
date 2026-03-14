const rating = "";

if (rating < 5) {
  console.log("Кіно погане");
} else if (rating < 7) {
  console.log("Типу на один раз");
} else if (rating < 7) {
  console.log("Типу на один раз");
} else if (rating < 7) {
  console.log("Типу на один раз");
} else if (rating < 7) {
  console.log("Типу на один раз");
} else if (rating < 7) {
  console.log("Типу на один раз");
} else if (rating < 9) {
  console.log("Можна дивитись");
} else {
  console.log("Шедевр");
}

const water = "";

// key - зміна - це те що ми обрали(те що ми будемо порівнювати)
// case - випадок - як switch має реагувати на ті чі інші випадки
switch (water) {
  case "cola":
    console.log("Видати колу");
    break;
  case "fanta":
    console.log("Видати fanta");
    break;
  case "sprite":
    console.log("Видати sprite");
    break;
  case "water":
    console.log("Видати sprite");
    break;
  case "modna water":
    console.log("Видати sprite");
    break;
  // else
  default:
    console.log("Ви зробили шось не зрозуміле, просто тицьніть під напоєм");
    break;
}

// Глобальне бачення

const age = 18;
//Блокова область бачення {}
// {} = коробка
if (age >= 18) {
  let level = "Новачок";
  console.log(level);
  console.log("Все ок тобі " + age + " років");
}

if (age > 30) {
  level = "Мисливець";
  console.log("Все ок тобі " + age + " років");
}
console.log(age);
console.log(level);
