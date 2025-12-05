// DARK MODE
const toggle = document.getElementById("darkModeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// SCROLL ANIMATION - Zoom-In
const animateElements = document.querySelectorAll('.animate');

function checkVisibility() {
  const triggerBottom = window.innerHeight / 5 * 4;
  animateElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if(boxTop < triggerBottom) {
      el.classList.add('visible');
    } else {
      el.classList.remove('visible');
    }
  });
}

window.addEventListener('scroll', checkVisibility);
checkVisibility();

// SLIDER - Auto-play
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");

function showSlides() {
  slides.forEach((slide, i) => slide.style.display = "none");
  slideIndex++;
  if(slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex-1].style.display = "block";
  setTimeout(showSlides, 4000); // Auto change every 4s
}

showSlides();

// PARALLAX BUBBLES
const bubbles = document.querySelectorAll('.parallax-bubble');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  bubbles.forEach((bubble, index) => {
    const speed = (index + 1) * 0.3;
    bubble.style.transform = `translateY(${scrollY * speed}px)`;
  });
});
