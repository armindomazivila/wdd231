const resourceList = document.querySelector("#resource-list");
const resourceCount = document.querySelector("#resource-count");
const noResults = document.querySelector("#no-results");
const savedContainer = document.querySelector("#saved-resources");
const featuredList = document.querySelector("#featured-list");

let allResources = [];
let currentResources = [];

let savedResources = [];

try {
    savedResources = JSON.parse(
        localStorage.getItem("savedResources")
    ) || [];
} catch (error) {
    console.error("Unable to load saved resources:", error);
}

const resourceImages = {
    programming: "images/resources/programming.webp",
    business: "images/resources/business.webp",
    languages: "images/resources/languages.webp",
    science: "images/resources/science.webp",
    design: "images/resources/design.webp"
};


function createResourceImage(resource) {

    const image = document.createElement("img");

    image.src = resourceImages[resource.category] || "images/logo.svg";

    image.alt = `${resource.category} learning resources`;

    image.loading = "lazy";

    image.width = 400;
    image.height = 220;

    return image;
}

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

        displayFeaturedResources();

    } catch (error) {
        console.error("Error loading resources:", error);

        if (resourceList) {
            resourceList.textContent =
                "Unable to load resources. Please try again later.";
        }

        if (featuredList) {
            featuredList.textContent =
                "Unable to load featured resources. Please try again later.";

            featuredList.setAttribute("aria-busy", "false");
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

        const image = createResourceImage(resource);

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
        saveButton.type = "button";
        saveButton.classList.add("save-resource");
        saveButton.dataset.id = resource.id;

        saveButton.textContent = savedResources.includes(resource.id)
            ? "Remove Saved"
            : "Save Resource";

        card.append(
            image,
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

    const normalizedSearch = searchTerm.toLowerCase().trim();

    currentResources = allResources.filter((resource) => {

        const matchesSearch =
            resource.title.toLowerCase().includes(normalizedSearch) ||
            resource.description.toLowerCase().includes(normalizedSearch) ||
            resource.provider.toLowerCase().includes(normalizedSearch);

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

        const image = createResourceImage(resource);

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const provider = document.createElement("p");
        provider.textContent = resource.provider;

        const link = document.createElement("a");
        link.href = resource.url;
        link.textContent = "Explore Resource";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(image, title, provider, link);

        savedContainer.appendChild(card);
    });
}

export function displayFeaturedResources() {

    if (!featuredList) {
        return;
    }

    featuredList.innerHTML = "";

    if (allResources.length === 0) {

        featuredList.textContent =
            "No featured resources available.";

        featuredList.setAttribute("aria-busy", "false");

        return;
    }

    const featuredResources = allResources.slice(0, 3);

    featuredResources.forEach((resource) => {

        const card = document.createElement("article");
        card.classList.add("resource-card");

        const image = createResourceImage(resource);

        const title = document.createElement("h3");
        title.textContent = resource.title;

        const provider = document.createElement("p");
        provider.textContent = `Provider: ${resource.provider}`;

        const description = document.createElement("p");
        description.textContent = resource.description;

        const link = document.createElement("a");
        link.href = resource.url;
        link.textContent = "Explore Resource";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(
            image,
            title,
            provider,
            description,
            link
        );

        featuredList.appendChild(card);
    });

    featuredList.setAttribute("aria-busy", "false");
}