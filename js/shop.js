document.addEventListener("DOMContentLoaded", () => {

    const grid = document.getElementById("product-grid");
    const search = document.getElementById("search");
    const sort = document.getElementById("sort");
    const filters = document.getElementById("filters");
    const resultCount = document.getElementById("result-count");

    // Get category from the URL
    const params = new URLSearchParams(location.search);

    let activeCategory = CATEGORIES.includes(params.get("category"))
        ? params.get("category")
        : "All";

    // Create category buttons
    filters.innerHTML = ["All", ...CATEGORIES].map(category =>
        `<button class="chip" data-category="${category}">
            ${category}
        </button>`
    ).join("");

    function render() {

        const term = search.value.trim().toLowerCase();

        let list = PRODUCTS.filter(product =>
            (activeCategory === "All" ||
                product.category === activeCategory) &&
            (
                product.name.toLowerCase().includes(term) ||
                product.description.toLowerCase().includes(term)
            )
        );

        // Sort products
        const sorters = {
            featured: (a, b) => b.featured - a.featured || a.id - b.id,
            "price-asc": (a, b) => a.price - b.price,
            "price-desc": (a, b) => b.price - a.price,
            name: (a, b) => a.name.localeCompare(b.name)
        };

        list.sort(sorters[sort.value]);

        // Highlight active category
        filters.querySelectorAll(".chip").forEach(chip => {
            chip.classList.toggle(
                "active",
                chip.dataset.category === activeCategory
            );
        });

        // Display number of products
        resultCount.textContent =
            `${list.length} ${list.length === 1 ? "item" : "items"}`;

        // Display products
        grid.innerHTML = list.length
            ? list.map(productCard).join("")
            : `<p class="no-results">No products match your search.</p>`;
    }

    // Category button clicks
    filters.addEventListener("click", event => {

        const chip = event.target.closest("[data-category]");

        if (!chip) return;

        activeCategory = chip.dataset.category;

        const url = new URL(location);

        if (activeCategory === "All") {
            url.searchParams.delete("category");
        } else {
            url.searchParams.set("category", activeCategory);
        }

        history.replaceState(null, "", url);

        render();
    });

    // Search and sorting
    search.addEventListener("input", render);
    sort.addEventListener("change", render);

    render();

});