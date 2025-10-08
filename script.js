let slides = document.querySelectorAll(".expertise-slide");
let current = 0;
let interval;
const slideDuration = 6000; // 6 seconds per slide

// Show a specific slide
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.display = "none";
    slide.classList.remove("active");
  });

  slides[index].style.display = "flex"; // Keep layout intact
  setTimeout(() => {
    slides[index].classList.add("active"); // trigger fade-in
  }, 50);

  current = index;
}

// Move forward/backward
function moveSlide(direction) {
  let newIndex = (current + direction + slides.length) % slides.length;
  showSlide(newIndex);
  resetAutoplay(); // restart timer when arrows clicked
}

// Auto-play setup
function startAutoplay() {
  interval = setInterval(() => {
    let newIndex = (current + 1) % slides.length;
    showSlide(newIndex);
  }, slideDuration);
}

// Restart autoplay when user clicks arrows
function resetAutoplay() {
  clearInterval(interval);
  startAutoplay();
}

// Initialize
showSlide(current);
startAutoplay();

// Attach arrows
document.querySelector(".next").addEventListener("click", () => moveSlide(1));
document.querySelector(".prev").addEventListener("click", () => moveSlide(-1));

// Smooth scroll animation for project cards
const projectCards = document.querySelectorAll('.project-card');

function revealProjects() {
  const triggerBottom = window.innerHeight * 0.85;

  projectCards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < triggerBottom) {
      card.classList.add('show');
    }
  });
}

window.addEventListener('scroll', revealProjects);
window.addEventListener('load', revealProjects);

