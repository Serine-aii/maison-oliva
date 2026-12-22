/* CURRENCY
   To change the currency for a client, edit the four settings below,
   then update the amounts in index.html. The amount is the number in value="...".
   This file changes how prices look. It does not convert money.

   Example for euros: symbol "€", position "before", decimals 2, locale "en-IE". */

(function () {
  "use strict";

  const CURRENCY = {
    symbol: "DZD",
    position: "after", // "before" gives €18, "after" gives 18 DZD
    decimals: 0,
    locale: "en-GB", // controls the thousands separator: 2,400 or 2.400
  };

  const formatter = new Intl.NumberFormat(CURRENCY.locale, {
    minimumFractionDigits: CURRENCY.decimals,
    maximumFractionDigits: CURRENCY.decimals,
  });

  document.querySelectorAll(".price").forEach(function (price) {
    const amount = formatter.format(Number(price.value));

    price.textContent =
      CURRENCY.position === "before"
        ? CURRENCY.symbol + amount
        : amount + " " + CURRENCY.symbol;
  });
})();
