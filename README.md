# Sneaker Selling Store - Term Work 1

A 4 page sneaker store website built with plain HTML, CSS and JavaScript
(no frameworks, no build tools).

## Pages
- index.html - landing page with hero section
- products.html - product grid, click Add to Cart to add a shoe
- cart.html - view/edit cart, change quantities, remove items
- payment.html - payment form with validation, shows order summary

## How the cart works
Since these are separate html files (not a single-page app), the cart
needs to persist across page loads. cart.js stores the cart in the
browser's localStorage, and every page includes cart.js so they all
read/write the same cart data. That's how the item count in the nav bar
and the cart page stay in sync as you move between pages.

## Payment form validation
- Full name: at least 2 characters
- Address: at least 5 characters
- Card number: must be exactly 16 digits (spaces get auto-added as you type)
- Expiry: MM/YY format, month must be 01-12
- CVV: exactly 3 digits
Invalid fields get a red border and an error message under them when you
try to submit. On success the cart clears and a confirmation message shows.

## How to run
Just open index.html in a browser, or serve the folder with any static
file server (e.g. `python3 -m http.server` from inside this folder).
No install/build step needed.
