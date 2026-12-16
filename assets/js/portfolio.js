"use strict";

// Content stays readable when JavaScript is unavailable.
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

const themeButton = document.querySelector(".theme-toggle");
if (themeButton) {
  const updateThemeControl = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    const label = `Switch to ${dark ? "light" : "dark"} theme`;
    themeButton.setAttribute("aria-label", label);
    themeButton.title = label;
    themeButton.querySelector("span").textContent = dark ? "☀" : "◐";
    document.querySelector('meta[name="theme-color"]').content = dark
      ? "#131611"
      : "#f6f6f1";
  };
  themeButton.hidden = false;
  updateThemeControl();
  themeButton.addEventListener("click", () => {
    const theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      /* Theme still works for this visit. */
    }
    updateThemeControl();
  });
  window
    .matchMedia("(prefers-color-scheme: dark)")
    .addEventListener("change", (event) => {
      let saved;
      try {
        saved = localStorage.getItem("portfolio-theme");
      } catch {
        return;
      }
      if (!saved) {
        document.documentElement.dataset.theme = event.matches
          ? "dark"
          : "light";
        updateThemeControl();
      }
    });
}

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
        copyButton.textContent = "Copy email";
      }, 2500);
    } catch {
      copyStatus.textContent =
        "Could not copy. Select the email address or use the email link.";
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
