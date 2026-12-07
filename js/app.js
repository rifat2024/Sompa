
// ================= MOBILE MENU =================

const menuBtn = document.querySelector("#menu-btn");
const mobileMenu = document.querySelector("#mobile-menu");

menuBtn.addEventListener("click", () => {

    mobileMenu.classList.toggle("hidden");

    const isOpen = !mobileMenu.classList.contains("hidden");

    menuBtn.textContent = isOpen ? "✕" : "☰";

    menuBtn.setAttribute("aria-expanded", isOpen);

});


// ================= THEME TOGGLE =================

const themeBtn = document.querySelector("#theme-toggle");

let currentTheme = localStorage.getItem("theme") || "light";


// Apply Theme
function applyTheme() {

    document.documentElement.classList.toggle(
        "dark",
        currentTheme === "dark"
    );

    themeBtn.textContent =
        currentTheme === "dark" ? "☀️" : "🌙";

    themeBtn.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
    );

}


// Toggle Theme
themeBtn.addEventListener("click", () => {

    currentTheme =
        currentTheme === "light" ? "dark" : "light";

    localStorage.setItem("theme", currentTheme);

    applyTheme();

});


// Initial Theme
applyTheme();
