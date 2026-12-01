document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initSliders();
  initRepoFilters();
  initLightbox();
});

/* --- Scroll Animations --- */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".scroll-reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "80px 0px 80px 0px",
    }
  );

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      el.classList.add("visible");
    } else {
      observer.observe(el);
    }
  });
}

/* --- Slider / Carousel Logic --- */
const sliderState = {};

function initSliders() {
  const sliders = document.querySelectorAll("[data-slider]");
  sliders.forEach((slider) => {
    const id = slider.id;
    if (!id) return;
    showSlide(1, id);

    const prevBtn = slider.querySelector("[data-slider-prev]");
    const nextBtn = slider.querySelector("[data-slider-next]");
    const dots = slider.querySelectorAll("[data-slider-dot]");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => changeSlide(-1, id));
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => changeSlide(1, id));
    }
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const index = Number(dot.dataset.slideIndex);
        if (!Number.isNaN(index)) {
          showSlide(index, id);
        }
      });
    });

    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        changeSlide(-1, id);
      } else if (event.key === "ArrowRight") {
        changeSlide(1, id);
      }
    });
  });
}

function changeSlide(direction, sliderId) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;

  const slides = slider.getElementsByClassName("slide");
  if (slides.length <= 1) return;

  const current = sliderState[sliderId] || 1;
  let next = current + direction;
  if (next > slides.length) next = 1;
  if (next < 1) next = slides.length;

  showSlide(next, sliderId);
}

function showSlide(n, sliderId) {
  const slider = document.getElementById(sliderId);
  if (!slider) return;

  const slides = slider.getElementsByClassName("slide");
  const dots = slider.getElementsByClassName("dot");
  if (!slides.length) return;

  if (n > slides.length) n = 1;
  if (n < 1) n = slides.length;

  sliderState[sliderId] = n;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
    dots[i].setAttribute("aria-selected", "false");
  }

  slides[n - 1].style.display = "block";
  if (dots.length > 0 && dots[n - 1]) {
    dots[n - 1].classList.add("active");
    dots[n - 1].setAttribute("aria-selected", "true");
  }
}

/* --- Open-Source Category Filters --- */
function initRepoFilters() {
  const buttons = document.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll("#ossGrid .oss-card");
  if (!buttons.length || !cards.length) return;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      buttons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      cards.forEach((card) => {
        const matches =
          selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("visible");
        }
      });
    });
  });
}

/* --- Lightbox for Project Figures --- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = document.getElementById("lightboxClose");
  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  let lastTrigger = null;

  function openLightbox(img) {
    lastTrigger = document.activeElement;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.dataset.lightboxCaption || img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll(".slide img").forEach((img) => {
    img.addEventListener("click", () => openLightbox(img));
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}
