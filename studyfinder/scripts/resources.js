import { getResources, filterResources } from "./displayResources.js";

const searchInput = document.querySelector("#resource-search");
const categoryFilter = document.querySelector("#category-filter");
const levelFilter = document.querySelector("#level-filter");

getResources();

function handleFiltering() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const level = levelFilter.value;

    filterResources(searchTerm, category, level);
}

if (searchInput && categoryFilter && levelFilter) {
    searchInput.addEventListener("input", handleFiltering);

    categoryFilter.addEventListener("change", handleFiltering);

    levelFilter.addEventListener("change", handleFiltering);
}
getResources();