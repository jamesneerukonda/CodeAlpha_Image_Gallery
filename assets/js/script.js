// ===== Photo data =====
const photos = [
  { id: "./assets/images/jxx.jpeg", height: 450, title: "Night Ride", category: "Street", description: "A quiet night ride through the city." },
  { id: "./assets/images/my-photo.png", height: 800, title: "Portrait", category: "People", description: "A personal portrait." },
  {
    id: "./assets/images/official-images/us-president-trump.jpg",
    height: 1440,
    title: "U.S. President Donald J. Trump",
    category: "Public Officials",
    description: "Official presidential portrait.",
    credit: {
      name: "Daniel Torok / U.S. Government",
      source: "https://commons.wikimedia.org/wiki/File:National_Portrait_Gallery_Portrait_of_President_Donald_J_Trump_2026_(HR).jpg",
      license: "Public domain (U.S. government work)",
      licenseUrl: "https://www.copyright.gov/title17/92chap1.html#105"
    }
  },
  {
    id: "./assets/images/official-images/india-pm-modi.jpg",
    height: 400,
    title: "India Prime Minister Narendra Modi",
    category: "Public Officials",
    description: "Official portrait of the Prime Minister of India.",
    credit: {
      name: "Prime Minister's Office, Government of India",
      source: "https://commons.wikimedia.org/wiki/File:Narendra_Modi_Portrait_2026.jpg",
      license: "Government Open Data License - India",
      licenseUrl: "https://data.gov.in/sites/default/files/Gazette_Notification_OGDL.pdf"
    }
  },
  {
    id: "./assets/images/official-images/russia-president-putin.png",
    height: 1217,
    title: "Russia President Vladimir Putin",
    category: "Public Officials",
    description: "Official photo of President Vladimir Putin.",
    credit: {
      name: "Kremlin.ru",
      source: "https://commons.wikimedia.org/wiki/File:V_Putin_2026.png",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    id: "./assets/images/official-images/eu-leadership.jpg",
    height: 854,
    title: "European Union Leadership",
    category: "Public Officials",
    description: "From left: European Council President António Costa, Chinese Premier Li Qiang, and European Commission President Ursula von der Leyen.",
    credit: {
      name: "European Union",
      source: "https://commons.wikimedia.org/wiki/File:President_Costa_and_President_Von_der_Leyen_meet_Premier_of_China_on_July_24,_2025.jpg",
      license: "European Commission reuse terms",
      licenseUrl: "https://eur-lex.europa.eu/eli/dec/2011/833/oj"
    }
  },
  {
    id: "./assets/images/official-images/australia-pm-albanese.jpg",
    height: 640,
    title: "Australia Prime Minister Anthony Albanese",
    category: "Public Officials",
    description: "Australian Prime Minister Anthony Albanese with Japanese Prime Minister Sanae Takaichi.",
    credit: {
      name: "Cabinet Public Affairs Office, Japan",
      source: "https://commons.wikimedia.org/wiki/File:Australian_Prime_Minister_Anthony_Albanese_and_Japanese_Prime_Minister_Sanae_Takaichi_shaking_hands_(01).jpg",
      license: "Public Data License / CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    id: "./assets/images/ceo-images/google-sundar-pichai.jpg",
    height: 411,
    title: "Google CEO Sundar Pichai",
    category: "Tech CEOs",
    description: "Google CEO Sundar Pichai.",
    credit: {
      name: "Maurizio Pesce",
      source: "https://commons.wikimedia.org/wiki/File:Sundar_Pichai_(cropped1).jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    }
  },
  {
    id: "./assets/images/ceo-images/nvidia-jensen-huang.jpg",
    height: 640,
    title: "NVIDIA CEO Jensen Huang",
    category: "Tech CEOs",
    description: "NVIDIA CEO Jensen Huang at Computex Taipei.",
    credit: {
      name: "NVIDIA Taiwan",
      source: "https://commons.wikimedia.org/wiki/File:Jensen_Huang_at_Computex_Taipei_20160531b.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    }
  },
  {
    id: "./assets/images/ceo-images/anthropic-dario-amodei.jpg",
    height: 640,
    title: "Anthropic CEO Dario Amodei",
    category: "Tech CEOs",
    description: "Anthropic CEO Dario Amodei at TechCrunch Disrupt.",
    credit: {
      name: "TechCrunch",
      source: "https://commons.wikimedia.org/wiki/File:Dario_Amodei_at_TechCrunch_Disrupt_2023_01.jpg",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/"
    }
  },
  {
    id: "./assets/images/ceo-images/x-elon-musk.jpg",
    height: 1280,
    title: "X owner Elon Musk",
    category: "Tech CEOs",
    description: "Elon Musk at a conference in March 2024.",
    credit: {
      name: "Wcamp9",
      source: "https://commons.wikimedia.org/wiki/File:Elon_Musk_-_March_28,_2024.jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    id: "./assets/images/suv-images/toyota-land-cruiser-250.jpg",
    height: 599,
    title: "Toyota Land Cruiser 250",
    category: "Classic SUVs",
    description: "2024 Land Cruiser 250 VX in Platinum White Pearl Mica.",
    credit: {
      name: "Mr.choppers",
      source: "https://commons.wikimedia.org/wiki/File:2024_Toyota_Land_Cruiser_250_VX_in_Platinum_White_Pearl_Mica,_front_left.jpg",
      license: "CC BY-SA 4.0 (adapted under same license)",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  {
    id: "./assets/images/suv-images/range-rover-l460.jpg",
    height: 640,
    title: "Range Rover L460",
    category: "Classic SUVs",
    description: "Range Rover L460 photographed in Washington, D.C.",
    credit: {
      name: "OWS Photography",
      source: "https://commons.wikimedia.org/wiki/File:Range_Rover_(L460)_Washington_DC_Metro_Area,_USA_(5).jpg",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/"
    }
  },
  {
    id: "./assets/images/suv-images/mercedes-g-class.jpg",
    height: 640,
    title: "Mercedes-Benz G-Class",
    category: "Classic SUVs",
    description: "Mercedes-Benz G 500 in St. Gallen, Switzerland.",
    credit: {
      name: "Matti Blume",
      source: "https://commons.wikimedia.org/wiki/File:Mercedes-Benz_G_500,_St._Gallen_(1Y7A2283).jpg",
      license: "CC BY-SA 4.0 (adapted under same license)",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  },
  {
    id: "./assets/images/suv-images/jeep-wrangler.jpg",
    height: 624,
    title: "Jeep Wrangler",
    category: "Classic SUVs",
    description: "2025 Jeep Wrangler 2-Door Sport in Joose.",
    credit: {
      name: "Elise240SX",
      source: "https://commons.wikimedia.org/wiki/File:2025_Jeep_Wrangler_2-Door_Sport_in_Joose,_front_right,_2025-08-24.jpg",
      license: "CC BY-SA 4.0 (adapted under same license)",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/"
    }
  }
];

const imageUrl = (photo) => photo.id;

// Shown when an image cannot load
const fallback = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#191d24"/><text x="400" y="300" fill="#a0a8b5" font-size="32" text-anchor="middle">Image unavailable</text></svg>');
function useFallback(img) {
  img.onerror = null;
  img.src = fallback;
}

const $ = (id) => document.getElementById(id);
const lightbox = $("lightbox");
let category = "All";
let visible = [];
let current = 0;
let timer = null;

// ===== Favourites (saved in localStorage) =====
let favourites = [];
try {
  const saved = JSON.parse(localStorage.getItem("frameFavourites"));
  if (Array.isArray(saved)) favourites = saved;
} catch { /* storage blocked or damaged: start empty */ }

function toggleFavourite(photo, button) {
  favourites = favourites.includes(photo.id) ? favourites.filter((id) => id !== photo.id) : [...favourites, photo.id];
  try { localStorage.setItem("frameFavourites", JSON.stringify(favourites)); } catch { /* keep in memory */ }
  paintHeart(photo, button);
  if (category === "Favourites") filterPhotos();
}

function paintHeart(photo, button) {
  const saved = favourites.includes(photo.id);
  button.textContent = saved ? "♥" : "♡";
  button.setAttribute("aria-pressed", saved);
  button.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${photo.title} ${saved ? "from" : "to"} favourites`);
}

// ===== Build cards once =====
photos.forEach((photo) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `<button class="open" aria-label="View ${photo.title}">
      <img width="800" height="${photo.height}" loading="lazy" alt="${photo.title}: ${photo.description}">
      <span class="info"><b>${photo.title}</b>${photo.category}</span>
    </button><button class="fav"></button>`;
  const img = card.querySelector("img");
  img.onload = () => card.classList.add("loaded");
  img.onerror = () => useFallback(img);
  img.src = imageUrl(photo);
  const heart = card.querySelector(".fav");
  paintHeart(photo, heart);
  heart.onclick = () => toggleFavourite(photo, heart);
  card.querySelector(".open").onclick = () => openLightbox(photo);
  photo.card = card;
  $("grid").appendChild(card);
});

// ===== Filters and search work together =====
["All", ...new Set(photos.map((photo) => photo.category)), "Favourites"].forEach((name) => {
  const button = document.createElement("button");
  button.className = "chip";
  button.textContent = name;
  button.onclick = () => { category = name; filterPhotos(); };
  $("filters").appendChild(button);
});

function filterPhotos() {
  const query = $("search").value.trim().toLowerCase();
  visible = photos.filter((photo) => {
    const inCategory = category === "All" || (category === "Favourites" ? favourites.includes(photo.id) : photo.category === category);
    return inCategory && `${photo.title} ${photo.category}`.toLowerCase().includes(query);
  });
  photos.forEach((photo) => (photo.card.hidden = !visible.includes(photo)));
  [...$("filters").children].forEach((button) => {
    const active = button.textContent === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);
  });
  $("status").textContent = `Showing ${visible.length} of ${photos.length} photos`;
  $("empty").hidden = visible.length > 0;
  $("emptyText").textContent = category === "Favourites" && !favourites.length
    ? "No favourites yet. Tap a heart to save a photo here."
    : "No photos match. Try another word or category.";
}

$("search").addEventListener("input", filterPhotos);
$("reset").onclick = () => { category = "All"; $("search").value = ""; filterPhotos(); };

// ===== Lightbox =====
function showPhoto() {
  const photo = visible[current];
  const img = $("bigImage");
  img.onerror = () => useFallback(img);
  img.src = imageUrl(photo);
  img.alt = `${photo.title}: ${photo.description}`;
  $("bigTitle").textContent = photo.title;
  $("bigDesc").textContent = photo.description;
  $("bigMeta").textContent = `${photo.category}, image ${current + 1} of ${visible.length}`;
  const credit = $("bigCredit");
  credit.replaceChildren();
  credit.hidden = !photo.credit;
  if (photo.credit) {
    const sourceLink = document.createElement("a");
    sourceLink.href = photo.credit.source;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener";
    sourceLink.textContent = `Image credit: ${photo.credit.name} (resized for display)`;
    const licenseLink = document.createElement("a");
    licenseLink.href = photo.credit.licenseUrl;
    licenseLink.target = "_blank";
    licenseLink.rel = "noopener";
    licenseLink.textContent = photo.credit.license;
    credit.append(sourceLink, document.createTextNode(" · "), licenseLink);
  }
}
function openLightbox(photo) {
  current = visible.indexOf(photo);
  showPhoto();
  lightbox.showModal();
}
function move(step) {
  current = (current + step + visible.length) % visible.length;
  showPhoto();
}
function stopSlideshow() {
  clearInterval(timer);
  timer = null;
  $("play").textContent = "Play slideshow";
}
$("play").onclick = () => {
  if (timer) return stopSlideshow();
  timer = setInterval(() => move(1), 3500);
  $("play").textContent = "Pause slideshow";
};
$("prev").onclick = () => move(-1);
$("next").onclick = () => move(1);
$("close").onclick = () => lightbox.close();
lightbox.addEventListener("close", stopSlideshow);
// Clicking anywhere outside the image and controls closes the viewer
lightbox.addEventListener("click", (e) => {
  if (["DIALOG", "FIGURE", "FIGCAPTION"].includes(e.target.tagName)) lightbox.close();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.open) return;
  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
  if (e.key === "Escape") lightbox.close();
});
let startX = 0;
lightbox.addEventListener("touchstart", (e) => (startX = e.changedTouches[0].clientX), { passive: true });
lightbox.addEventListener("touchend", (e) => {
  const distance = e.changedTouches[0].clientX - startX;
  if (Math.abs(distance) > 60) move(distance > 0 ? -1 : 1);
});

// ===== Header, mobile menu and reveal =====
function setMenu(open) {
  $("nav").classList.toggle("open-menu", open);
  $("menuBtn").setAttribute("aria-expanded", open);
  $("menuBtn").textContent = open ? "Close" : "Menu";
  updateHeader();
}
function updateHeader() {
  const menuOpen = $("nav").classList.contains("open-menu");
  $("header").classList.toggle("solid", menuOpen || window.scrollY > 40);
}
$("menuBtn").onclick = () => setMenu(!$("nav").classList.contains("open-menu"));
$("nav").addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });
window.addEventListener("scroll", updateHeader, { passive: true });

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible"));
});
document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));

$("year").textContent = new Date().getFullYear();
filterPhotos();
updateHeader();
