const slides = document.querySelector('.slides');
const bars = document.querySelectorAll('.bar');
const fills = document.querySelectorAll('.bar-fill');
const totalSlides = bars.length;
let currentIndex = 0;
let intervalTime = 3000;
let slideInterval;

function goToSlide(index) {
  slides.style.transform = `translateX(-${index * 100}%)`;

  // Reset all bars
  fills.forEach(fill => {
    fill.classList.remove('animate');
    fill.style.width = '0%';
  });

  bars.forEach(bar => {
    bar.classList.remove('active');
  });

  // Activate current
  fills[index].classList.add('animate');
  bars[index].classList.add('active');

  currentIndex = index;
}


function nextSlide() {
    const nextIndex = (currentIndex + 1) % totalSlides;
    goToSlide(nextIndex);
}

function startAutoSlide() {
    slideInterval = setInterval(nextSlide, intervalTime);
    fills[currentIndex].classList.add('animate');
}

function stopAutoSlide() {
    clearInterval(slideInterval);
}

bars.forEach(bar => {
    bar.addEventListener('click', () => {
        stopAutoSlide();
        goToSlide(parseInt(bar.dataset.slide));
        startAutoSlide();
    });
});

// Start the carousel
startAutoSlide();