# Will You Love Me? ✨🌙

A romantic, interactive static website designed as a **Starry Midnight Scrapbook & Candlelight Love Notes** keepsake — built with HTML5, CSS3, and Vanilla JavaScript, ready for **GitHub Pages**.

## Project Structure

- `index.html` — Starry midnight landing page ("Will you love me? 🥺") with taped Polaroid Starlight Bunny GIFs, progressive YES button growth, and shooting-star celebration
- `gifts.html` — Midnight Keepsake Shelf with three distinct surprises: Taped Polaroid Stack, Twilight Vinyl Sleeve, and Wax-Sealed Parchment Folder
- `css/style.css` — Midnight sky & parchment styling (`#141022`–`#23193A`, `#FFF6EA`, `#FFD27D`, `#FF6B93`, `#C9B6FF`), `Fraunces` / `Plus Jakarta Sans` / `Nunito` / `Caveat` typography, animations, and responsive mobile/desktop layout
- `js/landing.js` — Starfield/firefly generator, `LANDING_CONFIG` NO-click sequence, progressive YES growth, and shooting-star celebration transition
- `js/gifts.js` — `GIFTS_CONFIG`, wide Polaroid scrapbook gallery + Lightbox, Spotify embedded music keepsake (`"Last Night on Earth"`), and 3D wax-sealed envelope love letter
- `assets/gifs/` — Cute animated Starlight Bunny reaction GIFs (`happy.gif`, `confused.gif`, `pout.gif`, `begging.gif`, `crying.gif`, `heartbroken.gif`, `pleading.gif`, `determined.gif`, `celebration.gif`)
- `assets/images/` — `album-art.png` and `memories/` photos

## How to Customize

1. **Greeting & NO button messages**: Edit `LANDING_CONFIG` in `js/landing.js` (and initial text in `index.html`).
2. **Animated GIFs**: Replace any file in `assets/gifs/` (or update paths in `LANDING_CONFIG` in `js/landing.js`).
3. **Our Pictures**: Put your photos in `assets/images/memories/` and update `GIFTS_CONFIG.memories` in `js/gifts.js`.
4. **Our Song ("Last Night on Earth")**: Embedded in Gift 2 via `GIFTS_CONFIG.song` inside `js/gifts.js` (you can change the `embedUrl` / title / note anytime).
5. **Love Letter**: Edit `GIFTS_CONFIG.letter` in `js/gifts.js`.

## Publishing on GitHub Pages

1. Push all files (including `index.html`, `gifts.html`, `css/`, `js/`, and `assets/`) to your GitHub repository.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select your main branch (e.g. `main`) and `/ (root)` folder, then click **Save**.
5. Wait ~1–2 minutes and open the published `https://<username>.github.io/<repo-name>/` URL!
