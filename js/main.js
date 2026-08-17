const header = document.querySelector(".site-header");

const updateHeaderShadow = () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
};

window.addEventListener("scroll", updateHeaderShadow, { passive: true });
updateHeaderShadow();

const menuToggle = document.querySelector(".menu-toggle");
const headerActions = document.querySelector(".header-actions");

const closeMenu = () => {
  header.classList.remove("nav-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menú");
};

// Collapses the mobile menu without its usual transition, so an in-page
// anchor jump right after doesn't scroll to a stale (pre-collapse) position.
const closeMenuInstant = () => {
  headerActions.style.transition = "none";
  closeMenu();
  void headerActions.offsetHeight;
  headerActions.style.transition = "";
};

menuToggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("nav-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});

document.querySelectorAll(".header-actions a").forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = targetId.startsWith("#") ? document.querySelector(targetId) : null;

    if (target) {
      event.preventDefault();
      closeMenuInstant();
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        history.pushState(null, "", targetId);
      });
    } else {
      closeMenu();
    }
  });
});

document.addEventListener("click", (event) => {
  if (header.classList.contains("nav-open") && !header.contains(event.target)) {
    closeMenu();
  }
});

const cards = document.querySelectorAll(".benefit-card");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

cards.forEach((card) => observer.observe(card));
