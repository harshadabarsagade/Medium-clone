let images = [
  "https://c8.alamy.com/comp/2C544MA/inspirational-motivational-quote-on-the-nature-background-text-life-is-a-beautiful-adventure-positive-quote-and-beautiful-mountain-landscape-conce-2C544MA.jpg ",

  "https://c8.alamy.com/comp/2BXD39T/inspirational-motivating-quotes-on-nature-background-2BXD39T.jpg",

  "https://t3.ftcdn.net/jpg/02/84/58/28/360_F_284582884_UBrjv6LRIB2oKVuxBz4q21tw0WpAgZd0.jpg"
];

let backgrounds = [
  "linear-gradient(to right, #f7f4ed, #ffffff)",
  "linear-gradient(to right, #e0f2fe, #ffffff)",
  "linear-gradient(to right, #fef3c7, #ffffff)"
];

let index = 0;

let slider = document.getElementById("slider");
let left = document.querySelector(".left");

slider.src = images[0];
left.style.background = backgrounds[0];

setInterval(() => {

  slider.style.opacity = 0;

  setTimeout(() => {
    index = (index + 1) % images.length;

    slider.src = images[index];
    left.style.background = backgrounds[index];

    slider.style.opacity = 1;
  }, 400);

}, 3000);


