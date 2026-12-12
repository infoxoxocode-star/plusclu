// PlusClu Interactive Behaviors: Navigation, Scroll Progress, Reveal & WhatsApp Enquiry

(function () {
  const WHATSAPP_NUMBER = "919301280095"; // Country code + number, digits only

  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (navMenu.classList.contains("open") && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("open")) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // 2. Navbar Elevation & Scroll Progress Bar
  const navbar = document.getElementById("navbar");
  const progressBar = document.getElementById("scrollProgress");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollTop > 12);
    }

    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    // Active nav link highlight
    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (scrollTop >= top && scrollTop < top + height) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Intersection Observer for Smooth Section Reveals
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // 4. Subtle Parallax on Hero Floating Cards (Desktop)
  const heroVisual = document.querySelector(".hero-visual");
  const floatingCards = document.querySelectorAll(".floating-card");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (heroVisual && floatingCards.length > 0 && !prefersReducedMotion) {
    heroVisual.addEventListener("mousemove", (e) => {
      const rect = heroVisual.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;

      floatingCards.forEach((card) => {
        const depth = parseFloat(card.getAttribute("data-depth")) || 12;
        const moveX = -(relX * depth);
        const moveY = -(relY * depth);
        card.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
      });
    });

    heroVisual.addEventListener("mouseleave", () => {
      floatingCards.forEach((card) => {
        card.style.transform = "";
      });
    });
  }

  // 5. WhatsApp Enquiry Form Submission
  const enquiryForm = document.getElementById("enquiryForm");
  const formStatus = document.getElementById("formStatus");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!enquiryForm.reportValidity()) {
        if (formStatus) {
          formStatus.textContent = "Please fill in all required fields before sending.";
          formStatus.classList.add("error");
        }
        return;
      }

      const name = document.getElementById("name").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      const enquiryText =
        `Hello PlusClu Team!

` +
        `I'd like to enquire about your services.

` +
        `Name: ${name}
` +
        `Phone: ${phone}
` +
        `Email: ${email}

` +
        `Message:
${message}

` +
        `Thank you.`;

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(enquiryText)}`;
      const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      if (formStatus) {
        formStatus.classList.remove("error");
        if (whatsappWindow) {
          formStatus.textContent = "Your enquiry is ready in WhatsApp. Please hit send there to complete it.";
          enquiryForm.reset();
        } else {
          formStatus.textContent = "Pop-up blocked by browser — please allow pop-ups or use 'Chat on WhatsApp'.";
        }
      }
    });
  }
})();
