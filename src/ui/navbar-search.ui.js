import { navigateToPlant } from "../core/router.js";
import { searchPlants, getExactPlantMatch, createSuggestionItem } from "../core/search-engine.js";
import { getRootPrefix } from "../utils/image.utils.js";

function buildNavbarSearchMarkup() {
    const wrapper = document.createElement("div");
    wrapper.className = "nav-search";

    const form = document.createElement("form");
    form.className = "nav-search-form";
    form.setAttribute("autocomplete", "off");
    form.id = "nav-search-form";

    const input = document.createElement("input");
    input.type = "search";
    input.className = "nav-search-input";
    input.id = "nav-search-input";
    input.placeholder = "Search plants...";
    input.setAttribute("aria-label", "Quick search plants");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", "nav-search-results");
    input.spellcheck = false;

    const button = document.createElement("button");
    button.type = "submit";
    button.textContent = "Go";

    form.append(input, button);

    const results = document.createElement("div");
    results.id = "nav-search-results";
    results.className = "nav-search-results";
    results.setAttribute("role", "listbox");
    results.setAttribute("aria-label", "Quick plant suggestions");
    results.hidden = true;

    wrapper.append(form, results);
    return wrapper;
}

/**
 * Initializes the persistent navbar quick-search widget across all pages.
 */
export function initNavbarSearch() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    let container = navbar.querySelector(".nav-search");
    if (!container) {
        container = buildNavbarSearchMarkup();
        const navLinks = navbar.querySelector(".nav-links");
        if (navLinks && navLinks.nextSibling) {
            navbar.insertBefore(container, navLinks.nextSibling);
        } else {
            navbar.appendChild(container);
        }
    }

    const form = container.querySelector(".nav-search-form");
    const input = container.querySelector(".nav-search-input");
    const results = container.querySelector(".nav-search-results");
    if (!form || !input || !results) return;

    let matches = [];
    let activeIndex = -1;

    const open = () => {
        results.hidden = false;
        results.classList.add("show");
        input.setAttribute("aria-expanded", "true");
    };

    const close = () => {
        results.classList.remove("show");
        results.hidden = true;
        input.setAttribute("aria-expanded", "false");
        activeIndex = -1;
    };

    const updateActiveItem = items => {
        items.forEach((item, index) => {
            const active = index === activeIndex;
            item.classList.toggle("active", active);
            item.setAttribute("aria-selected", String(active));
        });
        if (items[activeIndex]) {
            items[activeIndex].scrollIntoView({ block: "nearest" });
        }
    };

    const handleInput = () => {
        const query = input.value.trim();
        if (!query) {
            close();
            return;
        }

        matches = searchPlants(query);
        activeIndex = -1;
        results.replaceChildren();

        if (!matches.length) {
            const empty = document.createElement("div");
            empty.className = "suggestion-item";
            const info = document.createElement("span");
            info.className = "suggestion-information";
            const title = document.createElement("strong");
            title.textContent = "No matching plants";
            const hint = document.createElement("small");
            hint.textContent = "Try another common or scientific name";
            info.append(title, hint);
            empty.appendChild(info);
            results.appendChild(empty);
            open();
            return;
        }

        matches.forEach(plant => {
            results.appendChild(createSuggestionItem(plant));
        });
        open();
    };

    form.addEventListener("submit", event => {
        event.preventDefault();
        const query = input.value.trim();
        if (!query) return;

        const exact = getExactPlantMatch(query);
        if (exact) {
            navigateToPlant(exact);
            return;
        }

        const found = searchPlants(query);
        if (found.length === 1) {
            navigateToPlant(found[0]);
            return;
        }

        if (found.length > 1) {
            window.location.href = `${getRootPrefix()}explore.html?q=${encodeURIComponent(query)}`;
            return;
        }

        handleInput();
    });

    input.addEventListener("input", handleInput);

    input.addEventListener("keydown", event => {
        const items = Array.from(results.querySelectorAll("button.suggestion-item"));
        if (event.key === "ArrowDown") {
            if (!items.length) return;
            event.preventDefault();
            activeIndex = (activeIndex + 1) % items.length;
            updateActiveItem(items);
        } else if (event.key === "ArrowUp") {
            if (!items.length) return;
            event.preventDefault();
            activeIndex = activeIndex <= 0 ? items.length - 1 : activeIndex - 1;
            updateActiveItem(items);
        } else if (event.key === "Enter") {
            if (activeIndex >= 0 && matches[activeIndex]) {
                event.preventDefault();
                navigateToPlant(matches[activeIndex]);
            }
        } else if (event.key === "Escape") {
            close();
        }
    });

    document.addEventListener("click", event => {
        if (!container.contains(event.target)) {
            close();
        }
    });
}
