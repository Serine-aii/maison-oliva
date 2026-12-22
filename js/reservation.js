/* RESERVATION FORM (demonstration)
   Checks the answers and shows a summary. Nothing is sent or saved.
   For a real client, the place to send the booking is marked below. */

(function () {
  "use strict";

  // First and last reservation for each day. 0 is Sunday, 1 is Monday.
  // A day that is not listed is closed. Keep this in step with the hours in index.html.
  const SERVICE = {
    0: ["12:30", "14:30"],
    2: ["18:30", "21:30"],
    3: ["18:30", "21:30"],
    4: ["18:30", "21:30"],
    5: ["18:30", "22:30"],
    6: ["18:30", "22:30"],
  };
  const MINUTES_BETWEEN_TABLES = 30;
  const MONTHS_AHEAD = 3;

  const form = document.getElementById("reservation-form");
  const confirmation = document.getElementById("confirmation");
  const confirmationText = document.getElementById("confirmation-text");
  const { name, phone, date, time, guests } = form.elements;

  /* ---------- Dates and times ---------- */

  // Turns a date into "2026-12-22", the format used by date fields.
  function toFieldValue(day) {
    const month = String(day.getMonth() + 1).padStart(2, "0");
    const number = String(day.getDate()).padStart(2, "0");
    return day.getFullYear() + "-" + month + "-" + number;
  }

  // Turns "2026-12-22" into a date in the visitor's own time zone.
  function toDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day);
  }

  function toMinutes(clock) {
    const [hours, minutes] = clock.split(":").map(Number);
    return hours * 60 + minutes;
  }

  function toClock(minutes) {
    const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
    return hours + ":" + String(minutes % 60).padStart(2, "0");
  }

  function timesFor(value) {
    const service = value && SERVICE[toDate(value).getDay()];

    if (!service) {
      return [];
    }

    const now = new Date();
    const isToday = value === toFieldValue(now);
    const minutesNow = now.getHours() * 60 + now.getMinutes();
    const times = [];

    for (
      let slot = toMinutes(service[0]);
      slot <= toMinutes(service[1]);
      slot += MINUTES_BETWEEN_TABLES
    ) {
      // Today, leave out the times that have already passed.
      if (!isToday || slot > minutesNow) {
        times.push(toClock(slot));
      }
    }

    return times;
  }

  function updateTimes() {
    const times = timesFor(date.value);
    const chosen = time.value;
    let message = "Choose a time";

    if (!date.value) {
      message = "Choose a date first";
    } else if (times.length === 0) {
      message = "No tables on this date";
    }

    time.replaceChildren(new Option(message, ""));
    times.forEach(function (slot) {
      time.add(new Option(slot, slot));
    });

    // Keep the earlier choice if it still exists on the new date.
    if (times.includes(chosen)) {
      time.value = chosen;
    }
  }

  /* ---------- Rules: each returns a message, or "" when the answer is fine ---------- */

  const rules = {
    name: function () {
      return name.value.trim().length < 2 ? "Enter your name." : "";
    },

    phone: function () {
      const digits = phone.value.replace(/\D/g, "");
      const allowed = /^\+?[\d\s().-]+$/.test(phone.value.trim());

      if (!phone.value.trim()) {
        return "Enter your phone number.";
      }
      return allowed && digits.length >= 8 && digits.length <= 15
        ? ""
        : "Enter a phone number with 8 to 15 digits.";
    },

    date: function () {
      if (!date.value) {
        return "Choose a date.";
      }
      if (date.value < date.min) {
        return "Choose today or a later date.";
      }
      if (date.value > date.max) {
        return "Choose a date within the next " + MONTHS_AHEAD + " months.";
      }
      if (!SERVICE[toDate(date.value).getDay()]) {
        return "We are closed on Mondays. Choose another day.";
      }
      return timesFor(date.value).length === 0
        ? "Today's service is over. Choose another day."
        : "";
    },

    time: function () {
      return time.value ? "" : "Choose a time.";
    },

    guests: function () {
      return guests.value ? "" : "Choose the number of guests.";
    },
  };

  function check(field) {
    const message = rules[field.name]();
    document.getElementById(field.name + "-error").textContent = message;

    if (message) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }

    return message === "";
  }

  /* ---------- Reacting to the visitor ---------- */

  const fields = [name, phone, date, time, guests];

  fields.forEach(function (field) {
    // Check an answer when it is finished, not while it is being typed.
    field.addEventListener("change", function () {
      if (field === date) {
        updateTimes();

        // A new date can make the earlier time error out of date.
        if (time.hasAttribute("aria-invalid") && time.value) {
          check(time);
        }
      }
      check(field);
    });

    // Once an error is showing, remove it as soon as the answer is right.
    field.addEventListener("input", function () {
      if (field.hasAttribute("aria-invalid")) {
        check(field);
      }
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const wrong = fields.filter(function (field) {
      return !check(field);
    });

    if (wrong.length > 0) {
      wrong[0].focus();
      return;
    }

    // FOR A REAL CLIENT: send the answers to a booking service here.

    const day = toDate(date.value).toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    const party = guests.value === "1" ? "1 guest" : guests.value + " guests";

    confirmationText.textContent =
      name.value.trim() + ", " + party + ", " + day + " at " + time.value + ".";
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.focus();
  });

  document
    .getElementById("reservation-reset")
    .addEventListener("click", function () {
      form.reset();
      updateTimes();
      confirmation.hidden = true;
      form.hidden = false;
      name.focus();
    });

  /* ---------- Start ---------- */

  const today = new Date();
  date.min = toFieldValue(today);
  date.max = toFieldValue(
    new Date(
      today.getFullYear(),
      today.getMonth() + MONTHS_AHEAD,
      today.getDate(),
    ),
  );
  updateTimes();
  form.querySelector("[type=submit]").disabled = false;
})();
