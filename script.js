const hamburger = document.querySelector(".hamburger");
const hidden = document.querySelector(".hidden");
const section = document.querySelector(".section");
const cross = document.querySelector(".cross");

hamburger.addEventListener("click", () => {
  hidden.classList.toggle("show");
  section.style.display = "none";
  hamburger.style.display = "none";
  cross.style.display = "flex";
});
cross.addEventListener("click", () => {
  hidden.classList.toggle("show");
  section.style.display = "flex";
  cross.style.display = "none";
  hamburger.style.display = "flex";
});
function handleScreen() {
  if (window.innerWidth > 767.98) {
    // Desktop view
    hidden.classList.remove("show");
    hamburger.style.display = "none";
    cross.style.display = "none";
  } else {
    // Mobile view (default state)
    hamburger.style.display = "flex";
    cross.style.display = "none";
  }
}

window.addEventListener("resize", handleScreen);
handleScreen();



