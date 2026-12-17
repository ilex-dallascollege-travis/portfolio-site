// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Active Section Highlighting (Scroll Spy)
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const currentId = entry.target.getAttribute("id");
      navAnchors.forEach((anchor) => {
        anchor.classList.toggle(
          "active",
          anchor.getAttribute("href") === `#${currentId}`
        );
      });
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

// 3. Multi-Track Resume Tabs
const resumeTabs = document.querySelectorAll(".resume-tab");
const resumePanels = document.querySelectorAll(".resume-panel");

resumeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetKey = tab.dataset.tab;

    resumeTabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });

    resumePanels.forEach((panel) => {
      const isMatch = panel.id === `panel-${targetKey}`;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });
  });
});

// 4. Project Galleries, Graceful Fallback & Multi-Photo Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxTitle = document.getElementById("lightbox-title");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");

let activeGallery = [];
let activeIndex = 0;

function renderLightboxSlide() {
  if (!activeGallery.length || !lightboxImg) return;
  const item = activeGallery[activeIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt || item.title || "Project photo";
  if (lightboxTitle) lightboxTitle.textContent = item.title || "";
  if (lightboxCaption) lightboxCaption.textContent = item.caption || "";
  if (lightboxCounter) {
    lightboxCounter.textContent =
      activeGallery.length > 1
        ? `${activeIndex + 1} / ${activeGallery.length}`
        : "";
  }
  const hasMultiple = activeGallery.length > 1;
  if (lightboxPrev) lightboxPrev.hidden = !hasMultiple;
  if (lightboxNext) lightboxNext.hidden = !hasMultiple;
}

function openGallery(items, startIndex) {
  if (!lightbox || !items.length) return;
  activeGallery = items;
  activeIndex = startIndex;
  renderLightboxSlide();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  if (activeGallery.length < 2) return;
  activeIndex = (activeIndex + delta + activeGallery.length) % activeGallery.length;
  renderLightboxSlide();
}

function collectCardGallery(card) {
  const items = [];
  const mainImg = card.querySelector(".zoomable-img");
  if (mainImg && !mainImg.closest(".project-media")?.hidden) {
    items.push({
      src: mainImg.getAttribute("src"),
      alt: mainImg.alt,
      title: mainImg.dataset.title || card.querySelector("h3")?.textContent || "",
      caption: mainImg.dataset.caption || mainImg.alt || ""
    });
  }
  card.querySelectorAll(".thumb-btn:not([hidden])").forEach((btn) => {
    const thumbImg = btn.querySelector("img");
    items.push({
      src: btn.dataset.src,
      alt: thumbImg ? thumbImg.alt : "Project photo",
      title: btn.dataset.title || card.querySelector("h3")?.textContent || "",
      caption: btn.dataset.caption || (thumbImg ? thumbImg.alt : "")
    });
  });
  return items;
}

document.querySelectorAll(".project-card").forEach((card) => {
  const mainImg = card.querySelector(".zoomable-img");
  if (mainImg) {
    const hideFigure = () => {
      const fig = mainImg.closest(".project-media");
      if (fig) fig.hidden = true;
    };
    mainImg.addEventListener("error", hideFigure);
    if (mainImg.complete && mainImg.naturalWidth === 0) hideFigure();

    mainImg.addEventListener("click", () => {
      const gallery = collectCardGallery(card);
      openGallery(gallery, 0);
    });
  }

  card.querySelectorAll(".thumb-btn").forEach((btn) => {
    const thumbImg = btn.querySelector("img");
    const hideThumb = () => {
      btn.hidden = true;
      const strip = btn.closest(".project-thumbs");
      if (strip && !strip.querySelector(".thumb-btn:not([hidden])")) {
        strip.hidden = true;
      }
    };
    if (thumbImg) {
      thumbImg.addEventListener("error", hideThumb);
      if (thumbImg.complete && thumbImg.naturalWidth === 0) hideThumb();
    }

    btn.addEventListener("click", () => {
      const gallery = collectCardGallery(card);
      const idx = gallery.findIndex((item) => item.src === btn.dataset.src);
      openGallery(gallery, idx >= 0 ? idx : 0);
    });
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener("click", () => stepLightbox(-1));
if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

document.addEventListener("keydown", (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

// 5. One-Click Email Copy (supports multiple copy buttons)
document.querySelectorAll("[data-email]").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    const originalText = btn.textContent;

    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied to clipboard!";
    } catch {
      btn.textContent = email;
    }

    setTimeout(() => {
      btn.textContent = originalText;
    }, 2000);
  });
});

// 6. Async Contact Form Handler
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.className = "form-status";

    if (contactForm.action.includes("your-form-id")) {
      formStatus.textContent =
        "Form UI verified! Connect your Formspree ID to receive live messages.";
      formStatus.classList.add("success");
      contactForm.reset();
      return;
    }

    formStatus.textContent = "Sending...";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        formStatus.textContent = "Message sent. Thanks for reaching out!";
        formStatus.classList.add("success");
        contactForm.reset();
      } else {
        formStatus.textContent = "Something went wrong. Please email me directly.";
        formStatus.classList.add("error");
      }
    } catch {
      formStatus.textContent = "Network error. Please try again or use the email button above.";
      formStatus.classList.add("error");
    }
  });
}
