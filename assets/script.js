// Mobile menu toggle
const menuBtn = document.querySelector("[data-menu-btn]");
const mobileMenu = document.querySelector("[data-mobile-menu]");
if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });
}

// Active nav link (based on current page)
const path = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("nav a[data-page]").forEach(a => {
  if (a.getAttribute("data-page") === path) a.classList.add("active");
});

// Footer year
const y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();
