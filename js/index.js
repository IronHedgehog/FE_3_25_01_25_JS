// split , join

const message = "reclam reclam фівфі фівйц йцвфіфі фів фіфі фі вфі";

const costPerWord = 10;

const messageLength = message.split(" ").length;

// console.log("спліт по пробілу");
// console.log("спліт з пустим рядком", message.split(""));

const finalCost = costPerWord * messageLength;

// console.log("ціна", finalCost);

// console.log(message + " вартує" + " " + finalCost);
// console.log(`${message} вартує ${finalCost}`);

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// console.log(numbers.shift());
// console.log(numbers);
// console.log(numbers.unshift(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));
// console.log(numbers);
// console.log(numbers.pop());
// console.log(numbers);
// console.log(numbers.push(1, 2, 3, 4, 5, 6));
// console.log(numbers);

const indexOfTen = numbers.indexOf(1);
if (indexOfTen !== -1) {
  const copyArr = numbers.slice(indexOfTen, 10);
  // console.log(copyArr);
}

// console.log(numbers);
// let elementNumber = -1;

// for (let i = 0; i < numbers.length; i++) {
//   if (numbers[i] === 10) {
//     elementNumber = i;
//   }
// }

// console.log(elementNumber);

// console.log(copyArr);

console.log(numbers.splice(indexOfTen, 10, 50, 40, 30, 20, 10, 0));

console.log(numbers);
