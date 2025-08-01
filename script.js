let cart = [];

// Select DOM elements
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartButton = document.getElementById("cart-button");
const cartModal = document.getElementById("cart-modal");
const cartItemsList = document.getElementById("cart-items-list");
const finalTotal = document.getElementById("final-total");
const closeCartButton = document.getElementById("close-cart");
const checkoutButton = document.getElementById("checkout-button");

// Add product to cart
function addToCart(productId, productName, productPrice) {
    const product = { id: productId, name: productName, price: productPrice };
    cart.push(product);
    updateCartDisplay();
}

// Update the cart display
function updateCartDisplay() {
    // Update cart count and total
    const total = cart.reduce((acc, item) => acc + item.price, 0);
    cartCount.textContent = cart.length;
    cartTotal.textContent = total.toFixed(2);

    // Update cart modal items
    cartItemsList.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
        cartItemsList.appendChild(li);
    });
    
    finalTotal.textContent = total.toFixed(2);
}

// Show cart modal
cartButton.addEventListener("click", () => {
    cartModal.style.display = 'flex';
});

// Close cart modal
closeCartButton.addEventListener("click", () => {
    cartModal.style.display = 'none';
});

// Handle checkout
checkoutButton.addEventListener("click", () => {
    alert("Checkout functionality is not implemented yet.");
});

// Add event listeners to product add-to-cart buttons
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", (event) => {
        const productElement = event.target.closest('.product');
        const productId = productElement.dataset.id;
        const productName = productElement.querySelector("h3").textContent;
        const productPrice = parseFloat(productElement.querySelector("p").textContent.replace('$', ''));
        addToCart(productId, productName, productPrice);
    });
});