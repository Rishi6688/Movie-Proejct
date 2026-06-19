<div align="center">

![Allien Banner](assets/banner.svg)

</div>

# Allien — Movie & Event Ticket Booking Platform

A fully client-side ticket booking web application built with pure HTML, CSS, and JavaScript. **Allien** lets users browse currently showing movies and IPL events, watch embedded trailers, read critic reviews, pick seats on an interactive seat map, and complete a payment flow — all without any backend or framework.

---

## Booking Flow

![User Journey Flow](assets/flow.svg)

---

## What I Built

Allien is a multi-page movie ticketing experience that mirrors the core user journey of a real booking platform. The entire app runs in the browser with zero dependencies — no React, no Node, no API calls. Every interaction is handled with vanilla JS and CSS.

---

## Features At A Glance

![Features Overview](assets/features.svg)

---

## Pages & Flow

| File | Purpose |
|---|---|
| `index.html` | Landing page — movie cards with poster, showtime, venue, and a Book Now CTA. Also includes an IPL event banner. |
| `Movie.html` | Toy Story detail page — fullscreen autoplay YouTube trailer as hero background, critic review cards below. |
| `Movie1.html` | Princess and the Frog detail page — same layout with its own trailer and reviews. |
| `book.html` | Interactive seat selection — 100-seat grid (10×10), click to select/deselect, name input, Proceed button. |
| `book1.html` | Alternate seat booking page (Toy Story flow). |
| `ipl.html` | IPL event page with Sold Out state. |
| `pamentgateway.html` | Payment gateway — card/PayPal method toggle, form validation, promo code support (`DISCOUNT10`). |
| `script.js` | Seat grid renderer and booking logic. |
| `style.css` | Shared styles for the seat booking UI (grid layout, seat states). |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 — Flexbox, Grid, custom properties, keyframe-ready transitions |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Inter |
| Media | YouTube iframe embed API |
| Dependencies | **None** |

---

## Project Structure

```
Movie_project/
├── assets/
│   ├── banner.svg           # README header banner
│   ├── flow.svg             # User journey diagram
│   └── features.svg         # Features overview
├── index.html               # Homepage — movie listing + IPL banner
├── Movie.html               # Toy Story detail + trailer + reviews
├── Movie1.html              # Princess and the Frog detail + trailer + reviews
├── book.html                # Seat booking — Princess and the Frog
├── book1.html               # Seat booking — Toy Story
├── ipl.html                 # IPL event page
├── pamentgateway.html       # Payment gateway
├── script.js                # Seat selection logic
├── style.css                # Shared seat-map styles
├── seats.json               # Seat data
└── Logo.png                 # Brand logo / favicon
```

---

## How to Run

No build step. No server required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Rishi6688/Movie-Proejct.git
   cd Movie-Proejct
   ```

2. Open `index.html` in any modern browser:
   ```bash
   # macOS
   open index.html

   # Windows
   start index.html

   # Linux
   xdg-open index.html
   ```

3. Navigate the app — browse movies, pick seats, and complete a mock payment.

---

## User Journey

1. **Landing** (`index.html`) — Browse movies and IPL listings
2. **Movie Detail** (`Movie.html` / `Movie1.html`) — Watch the trailer, read reviews, click **Book Now**
3. **Seat Selection** (`book.html` / `book1.html`) — Click seats to select, enter your name, click **Proceed**
4. **Payment** (`pamentgateway.html`) — Fill in card details, optionally apply promo code `DISCOUNT10`, click **Pay Now**

---

## Author

**Rishi Reddy**
GitHub: [@Rishi6688](https://github.com/Rishi6688)

---

*© 2025 Allien. All Rights Reserved.*
