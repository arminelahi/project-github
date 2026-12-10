const userId = (userData = JSON.parse(localStorage.getItem("data"))?.id);
const tBodyEl = document.querySelector("tbody");
(async () => {
  try {
    const res = await fetch(`https://dummyjson.com/carts/user/${userId}`);
    const data = await res.json();
    data?.carts?.at(0)?.products?.map((cr, index) => {
      tBodyEl.innerHTML += `<tr>
        <td>${index + 1}</td>
        <td>${cr?.title}</td>
        <td><img src=${cr?.thumbnail} alt=${cr?.title}></td>
        <td>${cr?.price}</td>
        <td>${cr?.quantity}</td>
        <td>${cr?.total}</td>
        <td>${cr?.discountPercentage}</td>
        <td>${cr?.discountedTotal}</td>

        </tr>`;
    });
  } catch (error) {
    console.log(error);
  }
})();

