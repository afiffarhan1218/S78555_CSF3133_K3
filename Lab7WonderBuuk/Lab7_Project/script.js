// --- 4. Automatic Slideshow ---
let slideIndex = 0;

function runSlideshow() {
  const slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  if (slides.length > 0) {
    slides[slideIndex - 1].style.display = "block";
  }

  setTimeout(runSlideshow, 3500); // Transition every 3.5 seconds
}

runSlideshow();

// --- 6. Interactive Progress Bar ---
let guideProgress = 50;
const boostBtn = document.getElementById("boost-btn");
const guideBar = document.getElementById("guide-bar");
const guidePercent = document.getElementById("guide-percent");

boostBtn.addEventListener("click", function () {
  if (guideProgress < 100) {
    guideProgress += 10;
    guideBar.style.width = guideProgress + "%";
    guidePercent.textContent = guideProgress + "%";
  }
  if (guideProgress === 100) {
    boostBtn.textContent = "All 2026 Guides Completed!";
    boostBtn.disabled = true;
  }
});

// --- 7. Collapsible FAQ Sections ---
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (button) {
  button.addEventListener("click", function () {
    this.classList.toggle("active");
    const content = this.nextElementSibling;
    if (content.style.display === "block") {
      content.style.display = "none";
    } else {
      content.style.display = "block";
    }
  });
});

// --- 2. Sign-Up Form Submission Feedback ---
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("username").value;
  alert("Welcome to Terengganu Horizon, " + name + "! Your account has been created.");
  signupForm.reset();
});