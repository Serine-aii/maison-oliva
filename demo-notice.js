/* DEMO NOTICE
   The WhatsApp and social buttons open a short explanation,
   because Maison Oliva has no real accounts.

   For a real client, replace each <button data-demo="..."> in index.html with a link:
   <a class="button button--icon" href="https://wa.me/THEIR_NUMBER">...</a> */

(function () {
  "use strict";

  const dialog = document.getElementById("demo-notice");
  const text = document.getElementById("demo-notice-text");

  document.querySelectorAll("[data-demo]").forEach(function (button) {
    button.addEventListener("click", function () {
      text.textContent =
        "Maison Oliva is a fictional restaurant, so it has no " +
        button.dataset.demo +
        " account. On a real client's website, this button opens theirs.";
      dialog.showModal();
    });
  });

  // A click outside the box closes it.
  dialog.addEventListener("click", function (event) {
    const box = dialog.getBoundingClientRect();
    const isOutside =
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom;

    // Keyboard clicks report the position 0,0, so only react to the dialog itself.
    if (isOutside && event.target === dialog) {
      dialog.close();
    }
  });
})();
