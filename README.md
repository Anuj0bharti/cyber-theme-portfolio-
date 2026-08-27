# 🚀 Modern Developer Portfolio & Resume Template

A futuristic, high-performance, and fully responsive **Developer Portfolio & Interactive Resume Template** built with semantic HTML5, modern CSS3 (Glassmorphism & Neon Themes), and vanilla JavaScript.

Anyone can take this code and launch their own high-converting portfolio website in less than **5 minutes**!

---

## ✨ Features Included

- ⚡ **Multi-Theme Switcher:** Seamlessly switch between **Cyber Dark (Default)**, **Midnight OLED**, and **Clean Modern Light**.
- 🌌 **Interactive Constellation Canvas:** Hero section background with live particle physics reacting to cursor movement.
- ⌨️ **Dynamic Typewriter:** Cycles through your professional job titles and specializations automatically.
- 📱 **100% Responsive & Mobile-Ready:** Flawlessly adapts to phones, tablets, laptops, and ultra-wide screens.
- 📄 **ATS-Compliant Printable Resume:** Built-in modal and dedicated [resume.html](resume.html) with clean `@media print` styling for 1-click PDF export.
- 💾 **1-Click Text Resume Download:** Instant generator producing clean plain-text resume files.
- 🏷️ **Filterable Skills & Projects Grid:** Categorized tabs for AI/ML, Web Development, Systems, and IoT.
- 📋 **One-Click Clipboard Copy:** Effortlessly copy email and phone number with animated toast notifications.
- 📬 **Interactive Contact Form:** Validated contact form with simulated dispatch & mailto fallback.

---

## 📁 File Structure

```text
├── assets/
│   └── profile.jpg       <-- 📸 Drop your profile photo here (replace with your picture)
├── index.html            <-- 🌐 Main portfolio single-page web app
├── resume.html           <-- 📄 Standalone printable ATS resume page
├── style.css             <-- 🎨 Styling, CSS variables, themes & print styles
├── script.js             <-- ⚙️ Typewriter roles, particle canvas, filters & config
└── README.md             <-- 📖 Setup and customization guide
```

---

## 🛠️ Quick Start Customization (5-Minute Guide)

### Step 1: Replace the Profile Picture
Place your photo inside the `assets/` folder and name it `profile.jpg` (or change the path in `index.html` line ~190).

---

### Step 2: Edit Your Details in `script.js`
Open `script.js` and edit the `PORTFOLIO_CONFIG` object at the top:

```javascript
const PORTFOLIO_CONFIG = {
  // 1. Your animated typewriter titles
  typewriterRoles: [
    'Software Engineer',
    'Full-Stack Web Developer',
    'AI & Machine Learning Enthusiast',
    'Open Source Contributor'
  ],

  // 2. Your email for contact form fallback
  contact: {
    targetEmail: 'your-email@example.com',
  },

  // 3. Your resume details (used for 1-click text download)
  resumeData: {
    name: 'YOUR NAME',
    phone: '(+1) 555-0199',
    email: 'your-email@example.com',
    github: 'https://github.com/your-username',
    linkedin: 'https://linkedin.com/in/your-profile',
    objective: 'Your professional summary or career objective...',
    // ... update education, skills, and projects here
  }
};
```

---

### Step 3: Edit Your Content in `index.html`
All sections in `index.html` have clear markers:

| Section | Marker in `index.html` | What to Edit |
|---|---|---|
| **Header & Logo** | `<!-- 1. NAVIGATION BAR -->` | Initials & Name in the navbar logo. |
| **Hero Section** | `<!-- 2. HERO SECTION -->` | Your name, status badge, elevator pitch & social links. |
| **About Me** | `<!-- 3. ABOUT ME SECTION -->` | Your background story, 4 pillar highlights & quick profile info. |
| **Skills** | `<!-- 4. TECHNICAL SKILLS SECTION -->` | Duplicate or edit `.skill-card` blocks with your own tech stack. |
| **Projects** | `<!-- 5. FEATURED PROJECTS SECTION -->` | Duplicate or edit `.project-card` blocks and modal popups. |
| **Honors & Certs** | `<!-- 6. ACHIEVEMENTS & CERTIFICATIONS -->` | Edit `.cert-card` items for your hackathons and licenses. |
| **Education** | `<!-- 7. EDUCATION SECTION -->` | Add your degrees/schools in the `.timeline-container`. |
| **Contact** | `<!-- 9. CONTACT SECTION -->` | Update your phone, email, GitHub, and LinkedIn handles. |

---

### Step 4 (Optional): Change Theme Colors in `style.css`
Open `style.css` and customize your primary neon accent colors right at the top:

```css
:root {
  --accent-cyan: #00f2fe;    /* Primary highlight color (buttons, borders) */
  --accent-purple: #9d4edd;  /* Secondary ambient glow */
  --accent-emerald: #10b981; /* Success / status badge color */
  --font-heading: 'Space Grotesk', sans-serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
}
```

---

## 🚀 Free 1-Click Deployment

### Option A: GitHub Pages (Recommended)
1. Create a new GitHub repository named `portfolio` (or `<your-username>.github.io`).
2. Push all these files to your repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. Go to **Repo Settings** -> **Pages** -> Set Source to **`main` branch / `root`** -> Click **Save**.
4. Your website is live at `https://<your-username>.github.io/<repo-name>/` in 60 seconds!


preview available at  https://anuj0bharti.github.io/cyber-theme-portfolio-/

---

### Option B: Vercel / Netlify
1. Drag and drop the folder directly into [Vercel](https://vercel.com) or [Netlify](https://www.netlify.com).
2. It will detect the static files and give you a free live URL immediately!

---

## 📄 License
This template is open-source and free to use for personal and commercial portfolios under the **MIT License**. Feel free to star ⭐ and share!

