const cards = Array.from(document.querySelectorAll(".gallery-card"));
const filterButtons = Array.from(document.querySelectorAll(".filter-button"));
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const closeButton = document.querySelector(".lightbox-close");
const prevButton = document.querySelector(".lightbox-nav.prev");
const nextButton = document.querySelector(".lightbox-nav.next");

let activeFilter = "all";
let activeIndex = 0;

function visibleCards() {
  return cards.filter((card) => activeFilter === "all" || card.dataset.category === activeFilter);
}

function openLightbox(index) {
  const selectedCard = cards[index];

  activeIndex = index;
  lightboxImage.src = selectedCard.querySelector("img").src;
  lightboxImage.alt = selectedCard.querySelector("img").alt;
  lightboxCaption.textContent = selectedCard.querySelector("span").textContent;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  cards[activeIndex].focus();
}

function showAdjacentImage(direction) {
  const filteredCards = visibleCards();
  const currentVisibleIndex = filteredCards.findIndex((card) => Number(card.dataset.index) === activeIndex);
  const nextVisibleIndex = (currentVisibleIndex + direction + filteredCards.length) % filteredCards.length;
  openLightbox(Number(filteredCards[nextVisibleIndex].dataset.index));
}

cards.forEach((card) => {
  card.addEventListener("click", () => {
    openLightbox(Number(card.dataset.index));
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    cards.forEach((card) => {
      const isVisible = activeFilter === "all" || card.dataset.category === activeFilter;
      card.classList.toggle("is-hidden", !isVisible);
    });
  });
});

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => showAdjacentImage(-1));
nextButton.addEventListener("click", () => showAdjacentImage(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) {
    return;
  }

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (event.key === "ArrowLeft") {
    showAdjacentImage(-1);
  }

  if (event.key === "ArrowRight") {
    showAdjacentImage(1);
  }
});
