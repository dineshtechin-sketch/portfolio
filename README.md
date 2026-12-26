# Dinesh Kumar S — Personal Portfolio Website

A modern dark, responsive, zero-dependency personal portfolio website for **Dinesh Kumar S** (Software Developer • BCA, Hindusthan Arts and Science College).

## Folder Structure

```text
dinesh-portfolio/
├── index.html          # Main semantic HTML5 layout
├── css/
│   └── styles.css      # Modern dark theme, glassmorphism, animations & responsive rules
├── js/
│   ├── data.js         # Single file to customize profile, skills, education & projects
│   └── main.js         # Interactive filtering, search, modal, scroll-spy & contact form
├── assets/
│   ├── favicon.svg     # Geometric DK monogram browser icon
│   └── avatar.svg      # Stylized dark developer monogram illustration
└── README.md           # Step-by-step run, customize & deploy instructions
```

## Features Included

- **Modern dark design** with subtle grid lines, ambient radial glow, glassmorphic cards, and high-contrast indigo/cyan accents
- **Fully responsive** across desktop, tablet, and mobile screens with a collapsible mobile menu drawer
- **Interactive Skills matrix** with category filter tabs (`All`, `Languages`, `Frontend`, `Backend`, `Database & Tools`)
- **Interactive Projects showcase** with:
  - Category filter pills and live keyword search
  - Crisp, offline-ready inline SVG UI mockup previews (no broken external images)
  - Accessible project detail modal (`ESC` or backdrop click to close)
- **Academic timeline** highlighting **BCA — Hindusthan Arts and Science College**
- **Working Contact section** with one-click email copy + toast notification, form validation, and pre-filled `mailto:` draft generation
- **Accessible & fast**: zero build tools required, semantic HTML, keyboard focus rings, and `prefers-reduced-motion` support

---

## Step 1: Run Locally

Because this site uses pure HTML, CSS, and JavaScript, there are **no dependencies to install**.

### Option A — Open directly
Double-click `index.html` to open it immediately in your browser.

### Option B — Run a local server (Recommended)
Open PowerShell inside this folder (`dinesh-portfolio`) and run any one of:

```powershell
# Using Python 3
python -m http.server 5500
```

Then open **http://localhost:5500** in your browser.

*(In VS Code, you can also right-click `index.html` → **Open with Live Server**.)*

---

## Step 2: Customize Your Personal Details

Open **`js/data.js`** in any editor. Almost everything is stored in that single file:

1. **Email & Social links** (`profile.email`, `profile.socials`):
   - Replace `dineshkumar.dev@example.com` with your real email address.
   - Replace `your-username` in GitHub and LinkedIn URLs.
2. **About section** (`about.meta`, `about.paragraphs`, `about.pillars`):
   - Tweak the bio paragraphs if you want to mention your preferred stack, interests, or target role.
3. **Skills** (`skills`):
   - Add, remove, or reorder items and adjust `level` / `score`.
4. **Projects** (`projects`):
   - Replace the starter showcase entries with your real GitHub projects.
   - Fill in `demoUrl` to automatically show the **Live Demo** button on cards and modals.
   - Supported card visual themes: `"indigo"`, `"cyan"`, `"emerald"`, `"violet"`, `"amber"`, `"rose"`.
5. **Education & Milestones** (`education`):
   - Update the graduation year, CGPA (optional), Higher Secondary school, or certifications.
6. **Optional profile photo**:
   - Replace `assets/avatar.svg` with your own photo (e.g., `assets/photo.jpg`) and update the `<img src="...">` path inside `index.html`.

---

## Step 3: Make the Contact Form Send Emails Directly (Optional)

Right now, the form validates inputs and creates a ready-to-send `mailto:` draft so it works with zero setup.

To receive submissions silently in your inbox using **Formspree** (free tier):
1. Create a form at [formspree.io](https://formspree.io/) and copy your endpoint URL (e.g. `https://formspree.io/f/xxxxxxxx`).
2. Add `action="YOUR_ENDPOINT" method="POST"` to `<form id="contact-form">` in `index.html`, and update the submit handler in `js/main.js` to `fetch()` that endpoint.

---

## Step 4: Deploy Free Online

### Option A — GitHub Pages
1. Create a new GitHub repository (for example, `dinesh-portfolio`).
2. Upload all files inside this folder (or run `git init`, `git add .`, `git commit -m "Initial portfolio"`, `git branch -M main`, `git remote add origin <repo-url>`, `git push -u origin main`).
3. Go to **Repository Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `/ (root)`**.
4. Your site will be live at `https://<your-username>.github.io/dinesh-portfolio/`.

### Option B — Netlify Drop (Fastest)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the **`dinesh-portfolio`** folder onto the page.
3. Your portfolio goes live instantly with HTTPS.

### Option C — Vercel
1. Push the folder to GitHub.
2. Import the repository on [vercel.com](https://vercel.com) with **Framework Preset: Other** and click **Deploy**.
