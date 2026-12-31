// ===== Product data =====
// "drawing" is a small SVG picture, so no image files are needed
const products = [
  { id: 1, name: "Headphones", price: 1500, drawing: '<path d="M60 95V75a40 40 0 0 1 80 0v20" fill="none" stroke="#374151" stroke-width="10"/><rect x="50" y="85" width="24" height="40" rx="8" fill="#ea580c"/><rect x="126" y="85" width="24" height="40" rx="8" fill="#ea580c"/>' },
  { id: 2, name: "Keyboard", price: 1200, drawing: '<rect x="30" y="50" width="140" height="60" rx="8" fill="#374151"/><path d="M42 66h116M42 80h116" stroke="#fff" stroke-width="8" stroke-dasharray="10 6"/><rect x="65" y="91" width="70" height="8" fill="#fff"/>' },
  { id: 3, name: "Mouse", price: 600, drawing: '<rect x="72" y="35" width="56" height="85" rx="28" fill="#374151"/><path d="M100 35v35M72 70h56" stroke="#fff" stroke-width="3"/><rect x="96" y="47" width="8" height="16" rx="4" fill="#ea580c"/>' },
  { id: 4, name: "Backpack", price: 1800, drawing: '<path d="M82 45V35a18 18 0 0 1 36 0v10" fill="none" stroke="#374151" stroke-width="7"/><rect x="60" y="42" width="80" height="90" rx="22" fill="#2563eb"/><rect x="72" y="85" width="56" height="35" rx="8" fill="#93c5fd"/>' },
  { id: 5, name: "Smart Watch", price: 2500, drawing: '<rect x="82" y="20" width="36" height="110" rx="8" fill="#9ca3af"/><rect x="68" y="45" width="64" height="60" rx="16" fill="#374151"/><path d="M100 60v17h14" fill="none" stroke="#fff" stroke-width="5"/>' },
  { id: 6, name: "USB Cable", price: 250, drawing: '<path d="M55 60c0 80 90 80 90 20" fill="none" stroke="#374151" stroke-width="8"/><rect x="43" y="30" width="24" height="34" rx="4" fill="#ea580c"/><rect x="133" y="50" width="24" height="34" rx="4" fill="#ea580c"/>' },
];

const STORAGE_KEY = "shoppingCart";
const MAX_QUANTITY = 99;

const productGrid = document.querySelector("#productGrid");
const cartList = document.querySelector("#cartList");
const emptyCart = document.querySelector("#emptyCart");
const message = document.querySelector("#message");

// Cart items look like this: { id: 1, quantity: 2 }
let cart = loadCart();

// ===== LocalStorage =====
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    // Ignore anything that is not a real product with a sensible quantity
    return saved.filter((item) =>
      findProduct(item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 && item.quantity <= MAX_QUANTITY
    );
  } catch (error) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Could not save the cart:", error);
  }
}

// ===== Helpers =====
function findProduct(id) {
  return products.find((product) => product.id === id);
}

function formatPrice(amount) {
  return `৳${amount.toLocaleString("en-IN")}`;
}

function getImageSource(drawing) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150"><rect width="200" height="150" fill="#f3f4f6"/>${drawing}</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

// ===== Cart actions =====
function addToCart(id) {
  const item = cart.find((cartItem) => cartItem.id === id);
  const name = findProduct(id).name;

  if (!item) {
    cart.push({ id, quantity: 1 });
  } else if (item.quantity < MAX_QUANTITY) {
    item.quantity++; // no duplicate entry, just one more
  } else {
    message.textContent = `You can add at most ${MAX_QUANTITY} of one item.`;
    return;
  }

  updateCart();
  message.textContent = `${name} added to cart.`;
}

// change is +1 or -1
function updateQuantity(id, change) {
  cart = cart.map((item) => {
    if (item.id !== id) return item;
    const quantity = Math.min(MAX_QUANTITY, Math.max(1, item.quantity + change));
    return { ...item, quantity };
  });
  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCart();
  message.textContent = `${findProduct(id).name} removed.`;
}

// ===== Display =====
function displayProducts() {
  productGrid.innerHTML = products.map((product) => `
    <article class="product">
      <img src="${getImageSource(product.drawing)}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">${formatPrice(product.price)}</p>
      <button type="button" class="add-btn" data-id="${product.id}">Add to Cart</button>
    </article>
  `).join("");
}

function displayCart() {
  cartList.innerHTML = cart.map((item) => {
    const product = findProduct(item.id);
    return `
      <li class="cart-item">
        <div class="row">
          <strong>${product.name}</strong>
          <button type="button" class="remove-btn" data-action="remove" data-id="${item.id}">Remove</button>
        </div>
        <p class="unit-price">Unit price: ${formatPrice(product.price)}</p>
        <div class="row">
          <div class="quantity">
            <button type="button" data-action="decrease" data-id="${item.id}"
              aria-label="Decrease ${product.name}" ${item.quantity === 1 ? "disabled" : ""}>−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-id="${item.id}"
              aria-label="Increase ${product.name}" ${item.quantity === MAX_QUANTITY ? "disabled" : ""}>+</button>
          </div>
          <span>Subtotal: ${formatPrice(product.price * item.quantity)}</span>
        </div>
      </li>`;
  }).join("");

  emptyCart.hidden = cart.length > 0;
}

function updateSummary() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);

  document.querySelector("#cartCount").textContent = totalItems;
  document.querySelector("#totalItems").textContent = totalItems;
  document.querySelector("#subtotal").textContent = formatPrice(subtotal);
  // No tax or delivery fee in this project, so the total equals the subtotal
  document.querySelector("#totalPrice").textContent = formatPrice(subtotal);
}

function updateCart() {
  saveCart();
  displayCart();
  updateSummary();
}

// ===== Events =====
// One listener on the parent handles all the buttons inside it
productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-btn");
  if (button) addToCart(Number(button.dataset.id));
});

cartList.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;

  const { action } = button.dataset;
  const id = Number(button.dataset.id);

  if (action === "remove") {
    removeFromCart(id);
    return;
  }

  message.textContent = "";
  updateQuantity(id, action === "increase" ? 1 : -1);

  // The list was redrawn, so put keyboard focus back on the same button
  cartList.querySelector(`[data-action="${action}"][data-id="${id}"]`).focus();
});

displayProducts();
displayCart();
updateSummary();
