import { PLANT_DATABASE } from "../data/plants.data.js";
import { matchesCategoryGroup } from "../core/router.js";
import { bindAllImageFallbacks } from "../utils/image.utils.js";

/**
 * Populates dynamic category counts on homepage cards and binds image fallbacks.
 */
export function initHomepageEnhancements() {
    document.querySelectorAll("[data-category-count]").forEach(el => {
        const slug = el.dataset.categoryCount;
        const count = PLANT_DATABASE.filter(plant => matchesCategoryGroup(plant, slug)).length;
        el.textContent = `${count} species`;
    });

    bindAllImageFallbacks();
}
