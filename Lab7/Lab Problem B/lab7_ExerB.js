// Form completion progress bar calculation (25% per filled field out of 4 fields)
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress-bar");
const progressText = document.getElementById("form-progress-text");
const membershipForm = document.getElementById("membership-form");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";

  if (percentage === 100) {
    progressText.textContent = "100% — Ready to submit!";
  } else {
    progressText.textContent = percentage + "% completed";
  }
}

// Listen to both input and change events so typing, clearing, and selecting update live
trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle form submission confirmation
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for joining KampusFit Club!");
  membershipForm.reset();
  updateFormProgress();
});

// Initialize progress indicator on page load
updateFormProgress();