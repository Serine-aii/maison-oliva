/* LIGHTBOX: shows gallery photos full size.
   It uses the browser's own <dialog>, which keeps the keyboard inside
   the window and closes it with the Escape key. */

(function () {
  "use strict";

  const dialog = document.getElementById("lightbox");
  const image = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");
  const count = document.getElementById("lightbox-count");
  const photos = Array.from(document.querySelectorAll(".gallery__item"));

  let current = 0;
  let touchStart = null;

  function show(index) {
    // The remainder (%) makes the last photo lead back to the first.
    current = (index + photos.length) % photos.length;

    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector("img").alt;
    caption.textContent = photo.dataset.caption;
    count.textContent = current + 1 + " of " + photos.length;

    // Load the next photo early, so it appears at once.
    new Image().src = photos[(current + 1) % photos.length].href;
  }

  photos.forEach(function (photo, index) {
    photo.addEventListener("click", function (event) {
      // Let people open the photo in a new tab if they ask for that.
      if (event.ctrlKey || event.metaKey || event.shiftKey) {
        return;
      }

      event.preventDefault();
      show(index);
      dialog.showModal();
    });
  });

  dialog.addEventListener("click", function (event) {
    const button = event.target.closest("[data-action]");

    if (!button) {
      return;
    }

    if (button.dataset.action === "close") {
      dialog.close();
    } else {
      show(current + (button.dataset.action === "next" ? 1 : -1));
    }
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      show(current + 1);
    } else if (event.key === "ArrowLeft") {
      show(current - 1);
    }
  });

  // Swipe left or right on a touch screen. Two fingers mean zoom, so ignore those.
  dialog.addEventListener(
    "touchstart",
    function (event) {
      touchStart = event.touches.length === 1 ? event.touches[0].clientX : null;
    },
    { passive: true },
  );

  dialog.addEventListener("touchend", function (event) {
    if (touchStart === null) {
      return;
    }

    const distance = event.changedTouches[0].clientX - touchStart;
    touchStart = null;

    if (Math.abs(distance) > 50) {
      show(current + (distance < 0 ? 1 : -1));
    }
  });

  // Return the keyboard to the photo that was last on screen.
  dialog.addEventListener("close", function () {
    photos[current].focus();
  });
})();
