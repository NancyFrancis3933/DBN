document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("checkout-form");

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();

        const cart = JSON.parse(
            localStorage.getItem("desserts-by-nancy-cart")
        ) || {};

        if (Object.keys(cart).length === 0) {
            alert("Your cart is empty!");
            return;
        }

        let message = `Hello Desserts By Nancy!

Customer Details:
Name: ${name}
Phone: ${phone}
Delivery Address: ${address}

Order Details:
`;

        let total = 0;

        Object.entries(cart).forEach(([id, quantity]) => {
            const product = PRODUCTS.find(p => p.id === Number(id));

            if (product) {
                const subtotal = product.price * quantity;
                total += subtotal;

                message += `
${product.name} x ${quantity} = GH₵${subtotal.toFixed(2)}`;
            }
        });

        message += `

Total: GH₵${total.toFixed(2)}`;

        const whatsappNumber = "233206210289";

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");
    });

});