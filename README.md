# Achintha Perera — Personal Portfolio Website

A modern, responsive personal portfolio website for **Achintha Perera** built with React, Vite, and custom CSS featuring glassmorphism design, dark mode aesthetic, and smooth interactive components.

🔗 **Live Website**: [https://achinthaperera21.github.io/Achintha-Perera-Portfolio/](https://achinthaperera21.github.io/Achintha-Perera-Portfolio/)  
📦 **GitHub Repository**: [https://github.com/AchinthaPerera21/Achintha-Perera-Portfolio](https://github.com/AchinthaPerera21/Achintha-Perera-Portfolio)

---

## 🛠️ Technology Stack

- **Frontend Framework**: React 18
- **Build Tool / Bundler**: Vite 5
- **Styling**: Modern Vanilla CSS (Custom design system, Glassmorphism, CSS variables, Dark Mode)
- **CI/CD & Hosting**: GitHub Actions & GitHub Pages

---

## 📂 Project Structure

```text
Achintha-Perera-Portfolio/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Actions deployment workflow
├── public/
│   ├── CV - Achintha Perera.pdf # Portfolio CV file
│   └── Profile_Photo.jpg        # Profile image
├── src/
│   ├── App.jsx                  # Main portfolio component & content sections
│   ├── main.jsx                 # React entry point
│   └── styles.css               # Global stylesheet & design system
├── index.html                   # HTML template
├── package.json                 # Project dependencies & scripts
├── vite.config.js               # Vite configuration (includes base URL for GH Pages)
└── README.md                    # Project documentation & troubleshooting guide
```

---

## 💻 Local Development Setup

### Prerequisites
- Node.js (v18 or higher recommended)
- npm

### Instructions

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AchinthaPerera21/Achintha-Perera-Portfolio.git
   cd Achintha-Perera-Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Build for production**:
   ```bash
   npm run build
   ```
   The built output will be generated in the `dist/` directory.

5. **Preview the production build locally**:
   ```bash
   npm run preview
   ```

---

## 🚀 Deployment Guide (GitHub Pages via GitHub Actions)

The repository uses **GitHub Actions** for automatic deployment whenever changes are pushed to the `main` branch.

### ⚙️ Key Configuration Files

1. **`vite.config.js`**:
   The `base` property must match the GitHub repository name so asset URLs resolve correctly on GitHub Pages subpaths:
   ```javascript
   export default defineConfig({
     plugins: [react()],
     base: '/Achintha-Perera-Portfolio/',
   });
   ```

2. **`.github/workflows/deploy.yml`**:
   Builds the project using `npm run build`, uploads the `dist/` folder as an artifact, and deploys it to GitHub Pages automatically.

---

## 🔍 Troubleshooting & Issue Resolution Guide

Bookmark this section to quickly diagnose and fix common deployment or rendering issues!

### 🚨 Issue 1: Blank / White Screen on Deployed Website
- **Symptom**: Opening `https://achinthaperera21.github.io/Achintha-Perera-Portfolio/` displays a blank white screen with no errors visible directly.
- **Root Cause**: GitHub Pages is configured to **"Deploy from a branch"** (serving raw source files like `index.html` referencing uncompiled `/src/main.jsx`) instead of using **"GitHub Actions"**.
- **Fix**:
  1. Open your repository on GitHub.
  2. Go to **Settings** ➔ **Pages**.
  3. Under **Build and deployment** ➔ **Source**, change the dropdown from **"Deploy from a branch"** to **"GitHub Actions"**.
  4. Save the changes. The next push or workflow run will deploy the built bundle (`dist/`), resolving the blank screen.

---

### 🚨 Issue 2: Broken Image / CV Download 404 Errors on GitHub Pages
- **Symptom**: Profile photo or CV download link fails to load or returns a 404 on the live site.
- **Root Cause**: Missing or incorrect `base` configuration in `vite.config.js`, or using absolute paths starting with `/` (e.g. `/Profile_Photo.jpg` instead of imported assets).
- **Fix**:
  - In `App.jsx`, import assets from `../public/`:
    ```javascript
    import profilePhoto from '../public/Profile_Photo.jpg';
    import cvFile from '../public/CV - Achintha Perera.pdf';
    ```
  - Use `{profilePhoto}` and `{cvFile}` variables in your JSX elements so Vite automatically computes the correct URL with the repository base path.

---

### 🚨 Issue 3: Dual Workflow / Duplicate Deployment Jobs
- **Symptom**: You see two competing workflows in the GitHub Actions tab (`Deploy Portfolio to GitHub Pages` and `pages build and deployment`).
- **Root Cause**: Setting `enablement: true` in `actions/configure-pages@v5` inside `.github/workflows/deploy.yml` can force GitHub to auto-trigger its built-in branch deployment alongside your workflow.
- **Fix**: Keep `.github/workflows/deploy.yml` step clean without `enablement: true`:
  ```yaml
  - name: Setup Pages
    uses: actions/configure-pages@v5
  ```

---

## 📝 Updating Content & Maintenance

- **Bio / About Section**: Edit `src/App.jsx` in the `#about` section.
- **Experience / Projects / Arsenal**: Modify data objects at the top of `src/App.jsx`.
- **CV / Resume Update**: Replace `public/CV - Achintha Perera.pdf` with the updated PDF file.
- **Styles & Colors**: Custom CSS variables are defined at the top of `src/styles.css` under `:root`.

---

## 📄 License

This repository is maintained by **Achintha Perera**.
