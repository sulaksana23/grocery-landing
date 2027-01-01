# Grocery store landing page

A bright one-page website for a neighbourhood grocery store, designed like a supermarket flyer. Plain HTML and JavaScript styled with Tailwind CSS. The built stylesheet is committed, so opening the page needs no build.

![Home page on a computer](docs/images/home.png)

[What's on the page](#whats-on-the-page) | [Flow](#flow) | [Change the content](#change-the-content) | [Put it online](#put-it-online)

> **Sample project.** The shop name, address, products and prices are made up.

## What's on the page

### Weekly offers

Old price, new price and the saving worked out from the two, with the biggest saving first.

![Six weekly offers with prices and savings](docs/images/offers.png)

### Departments

Food, Personal Care and Household Care each have their own colour, so shoppers can find a section at a glance.

![Food, Personal Care and Household Care sections](docs/images/departments.png)

### Visit us

Address with a map and directions, a phone number that starts a call on a phone, and opening hours with today marked.

![Map, address, phone number and opening hours](docs/images/visit.png)

### On a phone

![The page on a phone, in four parts from the top](docs/images/phone.png)

## Flow

How a shopper goes from the website to the store:

![Visitor flow](docs/diagram/visitor-flow.png)

<details>
<summary>Page map</summary>

![Order of the sections on the page](docs/diagram/page-map.png)

</details>

<details>
<summary>Updating the content</summary>

![Steps for changing details, products, offers and the map](docs/diagram/updating-content.png)

</details>

<details>
<summary>From sample to live site</summary>

![Steps from the first review to a live website](docs/diagram/going-live.png)

</details>

All four diagrams can be edited in [draw.io](https://app.diagrams.net) with [grocery-landing.drawio](docs/diagram/grocery-landing.drawio).

## Open it

Download the project and open `index.html` in a browser. After changing classes, run `npm install` once and then `npm run build` to rebuild the stylesheet.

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
| `src/styles.css` | Tailwind theme and base styles |
| `css/styles.css` | Built stylesheet, committed so the page needs no build to run |
| `js/config.js` | Shop details, products and prices |
| `js/app.js` | Builds the offers, departments, hours and map |
| `docs/` | Screenshots and draw.io diagrams |
| `fonts/` | Bowlby One and Figtree, both under the SIL Open Font License |

The drawings were made for this project. No photos or brand material are used.

## Licence

[MIT](LICENSE) for the code and drawings. The fonts keep their SIL Open Font License.
