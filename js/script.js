"use strict";
const imgEls = document.querySelectorAll(".banner>img");
const prevBtn = document.querySelector(".left");
const nextBtn = document.querySelector(".right");
let currentIndex = 0;
console.log(imgEls,nextBtn,prevBtn);

nextBtn.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("active");
  currentIndex++;
  if (currentIndex == imgEls.length - 1) {
    currentIndex = 0;
  }
  imgEls[currentIndex].classList.add("active");
});
prevBtn.addEventListener("click", () => {
  imgEls[currentIndex].classList.remove("active");
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = imgEls.length - 1;
  }
  imgEls[currentIndex].classList.add("active");
});
