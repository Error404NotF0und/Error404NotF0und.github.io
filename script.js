document.querySelector("#year").textContent = new Date().getFullYear();

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    header.classList.toggle("is-scrolled", window.scrollY > 20);
  },
  { passive: true }
);
