# Lenovo LOQ (2026) — Premium Gaming Laptop Landing Page

A premium, interactive product landing page dedicated to the newest top-end model of the **Lenovo LOQ (2026) Gaming Laptop**. 

🌐 **Live Deployment**: [https://sudo-get-akshay.github.io/lenovo-loq-landing/](https://sudo-get-akshay.github.io/lenovo-loq-landing/)

---

## ✨ Features

### 🖥️ Full-Bleed Cinematic Hero Page
- Spans the full viewport width and height using a custom premium isometric render.
- Combines a smooth horizontal dark overlay to ensure maximum contrast and readability for left-aligned white typography.
- Features a floating glassmorphic starting price tag (`₹89,999`) with a direct-scroll configure link.

### 🎮 Custom Real-Time Laptop Configurator
- Allows users to customize specifications dynamically (GPU, RAM, Chassis Finish).
- **GPU Selection**: Standard RTX 4060 (Included) or RTX 4050 (saves `₹12,000`).
- **RAM Selection**: Standard 32GB DDR5 (Included) or 16GB DDR5 (saves `₹7,000`).
- **Chassis Swatches**: Real-time finish toggling between *Luna Grey* and *Storm Grey*.
- **Dynamic Math**: Calculates prices instantly, formats to Indian Rupees (`₹`) using local comma-grouping (`en-IN` standard), updates selection summary text, and simulates transactional order callbacks.

### 📐 Multi-POV Chassis Gallery
- Slideshow gallery featuring high-resolution captures of the laptop from different angles:
  1. **Isometric Presentation** (Chassis curves and layout profile)
  2. **Front POV** (High-framerate gaming display and 4-zone backlit keyboard)
  3. **Top Closed Profile** (Metallic cover lid)
  4. **Side Exhaust Profile** (Slim silhouette and signature blue venting fins)
- Set to `object-fit: cover` with centered alignment to fill the viewport boxes completely while maintaining crisp, unclipped laptop geometry.

### 🤖 Bento Grid Highlights
- Spotlight-style cards illustrating key cooling and gaming specifications.
- Features the **Lenovo LA1 AI Chip** card showcasing a custom microchip close-up visual.
- Highlights the **Hyperchamber Thermal Design** spinning opposite dual-fans that pull cool air and push exhaust out the rear deck.

---

## 🛠️ Tech Stack & Design Tokens
- **Core Structure**: HTML5 (semantic layout tags, accessible form structures).
- **Styling Engine**: Vanilla CSS3 (custom CSS variables, linear gradients, custom border-beam rotating keyframes, glassmorphism, responsive media breakpoints).
- **Interactive Engine**: Vanilla JavaScript (ES6 spotlight mouse tracking, active state handlers, sliding gallery track indexes, and mathematical price calculations).
- **Localization**: Structured explicitly in English and priced in Indian Rupees (INR / ₹).

---

## 🚀 Local Development

To run the project locally without caching issues, start a development server with caching disabled (e.g., using `http-server`):

1. **Install Dependencies**:
   ```bash
   npm install -g http-server
   ```
2. **Start Dev Server**:
   ```bash
   http-server -p 8082 -c-1
   ```
3. Open `http://localhost:8082` in your browser.
