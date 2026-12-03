import { getResources, filterResources } from "./displayResources.js";

// Select search and filter elements
const searchInput = document.querySelector("#resource-search");
const categoryFilter = document.querySelector("#category-filter");
const levelFilter = document.querySelector("#level-filter");

// Load resources
getResources();

// Filter resources when users interact with the controls
function handleFiltering() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const level = levelFilter.value;

    console.log("Search:", searchTerm);
    console.log("Category:", category);
    console.log("Level:", level);

    filterResources(searchTerm, category, level);
}

// Listen for user input
searchInput.addEventListener("input", handleFiltering);

categoryFilter.addEventListener("change", handleFiltering);

levelFilter.addEventListener("change", handleFiltering);