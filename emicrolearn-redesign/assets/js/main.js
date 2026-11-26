document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Menu Toggle
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // 2. Hero Slider (Supports both LTR & RTL)
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".slider-dot");
  const prevBtn = document.getElementById("slider-prev");
  const nextBtn = document.getElementById("slider-next");
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.remove("hidden", "opacity-0");
        slide.classList.add("block", "opacity-100");
      } else {
        slide.classList.add("hidden", "opacity-0");
        slide.classList.remove("block", "opacity-100");
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.classList.add("bg-[#E953A0]", "w-8");
        dot.classList.remove("bg-white/50", "w-2.5");
      } else {
        dot.classList.remove("bg-[#E953A0]", "w-8");
        dot.classList.add("bg-white/50", "w-2.5");
      }
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }
  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000);
  }
  function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
  }

  if (slides.length > 0) {
    if (nextBtn)
      nextBtn.addEventListener("click", () => {
        nextSlide();
        resetAutoSlide();
      });
    if (prevBtn)
      prevBtn.addEventListener("click", () => {
        prevSlide();
        resetAutoSlide();
      });
    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        showSlide(idx);
        resetAutoSlide();
      });
    });
    showSlide(0);
    startAutoSlide();
  }
});
