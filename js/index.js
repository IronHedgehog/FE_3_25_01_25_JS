// while - виконується поки умова true

// const choice = Number(prompt("До якого числа бажаєте порахувати"));

// let counter = 0;

// while (counter <= choice) {
//   console.log(counter);
// counter = counter + 1;
// counter += 1;
//   counter++;
// }

// for
// let i = 5 - лічильник
// i <= 50 - умова виконання
//i++ - крок - на скільки має збільшитись ваш лічильник після кожного виконання циклу

// for (let i = 5; i <= 50; i += 5) {
//   console.log(i);
// }

let code;

do {
  code = prompt("Введи PIN");

  if (code != "1111") {
    alert("НЕПРАВИЛЬНО");
  }
} while (code != "1111");

alert("Ви розблокували телефон, радійте");
