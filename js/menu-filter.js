/* MENU FILTER
   Shows one part of the menu at a time, or all of it.
   Each button's data-filter matches a group's data-category in index.html. */

(function () {
  "use strict";

  const buttons = document.querySelectorAll(".filter");
  const groups = document.querySelectorAll(".menu-group");

  function show(category) {
    groups.forEach(function (group) {
      group.hidden = category !== "all" && group.dataset.category !== category;
    });

    buttons.forEach(function (button) {
      const isChosen = button.dataset.filter === category;
      button.setAttribute("aria-pressed", String(isChosen));
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      show(button.dataset.filter);

      // Replay the short fade on the groups that are now visible.
      groups.forEach(function (group) {
        group.classList.remove("is-entering");
        void group.offsetWidth; // makes the browser notice the class was removed
        group.classList.add("is-entering");
      });
    });
  });

  // The visitor starts with the starters.
  show("starters");
})();
