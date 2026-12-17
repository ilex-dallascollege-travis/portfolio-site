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

// 4. Project Image Gallery, Graceful Missing-Photo Fallback & Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");
const lightboxBackdrop = document.getElementById("lightbox-backdrop");

function openLightbox(src, alt, caption) {
  if (!lightbox || !lightboxImg || !lightboxCaption) return;
  lightboxImg.src = src;
  lightboxImg.alt = alt || "Project photo";
  lightboxCaption.textContent = caption || alt || "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (!lightbox || !lightboxImg) return;
  lightbox.hidden = true;
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

// Hide un-uploaded main project photos cleanly instead of showing broken icons
document.querySelectorAll(".zoomable-img").forEach((img) => {
  const hideFigure = () => {
    const fig = img.closest(".project-media");
    if (fig) fig.hidden = true;
  };
  img.addEventListener("error", hideFigure);
  if (img.complete && img.naturalWidth === 0) hideFigure();

  img.addEventListener("click", () => {
    openLightbox(img.src, img.alt, img.dataset.caption);
  });
});

// Hide un-uploaded thumbnails cleanly; open lightbox when present
document.querySelectorAll(".thumb-btn").forEach((btn) => {
  const img = btn.querySelector("img");
  const hideThumb = () => {
    btn.hidden = true;
    const strip = btn.closest(".project-thumbs");
    if (strip && !strip.querySelector(".thumb-btn:not([hidden])")) {
      strip.hidden = true;
    }
  };

  if (img) {
    img.addEventListener("error", hideThumb);
    if (img.complete && img.naturalWidth === 0) hideThumb();
  }

  btn.addEventListener("click", () => {
    openLightbox(
      btn.dataset.src,
      img ? img.alt : "Project photo",
      btn.dataset.caption
    );
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox && !lightbox.hidden) {
    closeLightbox();
  }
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