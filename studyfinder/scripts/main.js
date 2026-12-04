import { getResources } from "./displayResources.js";

const menuButton = document.querySelector("#menu-button");
const navigation = document.querySelector("#navigation");

const homeSearch = document.querySelector("#home-search");
const searchInput = document.querySelector("#search-input");

const currentYear = document.querySelector("#current-year");
const lastModified = document.querySelector("#last-modified");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute("aria-expanded", !isExpanded);

        navigation.classList.toggle("open");

        menuButton.textContent = isExpanded ? "☰" : "✕";
    });
}

if (homeSearch && searchInput) {
    homeSearch.addEventListener("submit", (event) => {
        event.preventDefault();

        const searchTerm = searchInput.value.trim();

        if (searchTerm) {
            window.location.href = `resources.html?search=${encodeURIComponent(searchTerm)}`;
        }
    });
}

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

getResources();