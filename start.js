const input = document.getElementById("listName");
const count = document.getElementById("count");
const createBtn = document.getElementById("createBtn");


window.onload = function () {
  document.getElementById("overlay").style.display = "flex";
};


input.addEventListener("input", () => {
  const value = input.value.trim();
  count.textContent = `${value.length}/60`;

  if (value.length > 0) {
    createBtn.disabled = false;
  } else {
    createBtn.disabled = true;
  }
});

createBtn.addEventListener("click", () => {
  const listName = input.value.trim();

  if (listName.length === 0) return;

  
  localStorage.setItem("listName", listName);
});

function closeModal() {
  window.history.back();
}