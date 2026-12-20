// UI-only visual interactions (no backend or business functionality)

const header = document.getElementById("siteHeader");
const navDrawer = document.getElementById("navDrawer");
const openMenuBtn = document.getElementById("openMenuBtn");
const closeMenuBtn = document.getElementById("closeMenuBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

if (openMenuBtn && navDrawer) {
  openMenuBtn.addEventListener("click", () => {
    navDrawer.classList.add("open");
    navDrawer.setAttribute("aria-hidden", "false");
  });
}

if (closeMenuBtn && navDrawer) {
  closeMenuBtn.addEventListener("click", () => {
    navDrawer.classList.remove("open");
    navDrawer.setAttribute("aria-hidden", "true");
  });
}

// Horizontal scroll for White Cement Advantage cards
const advTrack = document.getElementById("advTrack");
const advPrevBtn = document.getElementById("advPrevBtn");
const advNextBtn = document.getElementById("advNextBtn");

if (advTrack && advPrevBtn && advNextBtn) {
  advPrevBtn.addEventListener("click", () => {
    advTrack.scrollBy({ left: -284, behavior: "smooth" });
  });
  advNextBtn.addEventListener("click", () => {
    advTrack.scrollBy({ left: 284, behavior: "smooth" });
  });
}

// Horizontal scroll for Product Category pills
const categoryTabs = document.getElementById("categoryTabs");
const tabsLeftBtn = document.getElementById("tabsLeftBtn");
const tabsRightBtn = document.getElementById("tabsRightBtn");

if (categoryTabs && tabsLeftBtn && tabsRightBtn) {
  tabsLeftBtn.addEventListener("click", () => {
    categoryTabs.scrollBy({ left: -220, behavior: "smooth" });
  });
  tabsRightBtn.addEventListener("click", () => {
    categoryTabs.scrollBy({ left: 220, behavior: "smooth" });
  });
}

// Active pill highlight (visual state only)
document.querySelectorAll(".category-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".category-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
  });
});
