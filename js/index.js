const elements = {
  heading1: document.querySelector(".text"),
  ul: document.querySelector(".list"),
  input: document.querySelector("input"),
};

const heading = document.querySelector(".text");

console.log(elements.heading1);
console.log(heading);

elements.heading1.style.color = "red";

const firstLi = elements.ul.firstElementChild;
const secondLi = firstLi.nextElementSibling;
console.log(secondLi);

// console.log(elements.input.getAttribute("data-max"));
console.log(elements.input.dataset.max);
