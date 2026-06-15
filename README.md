# Kawasaki Ninja H2R - Premium Landing Page

A cinematographic, luxury landing page experience for the Kawasaki Ninja H2R superbike. Built with modern web technologies for maximum performance and stunning visual effects.

## 🚀 Features

- **Vite** - Lightning-fast build tool and dev server
- **React 18** - Modern component-based architecture
- **Tailwind CSS** - Utility-first styling system
- **GSAP & ScrollTrigger** - Advanced scroll-triggered animations
- **Framer Motion** - Smooth component transitions and interactions
- **Fully Responsive** - Optimized for mobile, tablet, and desktop
- **High Performance** - Fast load times and smooth animations
- **Modern Typography** - Syne and Space Mono fonts for premium feel

## 📋 Project Structure

```
/src
  main.jsx              # React entry point
  vite-env.d.ts        # Vite environment types
  /app
    layout.jsx         # Root layout component
    page.jsx           # Main landing page
    globals.css        # Global styles and animations
  /components          # All page sections
    Navbar.jsx         # Navigation header
    HeroSection.jsx    # Hero with video background
    Section2.jsx       # "Engineered Without Compromise"
    Section3Specs.jsx  # Performance specifications
    Section4EngineSound.jsx # Audio player with visualizer
    Section5Gallery.jsx    # Masonry image gallery
    Section6Speed.jsx      # Speed experience section
    Section7Aerodynamics.jsx # Technical aerodynamics
    Section8Technology.jsx  # Technology features
    Section9Details.jsx     # Detail information blocks
    Section10CTA.jsx        # Call-to-action section
    Footer.jsx         # Footer navigation
/public                # Static assets
  /audio              # Engine sound files
  /pictures           # H2R motorcycle images
  favicon.svg         # Motorcycle icon favicon
.vscode/settings.json # VS Code configuration
tailwind.config.js    # Tailwind CSS config
vite.config.js        # Vite configuration
tsconfig.json         # TypeScript configuration
postcss.config.js     # PostCSS configuration
```

## 🎨 Design System

### Colors

- **Black Pure**: `#000000` - Main background
- **Black Dark**: `#111111` - Secondary background
- **Kawasaki Green**: `#69BE28` - Primary accent
- **White**: `#FFFFFF` - Text and elements

### Typography

- **Display Font**: Syne (ExtraBold for headlines)
- **Body Font**: Space Mono (Monospace for content)

## 🚀 Getting Started

### Prerequisites

- Node.js 16.x or higher
- pnpm (recommended) or npm

### Installation

```bash
# Clone the repository
git clone https://github.com/jesusmandev/landing-page-of-motorbike.git
cd kawasaki-h2r

# Install dependencies with pnpm
pnpm install

# Or with npm
npm install
```

### Development

```bash
# Start development server
pnpm dev

# Visit http://localhost:5173
```

### Build & Deploy

```bash
# Build for production
pnpm build

# Preview production build
pnpm preview

# Deploy to GitHub Pages
pnpm run deploy
```

## 📦 Dependencies

### Runtime Dependencies

- **react**: ^18.3.0 - React library
- **react-dom**: ^18.3.0 - React DOM rendering
- **gsap**: ^3.12.2 - Animation and ScrollTrigger
- **framer-motion**: ^10.16.4 - Component transitions
- **tailwindcss**: ^3.3.6 - Utility-first CSS
- **clsx**: ^2.0.0 - Conditional classnames
- **gh-pages**: ^6.3.0 - GitHub Pages deployment

### Dev Dependencies

- **vite**: ^8.0.16 - Build tool and dev server
- **@vitejs/plugin-react**: ^6.0.2 - React support for Vite
- **autoprefixer**: ^10.4.16 - CSS vendor prefixes
- **postcss**: ^8.4.31 - CSS processing
- **eslint**: ^8.52.0 - Code linting
- **@types/react**: ^18.2.0 - React TypeScript types
- **@types/react-dom**: ^18.2.0 - React DOM TypeScript types

## 🎬 Sections (12 Components)

1. **Navbar** - Navigation header with smooth scrolling
2. **HeroSection** - Full viewport video intro with animated text overlays
3. **Section2** - "Engineered Without Compromise" brand statement with parallax effects
4. **Section3Specs** - Animated statistics cards (326 HP, 998cc engine displacement, etc.)
5. **Section4EngineSound** - Interactive audio player with visual feedback
6. **Section5Gallery** - Responsive masonry image grid
7. **Section6Speed** - Animated speedometer showing 0-400 km/h performance
8. **Section7Aerodynamics** - Technical specifications with overlay design
9. **Section8Technology** - Feature cards showcasing advanced tech
10. **Section9Details** - Alternating content blocks with rich descriptions
11. **Section10CTA** - Final call-to-action section
12. **Footer** - Navigation links and brand information

## ✨ Animation Features

- **GSAP ScrollTrigger** - Scroll-triggered animations for immersive experience
- **Parallax Effects** - Depth perception with layered element movement
- **Fade & Scale Animations** - Smooth entrance and exit effects
- **Staggered Animations** - Sequential animations on element groups
- **Hover Effects** - Interactive feedback on all clickable elements
- **Counter Animations** - Animated statistics and metrics
- **SVG Animations** - Animated speedometer and graphics
- **Framer Motion Transitions** - Component state change animations

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Fluid typography using clamp()
- Touch-friendly interactive elements

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance (WCAG AA)
- Focus indicators on interactive elements
- Responsive touch targets
- Screen reader friendly

## 🔍 Performance

- Optimized bundle size with Vite
- Fast development server with HMR
- Lazy-loaded images and components
- CSS-in-JS minimization
- Tree-shaking of unused code
- Efficient animations using GPU acceleration

## 📄 License

© 2026 Kawasaki Premium. All rights reserved. This project is a premium landing page experience created for the Kawasaki Ninja H2R superbike.

## 🌐 Live Demo

View the live landing page: [https://jesusmandev.github.io/landing-page-of-motorbike](https://jesusmandev.github.io/landing-page-of-motorbike)

## 🤝 Contributing

This is a premium brand experience. Modifications should maintain the luxury, performance, and cinematographic aesthetic of the Kawasaki Ninja H2R brand.

## 📝 Environment Setup

Make sure you have the following configuration in your `.vscode/settings.json`:

```json
{
  "css.lint.unknownAtRules": "ignore",
  "tailwindCSS.emmetCompletions": true
}
```

## 🛠️ Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build locally
- `pnpm deploy` - Deploy to GitHub Pages
