// const user = "Artem";
const user1 = "Nazar";
// const user2 = "Artem";

const users = ["Artem", "Nazar", "Artem"];

console.log(user1[0]);
console.log(users.length);
console.log(users[1]);
users[users.length] = "Petro";

// max
// min
// середне

const sales = [300, 1000, 3000, 2000, 500];
// console.log(Math.max(...sales));
// sales[0] =300
let max = sales[0];

for (let i = 1; i < sales.length; i++) {
  const element = sales[i];
  if (element > max) {
    max = element;
  }
}

console.log(max);
