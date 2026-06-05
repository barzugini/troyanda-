const photos = [
  {
    src: "photos/photo_2026-06-05_13-23-40 (2).jpg",
    alt: "Арочные зеленые беседки и розы на территории",
  },
  {
    src: "photos/photo_2026-06-05_13-23-38.jpg",
    alt: "Корпус пансионата с балконами",
  },
  {
    src: "photos/photo_2026-06-05_13-23-40.jpg",
    alt: "Зеленый двор с дорожками и декоративным водоемом",
  },
  {
    src: "photos/photo_2026-06-05_13-23-41 (2).jpg",
    alt: "Дорожка от пансионата в сторону моря",
  },
  {
    src: "photos/photo_2026-06-05_13-23-41.jpg",
    alt: "Море и песчаный берег на закате",
  },
];

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");
const prevButton = lightbox.querySelector(".prev");
const nextButton = lightbox.querySelector(".next");
const galleryButtons = document.querySelectorAll("[data-gallery-index]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let activeIndex = 0;

if (!prefersReducedMotion) {
  document.body.classList.add("motion-ready");
}

function showPhoto(index) {
  activeIndex = (index + photos.length) % photos.length;
  const photo = photos[activeIndex];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
}

function openLightbox(index) {
  showPhoto(index);
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openLightbox(Number(button.dataset.galleryIndex));
  });
});

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => showPhoto(activeIndex - 1));
nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showPhoto(activeIndex - 1);
  }

  if (event.key === "ArrowRight") {
    showPhoto(activeIndex + 1);
  }
});

if (!prefersReducedMotion) {
  const revealItems = document.querySelectorAll(".reveal");
  function revealPassedItems() {
    const triggerPoint = window.innerHeight * 0.9;

    revealItems.forEach((item) => {
      if (item.classList.contains("is-visible")) {
        return;
      }

      if (item.getBoundingClientRect().top < triggerPoint) {
        item.classList.add("is-visible");
      }
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -12% 0px",
      threshold: 0.12,
    },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
  revealPassedItems();
  const revealWatchdog = window.setInterval(revealPassedItems, 220);
  window.setTimeout(() => window.clearInterval(revealWatchdog), 12000);

  const parallaxItems = document.querySelectorAll(".parallax-media");
  let ticking = false;

  function updateParallax() {
    const viewportHeight = window.innerHeight;

    parallaxItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      const speed = Number(item.dataset.parallaxSpeed || 0.08);

      if (rect.bottom < 0 || rect.top > viewportHeight) {
        return;
      }

      const progress = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
      const offset = Math.max(-42, Math.min(42, progress * speed * -180));
      item.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
    });

    ticking = false;
  }

  function requestParallax() {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  updateParallax();
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("scroll", revealPassedItems, { passive: true });
  window.addEventListener("resize", requestParallax);
  window.addEventListener("resize", revealPassedItems);
}

const hero = document.querySelector(".hero");

function updateFloatingBooking() {
  const shouldShow = window.scrollY > (hero ? hero.offsetHeight * 0.72 : 420);
  document.body.classList.toggle("cta-visible", shouldShow);
}

updateFloatingBooking();
window.addEventListener("scroll", updateFloatingBooking, { passive: true });
window.addEventListener("resize", updateFloatingBooking);
