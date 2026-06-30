// RELIC — DATA LAYER
const artifacts = [
  {
    name: "Mende Sande Mask",
    origin: "Sierra Leone",
    era: "19th Century",
    note: "Worn by senior women of the Sande society during initiation ceremonies, carved from a single block of wood.",
    color: "#3D2B1F",
  },
  {
    name: "Benin Bronze Plaque",
    origin: "Edo, Nigeria",
    era: "16th Century",
    note: "Cast bronze relief depicting royal court life, originally mounted on the walls of the Oba's palace.",
    color: "#5A4A2E",
  },
  {
    name: "Kente Cloth Panel",
    origin: "Ashanti, Ghana",
    era: "20th Century",
    note: "Hand-woven strip cloth, each color and pattern carrying specific symbolic and proverbial meaning.",
    color: "#7A3B2E",
  },
  {
    name: "Fang Reliquary Figure",
    origin: "Gabon",
    era: "19th Century",
    note: "Guardian figure placed atop ancestral relic boxes, believed to protect the bones of lineage elders.",
    color: "#2E2A1F",
  },
  {
    name: "Asante Akuaba Doll",
    origin: "Ashanti, Ghana",
    era: "20th Century",
    note: "Fertility figure carried by women hoping to conceive, distinguished by its flattened disc-shaped head.",
    color: "#4A3525",
  },
  {
    name: "Dogon Granary Door",
    origin: "Mali",
    era: "Early 20th Century",
    note: "Carved wooden door with rows of ancestral figures, used to seal grain stores and ward off intruders.",
    color: "#3A2F1E",
  },
  {
    name: "Zulu Beaded Collar",
    origin: "South Africa",
    era: "Mid 20th Century",
    note: "Beadwork collar where color combinations once functioned as a coded language of courtship and status.",
    color: "#6B2E2E",
  },
  {
    name: "Kuba Ndop Figure",
    origin: "DR Congo",
    era: "18th Century",
    note: "Royal portrait statue carved to represent a specific Kuba king, used in succession rituals after death.",
    color: "#2A2418",
  },
  {
    name: "Ife Terracotta Head",
    origin: "Yoruba, Nigeria",
    era: "12th–15th Century",
    note: "Naturalistic terracotta portrait head, among the earliest known examples of African figurative realism.",
    color: "#5C3D2A",
  },
  {
    name: "Maasai Beaded Necklace",
    origin: "Kenya / Tanzania",
    era: "20th Century",
    note: "Layered collar worn during age-set ceremonies, with bead colors signifying specific life stages.",
    color: "#7A4A1F",
  },
  {
    name: "Ethiopian Processional Cross",
    origin: "Ethiopia",
    era: "17th Century",
    note: "Hand-forged brass cross carried during religious processions, featuring intricate latticework patterns.",
    color: "#3F3522",
  },
  {
    name: "Yoruba Gelede Mask",
    origin: "Yoruba, Nigeria",
    era: "19th Century",
    note: "Worn during masquerades honoring the spiritual power of women elders within the community.",
    color: "#4A2E2E",
  },
];

// STATE
let activeIndex = null;

// DOM REF
const artifactGrid = document.getElementById("artifactGrid");
const lightbox = document.getElementById("lightbox");
const lightboxFrame = document.getElementById("lightboxFrame");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const placardIndex = document.getElementById("placardIndex");
const placardName = document.getElementById("placardName");
const placardOrigin = document.getElementById("placardOrigin");
const placardEra = document.getElementById("placardEra");
const placardNote = document.getElementById("placardNote");
const themeToggle = document.getElementById("themeToggle");

// GRID RENDER ENGINE
function renderGrid() {
  artifactGrid.innerHTML = "";

  artifacts.forEach((artifact, index) => {
    const tile = document.createElement("button");
    tile.className = "artifact-tile";
    tile.dataset.index = index;

    tile.innerHTML = `
      <div class="tile-frame" style="--tile-color: ${artifact.color}">${artifact.name.charAt(0)}</div>
      <span class="tile-name">${artifact.name}</span>
      <span class="tile-origin">${artifact.origin}</span>
    `;

    artifactGrid.appendChild(tile);
  });
}

// LIGHTBOX RENDER ENGINE
function renderLightbox() {
  const artifact = artifacts[activeIndex];

  lightboxFrame.style.setProperty("--tile-color", artifact.color);
  lightboxFrame.textContent = artifact.name.charAt(0);

  placardIndex.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${artifacts.length}`;
  placardName.textContent = artifact.name;
  placardOrigin.textContent = artifact.origin;
  placardEra.textContent = artifact.era;
  placardNote.textContent = artifact.note;

  lightboxPrev.disabled = activeIndex === 0;
  lightboxNext.disabled = activeIndex === artifacts.length - 1;
}

// OPEN & CLOSE LOGIC
function openLightbox(index) {
  activeIndex = index;
  renderLightbox();

  lightbox.hidden = false;

  // Force reflow so the opacity transition plays
  lightbox.offsetHeight;
  lightbox.classList.add("is-visible");

  document.body.style.overflow = "hidden";
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-visible");

  setTimeout(() => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    activeIndex = null;
  }, 300);
}

// NAVIGATION
function showNext() {
  if (activeIndex < artifacts.length - 1) {
    activeIndex += 1;
    renderLightbox();
  }
}

function showPrev() {
  if (activeIndex > 0) {
    activeIndex -= 1;
    renderLightbox();
  }
}

// EVENT DELEGATION — GRID CLICKS
function handleGridClick(event) {
  const tile = event.target.closest(".artifact-tile");
  if (!tile) return;

  const index = Number(tile.dataset.index);
  openLightbox(index);
}

// KEYBOARD NAVIGATION
function handleKeydown(event) {
  if (lightbox.hidden) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showNext();
  if (event.key === "ArrowLeft") showPrev();
}

// CLICK OUTSIDE TO CLOSE
function handleOverlayClick(event) {
  if (event.target === lightbox) {
    closeLightbox();
  }
}

// THEME TOGGLE
function handleThemeToggle() {
  const root = document.documentElement;
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";

  root.setAttribute("data-theme", next);
  themeToggle.textContent = next === "light" ? "☀" : "☾";
}

// EVENT LISTENERS
artifactGrid.addEventListener("click", handleGridClick);
lightboxClose.addEventListener("click", closeLightbox);
lightboxNext.addEventListener("click", showNext);
lightboxPrev.addEventListener("click", showPrev);
lightbox.addEventListener("click", handleOverlayClick);
document.addEventListener("keydown", handleKeydown);
themeToggle.addEventListener("click", handleThemeToggle);

// INITIALISE
renderGrid();
