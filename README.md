# Grocery store landing page

A bright one-page website for a neighbourhood grocery store, designed like a supermarket flyer. Plain HTML, CSS and JavaScript, with no build step.

![Desktop view](docs/desktop.png)

> **Sample project.** The shop name, address, products and prices are made up.

## What's on the page

- **Weekly offers** with old price, new price and a saving worked out from the two
- **Three departments:** Food, Personal Care and Household Care, each with its own colour
- **Address and map,** with a button for directions
- **Opening hours,** with today marked and "Open today" at the top of the page
- **Contact number** that starts a call on a phone

![Phone view](docs/phone.png)

## Open it

Download the project and open `index.html` in a browser.

## Change the content

Everything the shop owner needs is in [`js/config.js`](js/config.js): shop name, address, phone, hours, products and prices.

- Give a product a `was` price to move it into the weekly offers.
- Set `mapQuery` to the real address to replace the drawn map with a live Google Map.

## Put it online

Upload the whole folder to any web hosting, including PHP hosting. Nothing needs installing on the server.

## Files

| Path | What it holds |
| --- | --- |
| `index.html` | Page structure and drawings |
| `css/styles.css` | Colours, type and layout |
| `js/config.js` | Shop details, products and prices |
| `js/app.js` | Builds the offers, departments, hours and map |
| `fonts/` | Bowlby One and Figtree, both under the SIL Open Font License |

The drawings were made for this project. No photos or brand material are used.

## Licence

Copyright © 2026 the repository owner. All rights reserved.
