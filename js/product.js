"use strict";
const divEl = document.querySelector(".course");
fetch(
  "https://dummyjson.com/products",
  {
    method: "GET",
    headers: {
      "content-type": "application/json",
    },
  },
)
  .then((res) => res.json())
  .then((data) => {
    data?.products?.map((cr) => {
      divEl.innerHTML += `<div class="card h-[300px] rounded-[24px] overflow-hidden shadow-[0_0_10px_2px_rgba(0,0,0,0.2)]"><img src=${cr?.images} class="w-full h-[50%] object-cover" alt=${cr?.title}><h3 class="my-[5px] mx-[10px]">${cr?.title}</h3><p>${cr?.description}</p></div>`;
    });
  })
  .catch((err) => console.log(err));