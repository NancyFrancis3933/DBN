// Display featured products on the homepage

document.addEventListener("DOMContentLoaded", () => {

    const featuredContainer = document.getElementById("featured-products");

    if (featuredContainer) {

        const featuredProducts = PRODUCTS.filter(product => product.featured);

        featuredContainer.innerHTML = featuredProducts
            .map(product => productCard(product))
            .join("");

    }

});