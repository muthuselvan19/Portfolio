# MUTHUSELVAN — Developer Portfolio

Personal portfolio website for **MUTHUSELVAN** (B.E CSE · Software Developer Trainee at Flattrade Broking Pvt. Ltd., Chennai, Tamil Nadu), built with **React** and **Vite**.

## Built With

- **React 18** (`react`, `react-dom`)
- **Vite 6** (`@vitejs/plugin-react`)
- **Lucide React** (`lucide-react`)
- **Custom CSS** with Light/Dark themes (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`)

## Features

- **Clean Hash-Free Navigation**: Smooth scrolling across sections without `#` hashes in the URL bar, paired with a top scroll-progress bar and active section indicator.
- **Dark & Light Theme Toggle**: Persisted in `localStorage` with a custom `MS` SVG favicon (`public/favicon.svg`).
- **Interactive Hero Card**: Rotating role title and clickable `profile.json` / `stack.go` tabs.
- **Interactive Sections**:
  - **About**: Clickable capability pillars revealing matching tech tags and quick navigation chips.
  - **Skills**: Filterable categories (`All`, `Frontend`, `Backend`, `CS`) with expandable 1-line usage details on click.
  - **Projects**: **Bus Booking App** (`Vue.js`, `Golang`) and **Food Booking App** (`React`, `Node.js`) with expandable stack details and optional `repoUrl` links.
  - **Experience & Education**: Timeline covering Flattrade Broking Pvt. Ltd. and St. Joseph's College of Engineering and Technology, Thanjavur.
  - **Contact**: One-click copy for Email and Phone with toast notification, plus a `mailto:` inquiry form.
- **Responsive & Accessible**: Adapts cleanly across desktop, tablet, and mobile with subtle dim card-hover spotlight effects and `prefers-reduced-motion` support.

## Project Structure

```text
Portfolio/
├── public/
│   └── favicon.svg              # Custom MS browser tab icon
├── src/
│   ├── components/
│   │   ├── About.jsx            # Bio, clickable chips, and interactive pillars
│   │   ├── Contact.jsx          # Direct contact cards, copy toast, and form
│   │   ├── Experience.jsx       # Work and education timeline
│   │   ├── Footer.jsx           # Footer links, social icons, and back-to-top
│   │   ├── Hero.jsx             # Split hero and interactive profile/stack card
│   │   ├── Navbar.jsx           # Sticky navbar, theme toggle, mobile drawer
│   │   ├── Projects.jsx         # Project cards with expandable stack details
│   │   ├── Skills.jsx           # Filterable & expandable technical skills
│   │   └── SocialIcon.jsx       # Shared icon mapper and SocialLinks component
│   ├── data/
│   │   └── portfolioData.js     # Centralized content and configuration
│   ├── hooks/
│   │   └── usePortfolioEffects.js # Smooth scroll, reveal, spotlight & scroll hooks
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

1. Install dependencies (requires **Node.js 18+**):
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```
4. Preview the production build locally:
   ```bash
   npm run preview
   ```

## Customizing Content

Update [src/data/portfolioData.js](src/data/portfolioData.js) to edit:
- **Personal details**: Name, availability status, role summary, location, email, and phone
- **Social links**: LinkedIn, GitHub (`https://github.com/muthuselvan19`), and Email
- **About & Pillars**: Bio paragraphs and capability cards with tags
- **Skills**: Categories, tags, and expandable detail notes
- **Projects**: Title, description, tech stack, highlights, and `repoUrl` (leave `repoUrl: ''` empty until pushed to GitHub)
- **Experience & Education**: Timeline entries and highlights
