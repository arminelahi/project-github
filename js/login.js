const inpU = document.querySelector(".User");
const inpP = document.querySelector(".Pass");
const formEl = document.querySelector("form");
const btnEl = document.querySelector("form > button");
formEl.addEventListener("submit", async (e) => {
  e.preventDefault();
  //   localStorage.setItem("");
  const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/;
  if (!usernameRegex.test(inpU.value)) {
    alert("not valid UserName");
    inpU.value = "";
    return;
  }
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (!passwordRegex.test(inpP.value)) {
    alert("not valid UserName");
    inpP.value = "";
    return;
  }
  try {
    const res = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "emilys",
        password: "emilyspass",
        expiresInMins: 30, // optional, defaults to 60
      }),
    });
    const data = await res.json();
  } catch (error) {
    console.log(error);
  }
});
