// ІМПЕРА

const numbers = [1, 2, 3, 4, 5];
const numbersXX = [];

for (const number of numbers) {
  const xxNumber = number * 2;
  numbersXX.push(xxNumber);
}

// console.log(numbersXX);

// map - метод масиву
// map - приймає першим парметром колбек, який примає 3 параметра

// map - перебирає повністю масив, повертає НОВИЙ масив тієї ж довжини але з виконаною дією

// ДЕКЛАРАТИВНИЙ
const doubledNumbers = numbers.map((value) => value * 2);

// console.log(doubledNumbers);

// forEach - замінник циклу for (нічого не повертає)

// const newArr = [];

// console.log(
//   numbers.forEach((value, ind, arr) => {
//     if (value > 1) {
//       newArr.push(value);
//     }
//   }),
// );

// console.log(newArr);

const students = [
  { id: 1, name: "Ivan", age: 14, score: 78, isOnline: true },
  { id: 2, name: "Anna", age: 15, score: 92, isOnline: false },
  { id: 3, name: "Mark", age: 14, score: 60, isOnline: true },
  { id: 4, name: "Sofia", age: 16, score: 88, isOnline: true },
  { id: 5, name: "Oleg", age: 15, score: 45, isOnline: false },
];

// повертає перше співпадіння за умовою
// const friend = users.find((user) => user.friend);

// console.log(friend);

// const isOnline = users[0].friend ? "Ця людина друг" : "ця людина не друг";

// console.log(isOnline);

// // every - повертає boolean, перевіряє чи УСІ елементи масиву відповідають умові

// const checkUserAge = users.every((user) => user.age >= 23);

// console.log(checkUserAge);

// // some - використовують для перевірок на унікальність, якщо повертає true значить у масиві вже є такий елемент

// const uniqueUser = users.some((user) => user.age >= 23);

// console.log(uniqueUser);

const inventory = [
  {
    id: "i1",
    name: "Plasma Sword",
    category: "weapon",
    price: 1200,
    weight: 4.5,
    rarity: "epic",
    inStock: true,
    damage: 75,
  },
  {
    id: "i2",
    name: "Nano Armor",
    category: "armor",
    price: 2000,
    weight: 12,
    rarity: "legendary",
    inStock: false,
    defense: 120,
  },
  {
    id: "i3",
    name: "Health Potion",
    category: "consumable",
    price: 50,
    weight: 0.5,
    rarity: "common",
    inStock: true,
    effect: "heal",
  },
  {
    id: "i4",
    name: "Energy Shield",
    category: "armor",
    price: 800,
    weight: 6,
    rarity: "rare",
    inStock: true,
    defense: 60,
  },
  {
    id: "i5",
    name: "Quantum Dagger",
    category: "weapon",
    price: 950,
    weight: 2,
    rarity: "rare",
    inStock: true,
    damage: 55,
  },
  {
    id: "i6",
    name: "Mana Elixir",
    category: "consumable",
    price: 120,
    weight: 0.3,
    rarity: "common",
    inStock: false,
    effect: "mana",
  },
  {
    id: "i7",
    name: "Dragon Helm",
    category: "armor",
    price: 1500,
    weight: 8,
    rarity: "epic",
    inStock: true,
    defense: 90,
  },
  {
    id: "i8",
    name: "Photon Blaster",
    category: "weapon",
    price: 2500,
    weight: 5,
    rarity: "legendary",
    inStock: true,
    damage: 110,
  },
  {
    id: "i9",
    name: "Teleport Scroll",
    category: "consumable",
    price: 300,
    weight: 0.1,
    rarity: "rare",
    inStock: true,
    effect: "teleport",
  },
  {
    id: "i10",
    name: "Ancient Relic",
    category: "artifact",
    price: 5000,
    weight: 3,
    rarity: "legendary",
    inStock: false,
  },
  {
    id: "i11",
    name: "Shadow Cloak",
    category: "armor",
    price: 1100,
    weight: 3,
    rarity: "epic",
    inStock: true,
    defense: 70,
  },
  {
    id: "i12",
    name: "Toxic Grenade",
    category: "weapon",
    price: 400,
    weight: 1.2,
    rarity: "common",
    inStock: true,
    damage: 35,
  },
];

const users = [
  { id: 1, name: "Petro", age: 20, friend: true },
  { id: 2, name: "Olexii", age: 23, friend: false },
  { id: 3, name: "Anton", age: 27, friend: true },
  { id: 4, name: "Egor", age: 30, friend: false },
];

// Калькулятор

const middleAge = users.reduce((acc, user, index, array) => {
  return acc + user.age;
}, 0);

// console.log(middleAge / users.length);

// sort - мотує початковий масив

const sortedUsers = [...users].sort((a, b) => {
  console.log(b.name.localeCompare(a.name));
  return a.name.localeCompare(b.name);
});

console.log(sortedUsers);

const strings = ["b", "a", "y", "e"];

// console.log(strings.sort());

// console.log(
//   inventory
//     .map((item) => {
//       return item.name;
//     })
//     .sort(),
// );
