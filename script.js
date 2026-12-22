"use strict";

/* ===== Data: [photo id, title, category, description, alt text] ===== */
const photos = [
  ["./images/my-photo.png", "James", "People", "Portrait of James in natural light.", "Portrait of James"],
  ["./images/Night%20Rides/WhatsApp%20Image%202026-12-21%20at%2012.27.55.jpeg", "Night Rides", "People", "James beside his motorcycle on a city street.", "James seated on his motorcycle on a city street"],
].map(([id, title, category, description, alt]) => ({ id, title, category, description, alt }));

const FILTERS = ["All", "People", "Favourites"];
const FALLBACK = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><rect width="100%" height="100%" fill="#1b1d20"/><text x="50%" y="50%" fill="#a2a5a8" font-size="36" text-anchor="middle">Image unavailable</text></svg>');
const STORAGE_KEY = "frame-favourites";

const $ = (id) => document.getElementById(id);
const imageUrl = (id, width) => id.includes(".")
  ? id /* local file or full link */
  : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

/* ===== Favourites (storage may be blocked, so guard it) ===== */
function loadFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return new Set(Array.isArray(saved) ? saved : []);
  } catch { return new Set(); }
}
function saveFavourites() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...favourites])); } catch { /* keep in memory */ }
}

const favourites = loadFavourites();
let activeFilter = "All";
let visiblePhotos = photos;
let current = 0;

/* Sets an image source and swaps in the fallback if it fails */
function setImage(img, src, done) {
  img.onload = done;
  img.onerror = () => { img.onerror = null; img.src = FALLBACK; };
  img.src = src;
}

/* ===== Gallery ===== */
const observer = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
});

function updateFavButton(button, photo) {
  const saved = favourites.has(photo.id);
  button.textContent = saved ? "♥" : "♡";
  button.setAttribute("aria-pressed", saved);
  button.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${photo.title} ${saved ? "from" : "to"} favourites`);
}

function createCard(photo) {
  const card = document.createElement("article");
  card.className = "card loading";
  card.innerHTML = `
    <button class="open" type="button">
      <img alt="${photo.alt}" loading="lazy">
      <span class="caption"><strong>${photo.title}</strong><span>${photo.category}</span></span>
    </button>
    <button class="fav" type="button"></button>`;

  setImage(card.querySelector("img"), imageUrl(photo.id, 700), () => card.classList.remove("loading"));

  const fav = card.querySelector(".fav");
  updateFavButton(fav, photo);
  fav.addEventListener("click", () => {
    const isNewLike = !favourites.has(photo.id);
    isNewLike ? favourites.add(photo.id) : favourites.delete(photo.id);
    saveFavourites();
    updateFavButton(fav, photo);
    const notice = $("likeNotice");
    notice.hidden = false;
    notice.textContent = isNewLike
      ? `${photo.title} added to your Favourites on this device.`
      : `${photo.title} removed from your Favourites on this device.`;
    if (activeFilter === "Favourites") {
      applyFilters();
      if (card.hidden) $("filters").querySelector('[aria-pressed="true"]').focus();
    }
  });
  card.querySelector(".open").addEventListener("click", () => openLightbox(photo));

  observer ? observer.observe(card) : card.classList.add("visible");
  photo.card = card;
  return card;
}

/* ===== Filter and search work together ===== */
function applyFilters() {
  const query = $("search").value.trim().toLowerCase();
  visiblePhotos = photos.filter((p) => {
    const inFilter = activeFilter === "All" || (activeFilter === "Favourites" ? favourites.has(p.id) : p.category === activeFilter);
    const inSearch = `${p.title} ${p.category}`.toLowerCase().includes(query);
    return inFilter && inSearch;
  });
  photos.forEach((p) => { p.card.hidden = !visiblePhotos.includes(p); });
  $("empty").hidden = visiblePhotos.length > 0;
  $("emptyText").textContent = activeFilter === "Favourites" && favourites.size === 0
    ? "No favourites yet. Tap the heart on a photograph to save it."
    : "No photographs match. Try another word or category.";
  $("galleryCount").textContent = `${String(visiblePhotos.length).padStart(2, "0")} ${visiblePhotos.length === 1 ? "photograph" : "photographs"}`;
  $("status").textContent = `${visiblePhotos.length} photographs shown`;
}

function setFilter(name) {
  activeFilter = name;
  [...$("filters").children].forEach((b) => b.setAttribute("aria-pressed", b.textContent === name));
  photos.forEach((p) => p.card.classList.remove("visible"));
  applyFilters();
  /* Next frames: fade the matching cards back in */
  requestAnimationFrame(() => requestAnimationFrame(() => {
    visiblePhotos.forEach((p) => p.card.classList.add("visible"));
  }));
}

/* ===== Lightbox ===== */
const lightbox = $("lightbox");

function showPhoto(index) {
  const total = visiblePhotos.length;
  current = (index + total) % total; /* wraps at both ends */
  const photo = visiblePhotos[current];
  $("lbImg").alt = photo.alt;
  setImage($("lbImg"), imageUrl(photo.id, 1600));
  $("lbTitle").textContent = photo.title;
  $("lbDesc").textContent = photo.description;
  $("lbCat").textContent = photo.category;
  $("lbCount").textContent = `${current + 1} of ${total}`;
}

function openLightbox(photo) {
  showPhoto(visiblePhotos.indexOf(photo));
  lightbox.showModal(); /* traps focus and closes on Escape */
  document.body.classList.add("locked");
}

$("lbClose").addEventListener("click", () => lightbox.close());
$("lbPrev").addEventListener("click", () => showPhoto(current - 1));
$("lbNext").addEventListener("click", () => showPhoto(current + 1));
lightbox.addEventListener("close", () => document.body.classList.remove("locked"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.tagName === "FIGURE") lightbox.close();
});
lightbox.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    e.preventDefault();
    lightbox.close();
    return;
  }
  if (e.key === "ArrowRight") showPhoto(current + 1);
  if (e.key === "ArrowLeft") showPhoto(current - 1);
});

/* ===== Mobile menu ===== */
function setMenu(open) {
  $("nav").classList.toggle("open-menu", open);
  $("menuBtn").setAttribute("aria-expanded", open);
  $("menuBtn").textContent = open ? "Close" : "Menu";
}
$("menuBtn").addEventListener("click", () => setMenu(!$("nav").classList.contains("open-menu")));
$("nav").addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });

/* ===== Start ===== */
$("grid").append(...photos.map(createCard));
$("filters").append(...FILTERS.map((name) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = name;
  button.setAttribute("aria-pressed", name === activeFilter);
  button.addEventListener("click", () => setFilter(name));
  return button;
}));
applyFilters();
$("search").addEventListener("input", applyFilters);
$("resetBtn").addEventListener("click", () => { $("search").value = ""; setFilter("All"); });
$("year").textContent = new Date().getFullYear();
