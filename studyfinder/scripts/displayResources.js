// Select HTML elements
const resourceList = document.querySelector("#resource-list");
const resourceCount = document.querySelector("#resource-count");
const noResults = document.querySelector("#no-results");

// Store educational resources
let allResources = [];

// Get educational resources from JSON
export async function getResources() {
    try {
        const response = await fetch("data/resources.json");

        if (!response.ok) {
            throw new Error("Could not load resources.");
        }

        allResources = await response.json();

        console.log(allResources);

    } catch (error) {
        console.error("Error:", error);
        resourceList.innerHTML = "<p>Unable to load resources. Please try again later.</p>";
    }
}