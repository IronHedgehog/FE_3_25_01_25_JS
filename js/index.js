// const book1 = { ...book, title: "Stalker" };

// console.log(book1);

// console.log(book.title);
// [] - застосовуються там де є розрахунки або динамічний розрахунок значення, підстановка ключів або коли ви не можете поставити крапку з певних причин
// book[10 - 5] = 5;

// book.author = "Good Author";

// console.log(book);

// const chest = {
//   goldСoins: 100,
//   itemSword: {
//     name: "Срібний меч",
//     quality: "Норм",
//   },

//   criticalLuck() {
//     // this = chest

//     // this.goldСoins
//     console.log(this.goldСoins === chest.goldСoins);
//     delete this.goldСoins;
//     console.log(chest.goldСoins);
//     console.log(this);
//     this.itemSword.quality = "Супер мега дупер айфон макс про";
//     this.itemSword.name = "Вбивця драконів 3000";

//     return `Вам критично повезло і ви отримали ${this.itemSword.name} якістю ${this.itemSword.quality}`;
//   },
// };
// console.log(chest.criticalLuck());

// function add(object, key, value) {
//   object[key] = value;
//   return object;
// }
// const unluck = "Unluck";
// add(chest, unluck, "Не повезло");
// console.log(chest);

// for (const key in book) {
//   console.log(book.key);
//   delete book[key];
// }

// console.log(book);

// const keys = Object.keys(book);

// const values = Object.values(book);

// const entries = Object.entries(book);

// console.log(values);
// console.log(entries);

// for (const [key, keyValue] of entries) {
//   console.log(key, keyValue);
// }

// const { title } = book;

// console.log(book.title);
// console.log(title);

const book = {
  title: "English is not easy",
  countOfPages: 400,
  author: "Author",
};

const book1 = {
  // spread - розпилення
  ...book,
  isOk: true,
};

// console.log(book1);

const { isOk = false, title, ...rest } = book;

// console.log(isOk);

console.log(rest);

// console.log(book);

const names = ["Artem", "Petro", "Abetka"];

const [name1, name2, name3] = names;

console.log(name1, name2, name3);
const bookEntries = Object.entries(book);

console.log(bookEntries);

for (const [key, value] of bookEntries) {
  console.log(key, value);
}
