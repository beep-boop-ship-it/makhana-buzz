/* Central settings for the static site. Add verified marketplace destinations here when ready. */
const SITE_CONFIG = {
  contactEmail: "makhanabuzz@gmail.com",
  marketplaces: { amazon: "", flipkart: "" }
};

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  const closeMenu = () => {
    if (!menuButton || !navLinks) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation menu");
    navLinks.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navLinks.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
      if (!isOpen) navLinks.querySelector("a")?.focus({ preventScroll: true });
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  document.querySelectorAll("[data-email]").forEach(link => {
    link.href = `mailto:${SITE_CONFIG.contactEmail}`;
    if (link.textContent.trim().includes("@")) link.textContent = SITE_CONFIG.contactEmail;
  });
  document.querySelectorAll("[data-contact-link]").forEach(link => {
    link.href = `mailto:${SITE_CONFIG.contactEmail}?subject=Bulk%20order%20enquiry`;
  });

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  const sections = sectionLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(link => {
          if (link.getAttribute("href") === `#${entry.target.id}`) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCaption = lightbox?.querySelector("figcaption");
  const closeButton = lightbox?.querySelector(".lightbox-close");
  const galleryButtons = document.querySelectorAll(".gallery-item");

  galleryButtons.forEach(button => {
    const image = button.querySelector("img");
    image?.addEventListener("error", () => {
      image.hidden = true;
      button.classList.add("image-unavailable");
      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.textContent = "Product photo unavailable";
      button.prepend(fallback);
    }, { once: true });

    button.addEventListener("click", () => {
      if (!lightbox || !lightboxImage || !lightboxCaption) return;
      lightboxImage.src = button.dataset.full || image?.src || "";
      lightboxImage.alt = image?.alt || "Makhana Buzz product photograph";
      lightboxCaption.textContent = button.dataset.caption || "Makhana Buzz product photograph";
      if (typeof lightbox.showModal === "function") lightbox.showModal();
      else window.open(lightboxImage.src, "_blank", "noopener");
    });
  });

  closeButton?.addEventListener("click", () => lightbox?.close());
  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) lightbox.close();
  });
});
