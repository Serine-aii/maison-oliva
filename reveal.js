/* REVEAL
   Blocks marked data-reveal rise gently into place, once, as they are reached.
   Visitors who ask their device for less motion see them straight away. */

(function () {
  "use strict";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove("is-waiting");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -12% 0px" },
  );

  document.querySelectorAll("[data-reveal]").forEach(function (block) {
    // Only hide blocks that are still below the screen.
    if (block.getBoundingClientRect().top > window.innerHeight) {
      block.classList.add("is-waiting");
      observer.observe(block);
    }
  });
})();
