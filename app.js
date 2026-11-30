
import { db, auth } from "./firebase-config.js";

import {
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

console.log("APNI CHOICE STORE Firebase connected!");

const products = [
  { id: 1, name: "Classic Oversized T-Shirt", price: 499, category: "Men", icon: "👕" },
  { id: 2, name: "Premium Casual Shirt", price: 799, category: "Men", icon: "👔" },
  { id: 3, name: "Women's Elegant Kurti", price: 699, category: "Women", icon: "👗" },
  { id: 4, name: "Stylish Handbag", price: 999, category: "Women", icon: "👜" },
  { id: 5, name: "Daily Wear Sneakers", price: 1199, category: "Men", icon: "👟" },
  { id: 6, name: "Beauty Makeup Kit", price: 599, category: "Beauty", icon: "💄" },
  { id: 7, name: "Premium Skincare Set", price: 899, category: "Beauty", icon: "🧴" },
  { id: 8, name: "Women's Stylish Top", price: 549, category: "Women", icon: "👚" }
];

let cart = JSON.parse(localStorage.getItem("apniChoiceCart")) || [];
let activeCategory = "All";

const productGrid = document.querySelector(".product-grid");
const searchInput = document.querySelector("#searchInput");

function renderProducts() {
  if (!productGrid) return;

  const search = searchInput
    ? searchInput.value.toLowerCase()
    : "";

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filtered.map(product => `
    <div class="product-card">
      <div class="product-image">${product.icon}</div>
      <div class="product-info">
        <small>${product.category.toUpperCase()}</small>
        <h3>${product.name}</h3>
        <strong>₹${product.price}</strong>
        <button class="add-btn" onclick="addToCart(${product.id})">
          ADD TO CART
        </button>
      </div>
    </div>
  `).join("");

  if (filtered.length === 0) {
    productGrid.innerHTML = "<p>No products found.</p>";
  }
}

function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  alert("Product added to cart!");
}

function saveCart() {
  localStorage.setItem(
    "apniChoiceCart",
    JSON.stringify(cart)
  );

  renderCart();
}

function renderCart() {
  const cartContent = document.querySelector("#cartItems");
  const cartCount = document.querySelector("#cartCount");

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (cartCount) {
    cartCount.textContent = totalItems;
  }

  if (cartContent) {
    cartContent.innerHTML = cart.map(item => `
      <div class="cart-item">
        <p>${item.name}</p>
        <p>₹${item.price} × ${item.quantity}</p>
        <button onclick="changeQuantity(${item.id}, -1)">−</button>
        <button onclick="changeQuantity(${item.id}, 1)">+</button>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
      <hr>
    `).join("");

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    cartContent.innerHTML += `<h3>Total: ₹${total}</h3>`;
  }
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

// Make functions available to HTML buttons
window.addToCart = addToCart;
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;

// Category filters
document.querySelectorAll(".filters button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory =
      button.dataset.category || button.textContent.trim();

    renderProducts();
  });
});

// Search
if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

// Cart panel
const cartPanel = document.querySelector(".cart-panel");

document.querySelectorAll("#cartBtn, .cart-button").forEach(button => {
  button.addEventListener("click", () => {
    if (cartPanel) cartPanel.classList.add("open");
  });
});

const closeCart = document.querySelector("#closeCart");

if (closeCart) {
  closeCart.addEventListener("click", () => {
    if (cartPanel) cartPanel.classList.remove("open");
  });
}

// Checkout
const checkoutBtn = document.querySelector("#checkoutBtn");

if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert(
      "Your cart is ready! Online checkout will be connected in the next step."
    );
  });
}

renderProducts();
renderCart();

