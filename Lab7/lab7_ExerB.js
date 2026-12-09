// Select all 4 required form fields, progress bar, status text, and form
const fields = document.querySelectorAll(".tracked-field");
const progressBar = document.getElementById("form-progress");
const progressStatus = document.getElementById("progress-status");
const form = document.getElementById("membership-form");

// Calculate and update progress bar (25% per completed field)
function updateFormProgress() {
  let filledCount = 0;

  fields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    progressStatus.textContent = "Ready to submit!";
    progressStatus.style.color = "#16a34a";
  } else {
    progressStatus.textContent = "Complete all 4 fields to submit";
    progressStatus.style.color = "#374151";
  }
}

// Listen for typing ('input') and dropdown selection ('change') on all fields
fields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Confirmation feedback upon form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit! Your membership registration has been received.");
  form.reset();
  updateFormProgress();
});