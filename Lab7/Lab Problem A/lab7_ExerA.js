// Automatic slideshow logic
let slideIndex = 0;

function showSlides() {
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

  setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar, reset button, and completion state
let progress = 0;
const joinBtn = document.getElementById("Join");
const resetBtn = document.getElementById("reset-btn");
const progressBar = document.getElementById("bar");
const progressStatus = document.getElementById("progress-status");

function updateProgressDisplay() {
  progressBar.style.width = progress + "%";
  progressBar.textContent = progress + "%";

  if (progress >= 100) {
    progress = 100;
    progressBar.style.width = "100%";
    progressBar.textContent = "100%";
    progressStatus.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    progressStatus.textContent = progress + "% completed";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    updateProgressDisplay();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressDisplay();
});

// Independent FAQ accordion toggles using querySelectorAll
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = this.nextElementSibling;
    if (panel && panel.classList.contains("content")) {
      if (panel.style.display === "block") {
        panel.style.display = "none";
      } else {
        panel.style.display = "block";
      }
    }
  });
});