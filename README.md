# Elluri Dinesh — Portfolio (Vanilla HTML/CSS/JS)

A premium, Apple-inspired personal portfolio built with **pure HTML5, CSS3, and vanilla JavaScript** — no frameworks, no build step.

## 🗂️ Folder Structure

```
portfolio/
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── images/     ← add your photo here (see "Adding Your Photo")
│   ├── icons/      ← favicon / social icons if you add any
│   └── resume/     ← drop your resume PDF here
└── README.md
```

## 🚀 How to Run

No installation needed — it's plain HTML/CSS/JS.

**Option 1 — just open it:**
Double-click `index.html` to open it in your browser.

**Option 2 — VS Code Live Server (recommended):**
1. Install the "Live Server" extension in VS Code.
2. Right-click `index.html` → **Open with Live Server**.
3. It opens at `http://127.0.0.1:5500` and auto-refreshes when you save changes.

**Option 3 — quick local server:**
```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

## ✨ What's Implemented

- **Preloader** with pulsing "ED" mark on first load
- **Custom cursor** (ring + dot) on desktop/fine-pointer devices only; auto-disabled on touch/mobile
- **Floating gradient orbs** + subtle grid overlay in the hero, Vision-Pro-style ambient blur
- **Glassmorphism** cards throughout (about, skills, contact) using `backdrop-filter`
- **Typing effect** in the hero status chip, cycling through status lines
- **Sticky navbar** that blurs and shrinks on scroll, with active-link highlighting via `IntersectionObserver`
- **Mobile menu** with animated hamburger icon
- **Scroll reveal** (fade + slide-up) on every section using `IntersectionObserver` + `data-reveal` attributes
- **Skill progress bars** that animate in on scroll; "Currently Learning" skills use a status pill instead of a fabricated percentage
- **Interactive timeline** with a pulsing "active" node for your current milestone
- **Copy-to-clipboard** email button with a fallback for older browsers, plus a "Send Email" mailto button
- **Dark mode by default**, light mode toggle persisted in `localStorage`
- Respects `prefers-reduced-motion`; fully keyboard-focusable

## ✏️ Editing Content

Everything text-based lives directly in `index.html` — search for the section by its `id` (`#hero`, `#about`, `#skills`, `#projects`, `#journey`, `#contact`). No data files or build step to worry about.

- **Colors / theme**: edit the CSS variables at the top of `style.css` under `:root` (dark) and `body[data-theme="light"]`.
- **Typing effect lines**: edit the `lines` array inside `initTypingEffect()` in `script.js`.
- **Skill bar values**: edit the inline `style="--val:82%"` on each `.skill-bar span` in `index.html`.

## 🖼️ Adding Your Photo

Replace the placeholder in the About section:

```html
<div class="glass about-photo">
  <span class="mono">ED</span>
</div>
```

with:

```html
<div class="glass about-photo">
  <img src="assets/images/your-photo.jpg" alt="Elluri Dinesh" style="width:100%; height:100%; object-fit:cover; border-radius:28px;" />
</div>
```

## 📄 Adding Your Resume

Drop your PDF into `assets/resume/`, then add a button anywhere, e.g. in the hero:

```html
<a href="assets/resume/Elluri-Dinesh-Resume.pdf" class="btn btn-outline" download>Download Resume</a>
```

## ☁️ Deploying

This is a static site — deploy it anywhere for free:
- **GitHub Pages**: push the folder to a repo, enable Pages in repo settings.
- **Netlify / Vercel**: drag-and-drop the folder onto their dashboard.

## 🧩 Browser Support

Built with modern CSS (`backdrop-filter`, CSS custom properties, `clamp()`) and vanilla JS (`IntersectionObserver`, Clipboard API with a `document.execCommand` fallback). Works in all current versions of Chrome, Edge, Safari, and Firefox.
