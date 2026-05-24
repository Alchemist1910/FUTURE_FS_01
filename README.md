# Folio – Minimalist Developer Portfolio

A premium, highly responsive, and minimalistic developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**. Inspired by the high-end Folio UI kits, this portfolio features buttery-smooth scrolling, elegant typography, and sleek text-reveal animations.

## 🚀 Features

- **Folio Minimalist Aesthetic:** A stark, high-contrast dark theme focusing on massive typography and ample whitespace.
- **Buttery-Smooth Scrolling:** Integrated with `@studio-freight/lenis` for an "agency-level" smooth scrolling experience across all devices.
- **Premium Animations:** Custom staggered text-reveals built with `motion/react` (Framer Motion v12).
- **Parallax Imagery:** Subtle, performance-optimized scroll-linked image transforms.
- **Fully Responsive:** Fluid typography scaling (`text-5xl sm:text-7xl lg:text-[7rem]`) ensuring the layout never breaks, from mobile phones to ultrawide monitors.
- **Custom Blending Cursor:** A sleek, non-intrusive custom cursor that elegantly mixes with the background (`mix-blend-difference`).

## 🛠️ Tech Stack

- **Frontend Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Motion (Framer Motion v12 API)
- **Smooth Scroll:** Lenis React (`@studio-freight/lenis` / `lenis/react`)
- **Icons:** React Icons (`react-icons/fi`, `react-icons/si`)
- **Typography:** Inter (Sans-serif) & Playfair Display (Serif) via Google Fonts

## 📂 Project Structure

```text
FUTURE_FS_01/
├── public/
│   └── Resume.pdf            # Downloadable resume
├── src/
│   ├── components/
│   │   ├── About.jsx         # Background & Leadership details
│   │   ├── Contact.jsx       # Massive typography contact section
│   │   ├── CustomCursor.jsx  # Interactive dot cursor
│   │   ├── Footer.jsx        # Minimal social links
│   │   ├── Hero.jsx          # Landing section with text reveals
│   │   ├── Navbar.jsx        # Navigation & full-screen mobile menu
│   │   ├── Projects.jsx      # Parallax project showcase
│   │   ├── Resume.jsx        # Editorial timeline of experience
│   │   ├── Skills.jsx        # Categorized tech stack list
│   │   └── UIComponents.jsx  # Reusable RevealText & Loading screen
│   ├── utils/
│   │   └── cn.js             # Tailwind class merge utility (clsx + tailwind-merge)
│   ├── App.jsx               # Main layout orchestrator & Lenis wrapper
│   ├── index.css             # Base CSS, typography, and minimal theme config
│   └── main.jsx              # React DOM entry point
├── package.json
└── vite.config.js
```

## ⚙️ Getting Started

Follow these steps to run the portfolio locally on your machine.

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd FUTURE_FS_01
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **View the app:**
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🎨 Customization

- **Updating the Resume:** Replace the `public/Resume.pdf` file with your updated PDF.
- **Adding Project Images:** In `src/components/Projects.jsx`, replace the placeholder gradient `<div>` blocks with actual `<img>` tags pointing to your project screenshots.
- **Theme Colors:** You can adjust the core dark mode colors by editing the CSS variables in the `@theme` block within `src/index.css`.

## 📄 License

This project is open-source and available under the MIT License.
