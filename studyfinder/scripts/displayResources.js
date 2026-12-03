// Select HTML elements
const resourceList = document.querySelector("#resource-list");
const resourceCount = document.querySelector("#resource-count");
const noResults = document.querySelector("#no-results");
const savedContainer = document.querySelector("#saved-resources");
// Store educational resources
let allResources = [];
// Load saved resources from Local Storage
let savedResources = JSON.parse(
    localStorage.getItem("savedResources")
) || [];
// Get educational resources from JSON
export async function getResources() {
    try {
        const response = await fetch("data/resources.json");
        if (!response.ok) {
            throw new Error("Could not load resources.");
        }
        allResources = await response.json();
        displayResources(allResources);
        displaySavedResources();
    } catch (error) {
        console.error("Error:", error);
        resourceList.innerHTML =
            "<p>Unable to load resources. Please try again later.</p>";
    }
}
// Display educational resources on the page
function displayResources(resources) {
    // Clear existing content
    resourceList.innerHTML = "";
    // Display the number of resources
    resourceCount.textContent = `${resources.length} resources found`;
    // Check if there are no resources
    if (resources.length === 0) {
        noResults.hidden = false;
        return;
    }
    noResults.hidden = true;
    // Create a card for each resource
    resources.forEach((resource) => {
        const card = document.createElement("article");
        card.classList.add("resource-card");
        card.innerHTML = `
            <h3>${resource.title}</h3>
            <p><strong>Provider:</strong> ${resource.provider}</p>
            <p><strong>Category:</strong> ${resource.category}</p>
            <p><strong>Level:</strong> ${resource.level}</p>
            <p>${resource.description}</p>
            <a href="${resource.url}" target="_blank"
               rel="noopener noreferrer">
                Explore Resource
            </a>
            <button class="save-resource" data-id="${resource.id}">
                ${savedResources.includes(resource.id)
                ? "Remove Saved"
                : "Save Resource"}
            </button>
        `;
        resourceList.appendChild(card);
    });
}
// Filter resources based on search, category, and level
export function filterResources(searchTerm, category, level) {
    const filteredResources = allResources.filter((resource) => {
        const matchesSearch =
            resource.title.toLowerCase().includes(searchTerm) ||
            resource.description.toLowerCase().includes(searchTerm) ||
            resource.provider.toLowerCase().includes(searchTerm);
        const matchesCategory =
            category === "all" || resource.category === category;
        const matchesLevel =
            level === "all" || resource.level === level;
        return matchesSearch && matchesCategory && matchesLevel;
    });
    displayResources(filteredResources);
}
// Save or remove resources from Local Storage
resourceList.addEventListener("click", (event) => {
    const button = event.target.closest(".save-resource");
    if (!button) {
        return;
    }
    const resourceId = Number(button.dataset.id);
    if (savedResources.includes(resourceId)) {
        savedResources = savedResources.filter(
            (id) => id !== resourceId
        );
    } else {
        savedResources.push(resourceId);
    }
    // Update Local Storage
    localStorage.setItem(
        "savedResources",
        JSON.stringify(savedResources)
    );
    // Refresh resource cards and saved resources
    displayResources(allResources);
    displaySavedResources();
});
// Display saved resources
function displaySavedResources() {
    if (!savedContainer) {
        return;
    }
    const savedItems = allResources.filter((resource) =>
        savedResources.includes(resource.id)
    );
    if (savedItems.length === 0) {
        savedContainer.innerHTML =
            "<p>You haven't saved any resources yet.</p>";
        return;
    }
    savedContainer.innerHTML = savedItems.map((resource) => `
        <article class="saved-card">
            <h3>${resource.title}</h3>
            <p>${resource.provider}</p>
            <a href="${resource.url}" target="_blank"
               rel="noopener noreferrer">
                Explore Resource
            </a>
        </article>
    `).join("");
}