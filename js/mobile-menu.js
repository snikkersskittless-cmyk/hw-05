const openMenuBtn = document.querySelector("[data-menu-open]");
const closeMenuBtn = document.querySelector("[data-menu-close]");
const mobileMenu = document.querySelector("[data-menu]");
const menuLinks = document.querySelectorAll(".mobile-menu a");

openMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.add("is-open");
});

closeMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.remove("is-open");
});

// close on click link
menuLinks.forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("is-open");
  });
});
