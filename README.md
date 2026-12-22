# Maison Oliva

A one-page website for a fictional Mediterranean restaurant, created as a portfolio demonstration. The restaurant, its address, menu, prices and contact details are invented. The reservation form checks the answers but sends nothing.

Built with HTML, CSS and plain JavaScript. There is nothing to install and no build step.

## Features

- Responsive layout for phones, tablets and desktops
- Menu with category filters and one setting for the currency format
- Photo gallery with a full-size viewer (mouse, keyboard and swipe)
- Reservation form with validation and times that follow the opening hours
- Keyboard access, visible focus, and support for reduced motion
- Photos in several sizes, so each screen loads a suitable file

## Run it

Double-click `index.html`. The site opens in your browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All the text, dishes, prices and photos |
| `404.html` | Shown when an address does not exist |
| `css/tokens.css` | Colours, fonts, text sizes and spacing |
| `css/base.css` | Default styles for text, links and images |
| `css/components.css` | Buttons, dishes, form fields, pop-up windows |
| `css/sections.css` | Layout of each section |
| `js/navigation.js` | Phone menu and current-section marker |
| `js/currency.js` | Currency symbol and number format |
| `js/menu-filter.js` | Menu categories |
| `js/lightbox.js` | Full-size photo viewer |
| `js/reservation.js` | Reservation times and form checks |
| `js/demo-notice.js` | Explanation behind the WhatsApp and social buttons |
| `js/reveal.js` | Gentle entrance of the About section |
| `robots.txt` | Lets search engines read the site |

## Adapt it for a client

1. **Colours and fonts:** change the values in `css/tokens.css`. The tab icon, the theme colour in `index.html`, the map and `404.html` hold their own copies.
2. **Text and dishes:** edit `index.html`.
3. **Prices:** edit the settings in `js/currency.js`, then change each amount in `index.html`, both in `value="..."` and in the text beside it. The site does not convert money.
4. **Opening hours:** edit them in `index.html` (the reservations text, the contact table and the footer) and in `SERVICE` in `js/reservation.js`.
5. **WhatsApp and social links:** follow the note at the top of `js/demo-notice.js`.
6. **Reservations:** connect a booking or email service at the marked line in `js/reservation.js`.
7. **Demo labels:** remove the top bar, the notes under the menu, form and map, and the footer note.
8. **Photos:** replace the files in `assets/images/`, keeping the names and proportions, and update the descriptions in `alt="..."`.

## Credits

See `CREDITS.md`.
