let slideIndex = 0;
let slides = document.getElementsByClassName("slide");
let slideInterval;

function showSlide(index) {
  // Ajusta índice para circular
  if (index >= slides.length) slideIndex = 0;
  else if (index < 0) slideIndex = slides.length - 1;
  else slideIndex = index;

  // Esconde todos os slides
  for (let slide of slides) {
    slide.style.display = "none";
  }
  // Mostra o slide atual
  slides[slideIndex].style.display = "block";
}

function nextSlide() {
  showSlide(slideIndex + 1);
}

function prevSlide() {
  showSlide(slideIndex - 1);
}

function startSlideShow() {
  slideInterval = setInterval(nextSlide, 6000);
}

function resetSlideShow() {
  clearInterval(slideInterval);
  startSlideShow();
}

// Inicializa
showSlide(slideIndex);
startSlideShow();

// Funções que você chama nas setas:
function changeSlide(n) {
  if (n === 1) {
    nextSlide();
  } else if (n === -1) {
    prevSlide();
  }
  resetSlideShow();  // reinicia o timer ao clicar nas setas
}