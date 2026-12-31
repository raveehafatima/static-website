
"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // ELEMENTS
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  const progressBar = document.getElementById("progressBar");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  // CURRENT YEAR
  document.getElementById("year").textContent =
    new Date().getFullYear();

  // MOBILE NAVIGATION
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // CLOSE MENU WHEN LINK IS CLICKED
  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // CLOSE MENU WITH ESCAPE
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });

  // LIGHT / DARK THEME
  const savedTheme = localStorage.getItem("nova-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  updateThemeIcon();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const theme = document.body.classList.contains("light-theme")
      ? "light"
      : "dark";

    localStorage.setItem("nova-theme", theme);
    updateThemeIcon();
  });

  function updateThemeIcon() {
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark theme" : "Switch to light theme"
    );
  }

  // SCROLL EFFECTS
  function handleScroll() {
    const scrollTop = window.scrollY;
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    header.classList.toggle("scrolled", scrollTop > 30);

    const progress = scrollable > 0
      ? (scrollTop / scrollable) * 100
      : 0;

    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", handleScroll, {
    passive: true
  });

  handleScroll();

  // REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");
  const navigationItems = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navigationItems.forEach(item => {
              const isActive =
                item.getAttribute("href") === `#${entry.target.id}`;

              item.classList.toggle("active", isActive);
            });
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => sectionObserver.observe(section));
  }

  // CONTACT FORM
  // Opens the visitor's email application.
  // Replace this address with your actual email address.
  const contactEmail = "hello@yourdomain.com";

  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "Please complete all fields.";
      return;
    }

    const subject = encodeURIComponent(
      `New website inquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailtoLink =
      `mailto:${contactEmail}?subject=${subject}&body=${body}`;

    formStatus.textContent =
      "Opening your email application...";

    window.location.href = mailtoLink;
  });

  // PREVENT EMPTY NAVIGATION TARGETS
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId === "#") {
        event.preventDefault();
      }
    });
  });

});
