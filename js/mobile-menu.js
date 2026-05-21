const openMenuBtn = document.querySelector("[data-menu-open]");

const closeMenuBtn = document.querySelector("[data-menu-close]");

const mobileMenu = document.querySelector("[data-menu]");

openMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("is-open");
});

closeMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("is-open");
});
