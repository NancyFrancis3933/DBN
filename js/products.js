const PRODUCTS = [
    {
        id: 1,
        name: "Caramel Cake",
        price: 120,
        category: "Cakes",
        description: "creamy vanilla and caramel cake.",
        image: "images/Cake2.jpg",
        featured: true,
        hue: 30
    },
    {
        id: 2,
        name: "Chocolate Cake",
        price: 120,
        category: "Cakes",
        description: "A rich chocolate cake made for chocolate lovers.",
        image: "images/chocolate-cake.jpg",
        featured: true,
        hue: 25
    },
    {
        id: 3,
        name: "Red Velvet Cake",
        price: 150,
        category: "Cakes",
        description: "A soft red velvet cake for special occasions.",
        image: "images/redvelvet-cake.jpg",
        featured: true,
        hue: 350
    },
    {
        id: 4,
        name: "Vanilla Cake",
        price: 110,
        category: "Cakes",
        description: "A classic vanilla cake with a lovely flavour.",
        image: "images/vanilla-cake.jpg",
        featured: true,
        hue: 45
    },
    {
        id: 5,
        name: "Cupcakes",
        price: 60,
        category: "Cupcakes",
        description: "Soft and delightful cupcakes for every occasion.",
        image: "images/cupcakes.jpg",
        featured: true,
        hue: 330
    },
    {
        id: 6,
        name: "Cookies",
        price: 30,
        category: "Cookies",
        description: "Crunchy and tasty homemade cookies.",
        image: "images/cookies.jpg",
        featured: true,
        hue: 35
    },
    {
        id: 7,
        name: "Doughnuts",
        price: 35,
        category: "Pastries",
        description: "Fresh and fluffy doughnuts.",
        image: "images/donuts.jpg",
        featured: true,
        hue: 40
    },
    {
        id: 8,
        name: "Meat Pie",
        price: 15,
        category: "Pastries",
        description: "A savoury pastry with a tasty meat filling.",
        image: "images/meat-pie.jpg",
        featured: false,
        hue: 25
    },
    {
        id: 9,
        name: "Sausage Roll",
        price: 15,
        category: "Pastries",
        description: "A golden pastry filled with sausage.",
        image: "images/sausage-roll.jpg",
        featured: false,
        hue: 20
    },
    
    {
    id: 10,
    name: "Chocolate Chip Muffins",
    price: 45,
    category: "Muffins",
    description: "Soft and fluffy muffins filled with chocolate chips.",
    image: "images/muffin.jpg",
    featured: false,
    hue: 30
},
{
    id: 11,
    name: "Banana Bread",
    price: 50,
    category: "Bread",
    description: "Moist and delicious homemade banana bread.",
    image: "images/banana-bread.jpg",
    featured: false,
    hue: 35
},
{
    id: 12,
    name: "Cinnamon Rolls",
    price: 40,
    category: "Pastries",
    description: "Soft cinnamon rolls with a sweet cinnamon filling.",
    image: "images/cinnamon-rolls.jpg",
    featured: false,
    hue: 25
},
{
    id: 13,
    name: "Brownies",
    price: 35,
    category: "Brownies",
    description: "Rich, fudgy chocolate brownies.",
    image: "images/brownie.jpg",
    featured: false,
    hue: 20
},
{
    id: 14,
    name: "Cheesecake",
    price: 80,
    category: "Cakes",
    description: "Creamy and delicious cheesecake.",
    image: "images/cheesecake.jpg",
    featured: false,
    hue: 40
}
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
    return "GH₵" + n.toFixed(2);
}

function productMedia(p) {
    if (p.image) {
        return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
    }

    return `<div class="placeholder" style="--h:${p.hue}">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
    return `
        <article class="card">
            <div class="card-media">
                ${productMedia(p)}
            </div>

            <div class="card-body">
                <p class="card-cat">${p.category}</p>
                <h3 class="card-title">${p.name}</h3>
                <p class="card-desc">${p.description}</p>

                <div class="card-foot">
                    <span class="price">${formatPrice(p.price)}</span>
                    <button class="btn btn-small" data-add="${p.id}">
                        Add to cart
                    </button>
                </div>
            </div>
        </article>
    `;
}