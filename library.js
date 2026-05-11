let btn2 = document.getElementById("btn2")
btn2.addEventListener("click", ()=>{
    window.location.href = "start.html"
})
const savedName = localStorage.getItem("listName");

// if (savedName) {
//   document.querySelector(".other-card").innerHTML = `
//     <h3>${savedName}</h3>
//     <p>Your new list created 🎉</p>
//   `;
// }

