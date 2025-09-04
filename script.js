/* ===== Hambuger menu ===== */
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const yearSpan = document.getElementById("year");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuToggle.classList.toggle("bx-x");
});

/* Close navbar on link click (mobile) */
navLinks.forEach(link =>
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
    menuToggle.classList.remove("bx-x");
  })
);

/* Highlight active section in navbar */
const sections = document.querySelectorAll("section[id]");
function scrollActive() {
  const scrollY = window.pageYOffset;
  sections.forEach(sec => {
    const sectionHeight = sec.offsetHeight;
    const sectionTop = sec.offsetTop - 60;
    const id = sec.getAttribute("id");
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      document
        .querySelector(".navbar a[href*=" + id + "]")
        .classList.add("active");
    } else {
      document
        .querySelector(".navbar a[href*=" + id + "]")
        .classList.remove("active");
    }
  });
}
window.addEventListener("scroll", scrollActive);

/* Set current year in footer */
yearSpan.textContent = new Date().getFullYear();
