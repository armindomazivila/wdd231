const resourceList = document.querySelector("#resource-list");
const resourceCount = document.querySelector("#resource-count");
const noResults = document.querySelector("#no-results");
const savedContainer = document.querySelector("#saved-resources");

let allResources = [];
let currentResources = [];

let savedResources = JSON.parse(
    localStorage.getItem("savedResources")
) || [];

export async function getResources() {
    try {
        const response = await fetch("data/resources.json");

        if (!response.ok) {
            throw new Error("Could not load resources.");
        }

        allResources = await response.json();

        currentResources = allResources;

        displayResources(currentResources);

        displaySavedResources();

    } catch (error) {
        console.error("Error loading resources:", error);

        if (resourceList) {
            resourceList.textContent =
                "Unable to load resources. Please try again later.";
        }
    }
}

function displayResources(resources) {

    if (!resourceList) {
        return;
    }

    resourceList.innerHTML = "";

    if (resourceCount) {
        resourceCount.textContent =
            `${resources.length} resources found`;
    }

    if (resources.length === 0) {

        if (noResults) {
            noResults.hidden = false;
        }

        return;
    }

    if (noResults) {
        noResults.hidden = true;
    }

    resources.forEach((resource) => {

        const card = document.createElement("article");

        card.classList.add("resource-card");

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const provider = document.createElement("p");
        provider.textContent = `Provider: ${resource.provider}`;

        const category = document.createElement("p");
        category.textContent = `Category: ${resource.category}`;

        const level = document.createElement("p");
        level.textContent = `Level: ${resource.level}`;

        const description = document.createElement("p");
        description.textContent = resource.description;

        const link = document.createElement("a");
        link.href = resource.url;
        link.textContent = "Explore Resource";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const saveButton = document.createElement("button");

        saveButton.classList.add("save-resource");

        saveButton.dataset.id = resource.id;

        saveButton.textContent = savedResources.includes(resource.id)
            ? "Remove Saved"
            : "Save Resource";

        card.append(
            title,
            provider,
            category,
            level,
            description,
            link,
            saveButton
        );

        resourceList.appendChild(card);
    });
}

export function filterResources(searchTerm, category, level) {

    currentResources = allResources.filter((resource) => {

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

    displayResources(currentResources);
}

if (resourceList) {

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

        localStorage.setItem(
            "savedResources",
            JSON.stringify(savedResources)
        );

        displayResources(currentResources);

        displaySavedResources();
    });
}

function displaySavedResources() {

    if (!savedContainer) {
        return;
    }

    savedContainer.innerHTML = "";

    const savedItems = allResources.filter((resource) =>
        savedResources.includes(resource.id)
    );

    if (savedItems.length === 0) {

        savedContainer.textContent =
            "You haven't saved any resources yet.";

        return;
    }

    savedItems.forEach((resource) => {

        const card = document.createElement("article");

        card.classList.add("saved-card");

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const provider = document.createElement("p");
        provider.textContent = resource.provider;

        const link = document.createElement("a");
        link.href = resource.url;
        link.textContent = "Explore Resource";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(title, provider, link);

        savedContainer.appendChild(card);
    });
}