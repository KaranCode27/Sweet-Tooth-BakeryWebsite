# Sweet Tooth - Bakery & Sweet Shop Website

A responsive, modern e-commerce storefront for an artisan bakery and sweet shop. This website is built as an academic portfolio project for **MCA Semester 1**, demonstrating responsive layout design, local state management, and modern frontend scripting using pure HTML, CSS, and JavaScript.

---

## 🚀 Key Features

*   **Modular Layout Architecture**: Uses a centralized `includes.js` module to dynamically load and inject the site's header and footer across all pages, ensuring clean code reuse.
*   **Dynamic Data Simulation**: Simulates database retrieval by fetching individual category pages (`cakes.html`, `sweets.html`, etc.) in the background via asynchronous `fetch` APIs and parsing product attributes using `DOMParser()`.
*   **Fully Functional Shopping Cart**:
    *   Adds, updates, and removes items dynamically.
    *   Calculates total pricing, demo discounts (20% Off), and savings values in real-time.
    *   Persists cart state across sessions using client-side `localStorage`.
*   **Search, Filter, & Sort Engine**: Filter products dynamically by category, execute real-time textual search queries, and sort items by price (low-to-high, high-to-low) or name.
*   **Interactive Gallery Showcase**: Features tabbed category filters with CSS scale and opacity transitions for smooth grid animation.
*   **Responsive Web Design (RWD)**: Optimized for devices of all sizes (mobiles, tablets, and desktops) using fluid CSS Flexbox and Grid layouts.

---

## 🛠️ Technology Stack

*   **Markup**: HTML5 (semantic elements for SEO and accessibility)
*   **Styling**: Vanilla CSS3 (Custom Grid layouts, transition transitions, and hover animations)
*   **Scripting**: Vanilla ES6+ JavaScript (Fetch API, DOMParser, Web Storage API)
*   **Iconography**: FontAwesome v6.4.0

---

## 📂 Project Structure

```text
Sweet-Tooth-BakeryWebsite/
│
├── css/                  # Page-specific styling stylesheets
│   ├── about.css
│   ├── cart.css
│   ├── contact.css
│   ├── gallery.css
│   ├── home.css
│   ├── login.css
│   └── shop.css
│
├── images/               # High-quality asset library for products
│   └── [product and hero images...]
│
├── index.html            # Main Landing / Home page
├── shop.html             # Online Storefront
├── cart.html             # Cart details & simulated checkout
├── gallery.html          # Interactive products showcase
├── about.html            # Brand history & chef detail page
├── contact.html          # Dynamic contact form & store locator
├── login.html            # User login simulation
│
├── header.html           # Header layout template
├── footer.html           # Footer layout template
│
# Simulated database nodes (containing data attributes)
├── bakery.html
├── cakes.html
├── chocolates.html
├── savouries.html
└── sweets.html
```

---

## 💻 How to Run Locally

Because the project dynamically fetches product category nodes using the browser's `fetch()` API, running files directly using the `file://` protocol may cause CORS restrictions in modern browsers. 

To run the application locally without issues:

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/KaranCode27/Sweet-Tooth-BakeryWebsite.git
    cd Sweet-Tooth-BakeryWebsite
    ```

2.  **Serve the files locally**:
    *   If using **VS Code**, install the **Live Server** extension, open the directory, and click **"Go Live"** in the bottom-right corner.
    *   Alternatively, if you have Python installed, run this command in your terminal:
        ```bash
        python -m http.server 8000
        ```
        Then, open `http://localhost:8000` in your web browser.
