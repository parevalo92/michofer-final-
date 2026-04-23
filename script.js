// HEADER SCROLL
const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

// MOBILE MENU
const menuOpenButton = document.getElementById("menu-open-button");
const menuCloseButton = document.getElementById("menu-close-button");
const navMenu = document.getElementById("nav-menu");

menuOpenButton.addEventListener("click", () => {
  navMenu.classList.add("active");
});

menuCloseButton.addEventListener("click", () => {
  navMenu.classList.remove("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("active"));
});

// REVEAL ON SCROLL
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => revealObserver.observe(el));

// COUNTERS
const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const counter = entry.target;
    const target = +counter.dataset.target;
    let count = 0;
    const increment = Math.max(1, Math.ceil(target / 50));

    const updateCounter = () => {
      count += increment;
      if (count >= target) {
        counter.textContent = target + (target === 100 ? "%" : "+");
      } else {
        counter.textContent = count;
        requestAnimationFrame(updateCounter);
      }
    };

    updateCounter();
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.6 });

counters.forEach(counter => counterObserver.observe(counter));

// CURSOR GLOW
const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// MAGNETIC BUTTONS
document.querySelectorAll(".magnetic").forEach(button => {
  button.addEventListener("mousemove", (e) => {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
  });
});

// TILT CARD
document.querySelectorAll(".tilt-card").forEach(card => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((y / rect.height) - 0.5) * -10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  });
});

// SIMPLE I18N
const languageButtons = document.querySelectorAll("[data-language]");

async function changeLanguage(lang) {
  try {
    const response = await fetch(`data/${lang}.json`);
    const texts = await response.json();

    document.querySelectorAll("[data-section][data-value]").forEach(el => {
  const section = el.dataset.section;
  const value = el.dataset.value;

  if (texts[section] && texts[section][value]) {
    if (el.hasAttribute("placeholder")) {
      el.setAttribute("placeholder", texts[section][value]);
    } else {
      el.textContent = texts[section][value];
    }
  }
});

    languageButtons.forEach(btn => btn.classList.remove("active"));
    document.querySelector(`[data-language="${lang}"]`)?.classList.add("active");
    localStorage.setItem("language", lang);
  } catch (error) {
    console.error("Error loading language file:", error);
  }
}

languageButtons.forEach(button => {
  button.addEventListener("click", () => {
    const lang = button.dataset.language;
    changeLanguage(lang);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("language") || "es";
  changeLanguage(savedLanguage);
});