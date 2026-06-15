# Kawasaki Ninja H2R - Premium Landing Page

A cinematographic, luxury landing page experience for the Kawasaki Ninja H2R superbike.

## 🚀 Features

- **Next.js 14** - Server components and modern React
- **Tailwind CSS** - Utility-first styling
- **GSAP & ScrollTrigger** - Advanced scroll animations
- **Framer Motion** - Component animations and interactions
- **Fully Responsive** - Mobile, tablet, and desktop optimized
- **Performance Optimized** - Lazy loading, code splitting
- **SEO Optimized** - Meta tags, semantic HTML
- **Preloader** - Smooth page loading experience

## 📋 Project Structure

```
/app                      # Next.js app directory
  layout.jsx            # Root layout
  page.jsx              # Main landing page
  globals.css           # Global styles
/components               # All page sections
  Preloader.jsx         # Loading screen
  HeroSection.jsx       # Hero with video
  Section2.jsx          # Engineered without compromise
  Section3Specs.jsx     # Performance specs
  Section4EngineSound.jsx # Audio player
  Section5Gallery.jsx   # Image gallery with lightbox
  Section6Speed.jsx     # Speed experience
  Section7Aerodynamics.jsx # Technical specs
  Section8Technology.jsx # Technology features
  Section9Details.jsx   # Alternating content sections
  Section10CTA.jsx      # Final call-to-action
  Footer.jsx            # Footer navigation
/lib                      # Utility functions
  animations.js         # GSAP animation helpers
/public                   # Static assets
  /videos              # H2R video files
  /audio               # Engine sound files
  /pictures            # Image assets
tailwind.config.js       # Tailwind configuration
next.config.js          # Next.js configuration
tsconfig.json           # TypeScript configuration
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

### Installation

```bash
# Install dependencies
pnpm install

# Or with npm
npm install
```

### Development

```bash
# Start development server
pnpm dev

# Visit http://localhost:3000
```

### Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## 📦 Dependencies

- **next**: ^14.0.0
- **react**: ^18.3.0
- **gsap**: ^3.12.2 (animations)
- **framer-motion**: ^10.16.4 (component transitions)
- **tailwindcss**: ^3.3.6 (styling)

## 🎬 Sections

1. **Preloader** - Smooth loading screen with progress bar
2. **Hero** - Full viewport video intro
3. **Engineered** - Brand statement section
4. **Specs** - Animated statistics (326 HP, 998cc, etc.)
5. **Engine Sound** - Interactive audio player
6. **Gallery** - Responsive image grid with lightbox
7. **Speed** - Animated speedometer experience
8. **Aerodynamics** - Technical specifications overlay
9. **Technology** - Feature cards with hover effects
10. **Details** - Alternating content blocks
11. **CTA** - Final call-to-action section
12. **Footer** - Navigation and links

## ✨ Animation Features

- Scroll-triggered animations
- Parallax effects
- Fade-in/fade-out transitions
- Scale and rotation animations
- Staggered animations
- Hover effects with smooth transitions
- Counter animations for statistics

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Fluid typography using clamp()
- Touch-friendly interactive elements

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Focus states for interactive elements

## 🔍 SEO Optimization

- Dynamic metadata
- Open Graph tags
- Structured data
- Image optimization
- XML sitemap ready

## 📄 License

© 2026 Kawasaki Premium. All rights reserved.

## 🤝 Contributing

This is a premium brand experience. Modifications should maintain the luxury and performance aesthetic.

## 📞 Support

For issues or questions, contact: info@kawasaki.com
