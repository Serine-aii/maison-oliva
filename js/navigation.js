/* NAVIGATION
   1. Opens and closes the full-screen menu on phones and tablets.
   2. Marks the link of the section that is on screen. */

(function () {
  "use strict";

  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const links = nav.querySelectorAll("a");
  const desktop = window.matchMedia("(min-width: 1040px)");

  // Everything that must be unreachable while the menu covers it.
  const pageBehind = document.querySelectorAll(
    ".skip-link, .demo-bar, main, footer",
  );

  /* ---------- 1. Full-screen menu ---------- */

  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    root.classList.toggle("menu-locked", open);
    toggle.setAttribute("aria-expanded", String(open));

    // "inert" stops clicks, the Tab key and screen readers from reaching an element.
    pageBehind.forEach(function (element) {
      element.inert = open;
    });
  }

  function menuIsOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", function () {
    setMenu(!menuIsOpen());
  });

  // Close after choosing a link, so the visitor sees the section.
  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setMenu(false);
    }
  });

  // The logo stays visible above the open menu, so it closes it too.
  header.querySelector(".logo").addEventListener("click", function () {
    setMenu(false);
  });

  // The Escape key closes the menu and returns to the button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuIsOpen()) {
      setMenu(false);
      toggle.focus();
    }
  });

  // Close the menu if the window becomes wide enough for the desktop links.
  desktop.addEventListener("change", function () {
    setMenu(false);
  });

  /* ---------- 2. Current section ---------- */

  function markCurrent(id) {
    links.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Watches a thin line about a third of the way down the screen
  // and reports which section is touching it.
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // The first screen has no id of its own, so it counts as "home".
          markCurrent(entry.target.id || "home");
        }
      });
    },
    { rootMargin: "-35% 0px -64% 0px" },
  );

  document.querySelectorAll("main > section").forEach(function (section) {
    observer.observe(section);
  });
})();
