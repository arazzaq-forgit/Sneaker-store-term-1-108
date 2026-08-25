// shared cart functions, used by products.html, cart.html and payment.html
// cart data is kept in localStorage so it stays the same when you move
// between pages (since these are separate html files, not one app)

function getCart() {
  const data = localStorage.getItem("cart");
  return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(shoe) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === shoe.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...shoe, qty: 1 });
  }

  saveCart(cart);
  updateCartCount();
}

function removeOneFromCart(id) {
  const cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  if (item.qty === 1) {
    saveCart(cart.filter((i) => i.id !== id));
  } else {
    item.qty -= 1;
    saveCart(cart);
  }
  updateCartCount();
}

function removeAllFromCart(id) {
  const cart = getCart().filter((i) => i.id !== id);
  saveCart(cart);
  updateCartCount();
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// updates the little number badge next to the Cart link in the nav,
// every page includes an element with id="cart-count" for this
function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (el) {
    el.textContent = getCartCount();
  }
}

document.addEventListener("DOMContentLoaded", updateCartCount);
