const btn = document.getElementById("toggleBtn");
const box = document.getElementById("textBox");

let first = true;

btn.addEventListener("click", () => {
  if (first) {
    box.classList.remove("two-lines");
    box.classList.add("one-line");
    box.textContent = "KING’S COLLEGE FINAL EXAM MODULE CHALLENGE";
  } else {
    box.classList.remove("one-line");
    box.classList.add("two-lines");
    box.innerHTML = `
      <span>KING’S COLLEGE FINAL EXAM</span>
      <span>MODULE CHALLENGE</span>
    `;
  }
  first = !first;
});

