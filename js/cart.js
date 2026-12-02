const CART_KEY = "desserts-by-nancy-cart";

const Cart = {
    items() {
        try {
            return JSON.parse(localStorage.getItem(CART_KEY)) || {};
        } catch {
            return {};
        }
    },

    save(items) {
        localStorage.setItem(CART_KEY, JSON.stringify(items));
        renderCart();
    },

    add(id) {
        const items = this.items();
        items[id] = (items[id] || 0) + 1;
        this.save(items);
    },

    setQty(id, qty) {
        const items = this.items();

        if (qty <= 0) {
            delete items[id];
        } else {
            items[id] = qty;
        }

        this.save(items);
    },

    count() {
        return Object.values(this.items())
            .reduce((total, quantity) => total + quantity, 0);
    }
};

function renderCart() {
    const items = Cart.items();
    const list = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");

    if (!list || !totalElement) return;

    const entries = Object.entries(items)
        .map(([id, qty]) => ({
            product: PRODUCTS.find(p => p.id === Number(id)),
            qty
        }))
        .filter(entry => entry.product);

    if (entries.length === 0) {
        list.innerHTML = "<p>Your cart is empty.</p>";
        totalElement.textContent = formatPrice(0);
        return;
    }

    list.innerHTML = entries.map(({ product, qty }) => `
        <div class="cart-item">
            <div class="cart-thumb">
                ${productMedia(product)}
            </div>

            <div class="cart-info">
                <strong>${product.name}</strong>
                <span>${formatPrice(product.price)}</span>
            </div>

            <div class="qty">
                <button data-qty="${product.id}" data-delta="-1">−</button>
                <span>${qty}</span>
                <button data-qty="${product.id}" data-delta="1">+</button>
            </div>
        </div>
    `).join("");

    const total = entries.reduce(
        (sum, entry) => sum + entry.product.price * entry.qty,
        0
    );

    totalElement.textContent = formatPrice(total);
}

function openCart(open) {
    document.getElementById("cart-drawer")
        .classList.toggle("active", open);

    document.getElementById("cart-overlay")
        .classList.toggle("active", open);
}

function toast(message) {
    alert(message);
}

document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");
    

    if (addButton) {
        const product = PRODUCTS.find(
            p => p.id === Number(addButton.dataset.add)
        );

        if (product) {
            Cart.add(product.id);
            toast(`${product.name} added to your cart!`);
        }

        return;
    }

    const quantityButton = event.target.closest("[data-qty]");

    if (quantityButton) {
        const id = Number(quantityButton.dataset.qty);
        const current = Cart.items()[id] || 0;

        Cart.setQty(
            id,
            current + Number(quantityButton.dataset.delta)
        );

        return;
    }

    if (event.target.closest("#open-cart")) {
        openCart(true);
    }

    if (
        event.target.closest("#close-cart") ||
        event.target.closest("#cart-overlay")
    ) {
        openCart(false);
    }

    if (event.target.closest("#checkout-btn")) {
        if (Cart.count() === 0) {
            toast("Your cart is empty!");
            return;
        }

        window.location.href = "checkout.html";
    }
});

document.addEventListener("DOMContentLoaded", renderCart);

// Mobile navigation menu
document.addEventListener("click", event => {
    if (event.target.closest("#menu-toggle")) {
        document.querySelector(".nav-links").classList.toggle("open");
    }
});