import { getPlantURL } from "../core/router.js";
import { getPlantImage, applyImageFallback } from "../utils/image.utils.js";

/**
 * Generates an accessible plant card DOM element.
 * @param {{ id: number, name: string, scientificName: string, category: string, description: string, image?: string, file?: string }} plant
 * @returns {HTMLElement}
 */
export function createPlantCard(plant) {
    const article = document.createElement("article");
    article.className = "plant-card";

    const imageLink = document.createElement("a");
    imageLink.className = "plant-card-image";
    imageLink.href = getPlantURL(plant);

    const image = document.createElement("img");
    image.src = getPlantImage(plant);
    image.alt = `${plant.name} (${plant.scientificName})`;
    image.loading = "lazy";
    applyImageFallback(image);

    imageLink.appendChild(image);

    const content = document.createElement("div");
    content.className = "plant-card-content";

    const category = document.createElement("span");
    category.className = "plant-type";
    category.textContent = plant.category;

    const heading = document.createElement("h3");
    heading.textContent = plant.name;

    const scientific = document.createElement("p");
    const scientificName = document.createElement("i");
    scientificName.textContent = plant.scientificName;
    scientific.appendChild(scientificName);

    const description = document.createElement("p");
    description.className = "plant-card-description";
    description.textContent = plant.description;

    const link = document.createElement("a");
    link.className = "plant-link";
    link.href = getPlantURL(plant);
    link.textContent = "Explore plant →";

    content.append(category, heading, scientific, description, link);
    article.append(imageLink, content);

    return article;
}

/**
 * Renders an array of plant entries into a card grid container.
 * @param {HTMLElement | null} container
 * @param {Array} plants
 */
export function renderPlantCards(container, plants) {
    if (!container) return;
    container.replaceChildren();
    plants.forEach(plant => {
        container.appendChild(createPlantCard(plant));
    });
}
