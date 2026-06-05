const photos = [
  {
    src: "фотографии/photo_2026-06-05_13-23-40 (2).jpg",
    alt: "Арочные зеленые беседки и розы на территории",
  },
  {
    src: "фотографии/photo_2026-06-05_13-23-38.jpg",
    alt: "Корпус пансионата с балконами",
  },
  {
    src: "фотографии/photo_2026-06-05_13-23-40.jpg",
    alt: "Зеленый двор с дорожками и декоративным водоемом",
  },
  {
    src: "фотографии/photo_2026-06-05_13-23-41 (2).jpg",
    alt: "Дорожка от пансионата в сторону моря",
  },
  {
    src: "фотографии/photo_2026-06-05_13-23-41.jpg",
    alt: "Море и песчаный берег на закате",
  },
];

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");
const prevButton = lightbox.querySelector(".prev");
const nextButton = lightbox.querySelector(".next");
const galleryButtons = document.querySelectorAll("[data-gallery-index]");
let activeIndex = 0;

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
