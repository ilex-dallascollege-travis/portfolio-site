// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Automatically close the mobile drawer when a link is clicked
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

// 3. One-Click Email Copy
const copyBtn = document.getElementById("copy-email");

if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    const originalText = copyBtn.textContent;

    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied to clipboard!";
    } catch {
      copyBtn.textContent = email;
    }

    setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 2000);
  });
}

// 4. Async Contact Form Handler
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.className = "form-status";

    if (contactForm.action.includes("your-form-id")) {
      formStatus.textContent =
        "Form UI verified! Connect your Formspree ID in Stage 5 to receive live messages.";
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