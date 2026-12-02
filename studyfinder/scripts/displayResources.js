const resourceList = document.querySelector("#resource-list");
const resourceCount = document.querySelector("#resource-count");
const noResults = document.querySelector("#no-results");

let allResources = [];

// fetch the resources from the JSON file
export async function fetchResources() {
    try {
        const response = await fetch("data/resources.json");
        if (!response.ok) {
            throw new Error("Could not load resources");
        }

        const data = await response.json();
        allResources = data;
        displayResources(allResources);
    } catch (error) {
        console.error(error);
        resourceList.innerHTML = "<p>Unable to load resources at this time. Please try again later.</p>";
    }
}

// Load educational resources when the page loads
fetchResources();