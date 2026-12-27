document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Smooth Scrolling & Closing Mobile Menu After Tap
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const navbarCollapse = document.getElementById("mainNav");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          event.preventDefault();
          targetSection.scrollIntoView({ behavior: "smooth" });
        }
      }

      // Close mobile navbar if expanded
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(navbarCollapse)?.hide();
      }
    });
  });

  // 3. Highlight Active Nav Link on Scroll
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // 4. Pre-select Room in Form when clicking "Book" on a Room Card
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.dataset.room;
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // 5. Claim Offer Modal Action -> Pre-fill Promo Code in Special Request
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const specialRequest = document.getElementById("specialRequest");
  const offerModalEl = document.getElementById("offerModal");

  if (claimOfferBtn) {
    claimOfferBtn.addEventListener("click", () => {
      if (roomSelect) roomSelect.value = "Sea View Deluxe";
      if (specialRequest) specialRequest.value = "Promo Code: SUNRISE20 (20% weekday discount)";
      bootstrap.Modal.getInstance(offerModalEl)?.hide();
    });
  }

  // 6. Bootstrap 5 Client-Side Form Validation
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!bookingForm.checkValidity()) {
        event.stopPropagation();
        bookingForm.classList.add("was-validated");
        successAlert.classList.add("d-none");
        return;
      }

      successAlert.classList.remove("d-none");
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    });
  }
});