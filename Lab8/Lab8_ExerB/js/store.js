document.addEventListener("DOMContentLoaded", () => {
  // Cart state stored as an array of { name, price, qty } objects
  let cart = [];

  const cartBadge = document.getElementById("cart-badge");
  const cartItemsList = document.getElementById("cart-items-list");
  const cartTotalEl = document.getElementById("cart-total");
  const deliveryNoteEl = document.getElementById("delivery-note");
  const clearCartBtn = document.getElementById("clear-cart-btn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("toast-message");
  const cartToast = new bootstrap.Toast(toastEl, { delay: 2500 });

  // Render cart badge count, modal item list, and total price
  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartBadge.firstChild.textContent = `${totalCount} `;
    cartTotalEl.textContent = `RM ${totalPrice.toFixed(2)}`;

    if (totalPrice >= 100) {
      deliveryNoteEl.textContent = "You unlocked FREE campus delivery!";
      deliveryNoteEl.className = "small text-success fw-semibold mt-2 mb-0";
    } else if (totalPrice > 0) {
      const remaining = (100 - totalPrice).toFixed(2);
      deliveryNoteEl.textContent = `Add RM ${remaining} more for free campus delivery.`;
      deliveryNoteEl.className = "small text-muted mt-2 mb-0";
    } else {
      deliveryNoteEl.textContent = "Add RM 100.00 or more for free campus delivery.";
      deliveryNoteEl.className = "small text-muted mt-2 mb-0";
    }

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
      return;
    }

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <span class="fw-semibold">${item.name}</span>
            <small class="text-muted d-block">RM ${item.price.toFixed(2)} &times; ${item.qty}</small>
          </div>
          <span class="fw-bold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");
  }

  // Attach click handlers to all "Add to Cart" buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = parseFloat(button.dataset.price);

      const existingItem = cart.find((item) => item.name === name);
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCartUI();

      // Show confirmation toast
      toastMessageEl.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to your cart.`;
      cartToast.show();
    });
  });

  // Clear cart button inside modal
  clearCartBtn.addEventListener("click", () => {
    cart = [];
    updateCartUI();
  });

  // Update active class on navbar links when clicked and close mobile collapse menu
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      if (navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
      }
    });
  });

  // Bootstrap client-side validation for Contact Us form
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.checkValidity()) {
      event.stopPropagation();
      contactForm.classList.add("was-validated");
      return;
    }

    contactAlert.classList.remove("d-none");
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });
});