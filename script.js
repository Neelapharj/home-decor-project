const products = [
    {
        id: 1,
        name: "Luxury Velvet Sofa",
        category: "Sofa",
        price: 28500,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600"
    },
    {
        id: 2,
        name: "Modern L Shape Sofa",
        category: "Sofa",
        price: 42000,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600"
    },
    {
        id: 3,
        name: "Classic Fabric Sofa",
        category: "Sofa",
        price: 22500,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600"
    },
    {
        id: 4,
        name: "King Size Wooden Bed",
        category: "Bed",
        price: 45000,
        tag: "PREMIUM",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"
    },
    {
        id: 5,
        name: "Modern Platform Bed",
        category: "Bed",
        price: 36500,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600"
    },
    {
        id: 6,
        name: "Elegant Lounge Chair",
        category: "Chair",
        price: 8500,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600"
    },
    {
        id: 7,
        name: "Designer Accent Chair",
        category: "Chair",
        price: 12000,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=600"
    },
    {
        id: 8,
        name: "Premium Office Chair",
        category: "Chair",
        price: 9500,
        tag: "SALE",
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600"
    },
    {
        id: 9,
        name: "Wooden Coffee Table",
        category: "Table",
        price: 7500,
        tag: "BESTSELLER",
        image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600"
    },
    {
        id: 10,
        name: "Solid Oak Dining Table",
        category: "Table",
        price: 31000,
        tag: "PREMIUM",
        image: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600"
    },
    {
        id: 11,
        name: "Nordic Sideboard Cabinet",
        category: "Storage",
        price: 19500,
        tag: "NEW",
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600"
    },
    {
        id: 12,
        name: "Minimalist Bookcase",
        category: "Storage",
        price: 14500,
        tag: "POPULAR",
        image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600"
    }
];

const FREE_DELIVERY_THRESHOLD = 10000;
const DELIVERY_FEE = 500;

let cart = [];

function formatINR(amount) {
    return Number(amount).toLocaleString("en-IN");
}

function renderProducts(list) {
    const container = document.getElementById("products-list");
    if (!container) return;

    if (!list.length) {
        container.innerHTML = `<p class="no-products">No furniture items match your search or filter.</p>`;
        return;
    }

    container.innerHTML = list.map((product) => `
        <article class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-category">${product.category}</p>
                <div class="product-bottom">
                    <span class="product-price">₹${formatINR(product.price)}</span>
                    <button class="add-btn" type="button" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

function filterProducts() {
    const searchInput = document.getElementById("search");
    const categorySelect = document.getElementById("category-filter");
    const sortSelect = document.getElementById("sort-filter");

    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const category = categorySelect ? categorySelect.value : "All";
    const sortBy = sortSelect ? sortSelect.value : "default";

    let filtered = products.filter((item) => {
        const matchesCategory = category === "All" || item.category === category;
        const matchesQuery =
            !query ||
            item.name.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query) ||
            (item.tag && item.tag.toLowerCase().includes(query));
        return matchesCategory && matchesQuery;
    });

    if (sortBy === "low") {
        filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (sortBy === "high") {
        filtered = [...filtered].sort((a, b) => b.price - a.price);
    }

    renderProducts(filtered);
}

function filterCategory(category) {
    const categorySelect = document.getElementById("category-filter");
    if (categorySelect) {
        categorySelect.value = category;
    }
    filterProducts();

    const productsSection = document.getElementById("products");
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: "smooth" });
    }
}

function focusSearch() {
    const searchInput = document.getElementById("search");
    if (!searchInput) return;
    searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => searchInput.focus(), 250);
}

function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    const existing = cart.find((entry) => entry.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            qty: 1
        });
    }

    updateCartUI();
    openCart();
}

function updateQuantity(productId, delta) {
    const target = cart.find((item) => item.id === productId);
    if (!target) return;

    target.qty += delta;
    if (target.qty <= 0) {
        cart = cart.filter((item) => item.id !== productId);
    }

    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter((item) => item.id !== productId);
    updateCartUI();
}

function getCartTotals() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const delivery =
        subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    const total = subtotal + delivery;

    return { count, subtotal, delivery, total };
}

function updateCartUI() {
    const { count, subtotal, delivery, total } = getCartTotals();

    const navCount = document.getElementById("cart-count");
    const drawerCount = document.getElementById("drawer-count");
    const itemsContainer = document.getElementById("cart-items");
    const subtotalEl = document.getElementById("cart-subtotal");
    const deliveryEl = document.getElementById("delivery-charge");
    const totalEl = document.getElementById("cart-total");
    const checkoutTotalEl = document.getElementById("checkout-total");

    if (navCount) navCount.textContent = String(count);
    if (drawerCount) drawerCount.textContent = `(${count})`;

    if (itemsContainer) {
        if (!cart.length) {
            itemsContainer.innerHTML = `<div class="empty-cart">Your cart is currently empty.</div>`;
        } else {
            itemsContainer.innerHTML = cart.map((item) => `
                <div class="cart-item">
                    <div>
                        <h4>${item.name}</h4>
                        <p>₹${formatINR(item.price * item.qty)}</p>
                        <div class="quantity-controls">
                            <button type="button" aria-label="Decrease quantity" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span>${item.qty}</span>
                            <button type="button" aria-label="Increase quantity" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-btn" type="button" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            `).join("");
        }
    }

    if (subtotalEl) subtotalEl.textContent = formatINR(subtotal);
    if (deliveryEl) {
        deliveryEl.textContent =
            subtotal === 0 || delivery === 0 ? "FREE" : `₹${formatINR(delivery)}`;
    }
    if (totalEl) totalEl.textContent = formatINR(total);
    if (checkoutTotalEl) checkoutTotalEl.textContent = formatINR(total);
}

function openCart() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    if (drawer) drawer.classList.add("active");
    if (overlay) overlay.classList.add("active");
}

function closeCart() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    if (drawer) drawer.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
}

function openCheckout() {
    if (!cart.length) return;
    const { total } = getCartTotals();
    const checkoutTotalEl = document.getElementById("checkout-total");
    if (checkoutTotalEl) checkoutTotalEl.textContent = formatINR(total);

    closeCart();
    const modal = document.getElementById("checkout-modal");
    if (modal) modal.classList.add("active");
}

function closeCheckout() {
    const modal = document.getElementById("checkout-modal");
    if (modal) modal.classList.remove("active");
}

function finishOrder() {
    const successModal = document.getElementById("success-modal");
    if (successModal) successModal.classList.remove("active");
}

document.addEventListener("DOMContentLoaded", () => {
    renderProducts(products);
    updateCartUI();

    const checkoutForm = document.getElementById("checkout-form");
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!cart.length) return;

            const name = document.getElementById("customer-name")?.value.trim() || "Customer";
            const paymentMethod =
                document.querySelector('input[name="payment"]:checked')?.value || "UPI";
            const { total } = getCartTotals();

            cart = [];
            updateCartUI();
            closeCheckout();
            checkoutForm.reset();

            const successMsg = document.getElementById("success-message");
            if (successMsg) {
                successMsg.textContent = `Thank you, ${name}! Your demo order of ₹${formatINR(total)} via ${paymentMethod} has been placed.`;
            }

            const successModal = document.getElementById("success-modal");
            if (successModal) successModal.classList.add("active");
        });
    }
});
