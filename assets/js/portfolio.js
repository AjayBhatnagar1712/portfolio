"use strict";

// All content is readable without JavaScript. Only interactive controls need it.
document.documentElement.classList.add("js-enabled");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
if (menuButton && navigation) {
  const setMenu = (open) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.querySelector("span").textContent = open ? "−" : "+";
  };
  menuButton.addEventListener("click", () =>
    setMenu(menuButton.getAttribute("aria-expanded") !== "true"),
  );
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header")) setMenu(false);
  });
}

const filters = document.querySelector(".project-filters");
const projectCards = [...document.querySelectorAll(".project-card")];
const filterStatus = document.querySelector("#filter-status");
if (filters && projectCards.length) {
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    const filter = button.dataset.filter;
    filters.querySelectorAll("button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    let count = 0;
    projectCards.forEach((card) => {
      const matches =
        filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.hidden = !matches;
      if (matches) count += 1;
    });
    filterStatus.textContent = `${count} projects shown.`;
  });
}

// Open linked engineering notes before the browser scrolls to the anchor.
const openLinkedNote = () => {
  const hash = window.location.hash;
  if (!hash.endsWith("-notes")) return;
  const note = document.getElementById(hash.slice(1));
  if (note instanceof HTMLDetailsElement) note.open = true;
};
document.querySelectorAll('a[href$="-notes"]').forEach((link) => {
  link.addEventListener("click", () => {
    const note = document.getElementById(link.hash.slice(1));
    if (note instanceof HTMLDetailsElement) note.open = true;
  });
});
window.addEventListener("hashchange", openLinkedNote);
openLinkedNote();

const copyButton = document.querySelector(".copy-email");
const copyStatus = document.querySelector(".copy-status");
if (copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  let copyTimer;
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("ajaybhatnagar1712@gmail.com");
      clearTimeout(copyTimer);
      copyButton.textContent = "Copied!";
      copyStatus.textContent = "Email address copied to clipboard.";
      copyTimer = setTimeout(() => {
        copyButton.textContent = "Copy";
      }, 2500);
    } catch {
      copyStatus.textContent =
        "Could not copy. Select the email address or use the Email me link.";
    }
  });
}
const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

if ("IntersectionObserver" in window && navigation) {
  const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.hash === `#${entry.target.id}`)
            link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-15% 0px -65% 0px", threshold: 0 },
  );
  document
    .querySelectorAll("main section[id]")
    .forEach((section) => observer.observe(section));
}
