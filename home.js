// let btn = document.querySelector("#toggleBtn");
// let menu = document.querySelector("#menu");

// btn.addEventListener("click", function () {
//   menu.classList.toggle("active");
// });


let btn = document.querySelector("#toggleBtn");
let menu = document.querySelector("#menu");
let main = document.querySelector("#main");

btn.addEventListener("click", function () {
  menu.classList.toggle("active");
  main.classList.toggle("shift");
});