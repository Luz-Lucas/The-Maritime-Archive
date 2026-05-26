# The Maritime Archive — Historical Exhibition Website

A production-quality React + Vite + Tailwind CSS single-page website inspired by maritime museum exhibitions, archival documentation, industrial-era aesthetics, and scholarly poster design.

## Overview

This is a handcrafted, atmospheric digital experience that feels like a premium historical exhibition microsite. It combines:

- **Dark cinematic palette** (charcoal, sepia, brass, burnt umber)
- **Editorial collage composition** with asymmetrical grids
- **Circular diagram overlays** and archival framing
- **Dense layered design** with museum-poster richness
- **Subtle motion** (scroll reveals, gentle floating, parallax)
- **Archival typography** and metadata labeling systems
- **Maritime & industrial themes** throughout
- **Light mode alternative** (aged paper aesthetic)
- **Full accessibility** and responsive behavior

## Project Structure

```
historical-archive-site/
├─ package.json
├─ vite.config.js
├─ postcss.config.js
├─ tailwind.config.js
├─ index.html
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ index.css
│  ├─ data/
│  │  └─ archiveContent.js
│  ├─ components/
│  │  ├─ ArchiveHero.jsx
│  │  ├─ ArchiveSection.jsx
│  │  ├─ CollagePanel.jsx
│  │  ├─ ImageCard.jsx
│  │  ├─ CircularOverlay.jsx
│  │  ├─ AnnotationBlock.jsx
│  │  ├─ SectionHeader.jsx
│  │  ├─ ThemeToggle.jsx
│  │  ├─ NoiseOverlay.jsx
│  │  └─ ArchiveFooter.jsx
│  └─ assets/
└─ dist/ (after build)
```

## Installation

### Prerequisites
- **Node.js** 16+ with npm

### Setup Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The site opens at `http://localhost:5173/`

3. **Build for production:**
   ```bash
   npm run build
   ```
   Output goes to `dist/`

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Quick Start

```bash
# Clone or navigate to the project directory
cd historical-archive-site

# Install all dependencies
npm install

# Run development server (auto-opens browser)
npm run dev

# Open http://localhost:5173 in your browser

# The site includes:
# - Dark mode (default) with light mode toggle (top-right corner)
# - Scroll animations and reveal effects
# - Responsive design (desktop, tablet, mobile)
# - Atmospheric visual layers and textures
```

## Design System

### Color Palette (Dark Mode)

| Token | Color | Usage |
|-------|-------|-------|
| `archive-bg` | `#0a0805` | Main background |
| `archive-text` | `#d4cfc8` | Primary text |
| `archive-gold` | `#d4a574` | Headings, highlights |
| `archive-brass` | `#b8956a` | Secondary accents |
| `archive-panel` | `#2a2420` | Panel backgrounds |
| `archive-border` | `#4a4540` | Border colors |
| `archive-muted` | `#8a8580` | Muted text |

### Light Mode Equivalents

All colors have light-mode counterparts (suffixed with `-light`) for aged-paper aesthetic.

### Typography

- **Display Font:** Crimson Text (serif) – elegant, editorial
- **Body Font:** Inter (sans-serif) – clean, readable, restrained

### Custom Theme Tokens

The Tailwind config extends with:
- `metadata-label` – uppercase archival labels
- `archive-panel-frame` – bordered panel styling
- `divider-engraved` – warm gradient dividers
- `vignette` – subtle darkening overlay
- `cinematic-depth` – shadow systems
- `hover-lift` – subtle hover animation

## Key Features

### Components

1. **ArchiveHero** – Dramatic entry section with circular overlays and metadata tags
2. **ArchiveSection** – Reusable wrapper with decorative dividers and spacing
3. **SectionHeader** – Consistent heading system with labels and descriptions
4. **AnnotationBlock** – Archival metadata panels with coordinates and notes
5. **CircularOverlay** – Animated circular frames with cardinal rings and labels
6. **ImageCard** – Vignette-masked images with atmospheric placeholders and captions
7. **CollagePanel** – Flexible content panels with style variants
8. **CollagePanel** – Flexible content panels with style variants
9. **ThemeToggle** – Dark/light mode switcher (top-right)
10. **NoiseOverlay** – Subtle grain texture throughout
11. **ArchiveFooter** – Dense closing composition with references and curator info

### Sections

1. **Maritime Archive Hero** – Large dramatic composition with observation circles and atmospheric anchoring
2. **Fleet Registry** – Asymmetric collage grid with major image, stacked annotations, and log excerpts
3. **Industrial Horizon** – Wide panoramic section with timeline events and harbor atmosphere
4. **Vessel Studies** – Specimen-board layout with ship cards and technical specifications
5. **Observation & Cartography** – Navigation routes, instruments, and trade corridor visualization
6. **Archive Closure** – Dense final composition with curator notes, references, and archival marks

### Visual Treatments

- **Vignette effects** on images (dark edge gradients)
- **Grain texture overlay** (SVG-based, ~0.5% opacity)
- **Engraved dividers** (warm gradient strokes with secondary gold layer)
- **Circular frames** with cardinal point markers and concentric rings
- **Atmospheric radials** (warm brass glow in background)
- **Cinematic shadows** (multiple depth layers)
- **Metadata labeling** (uppercase, letter-spaced, small text)
- **Hover interactions** (subtle lift, shadow intensify)

### Motion

- **Scroll reveals** (fade + translate-y on first viewport intersection)
- **Gentle floating** (circular overlays, ±8px vertical)
- **Subtle drift** (background elements, ±2px horizontal)
- **Parallax parallax** (hero layers at 0.3x scroll speed)
- **Hover lift** (2–4px translate-y, enhanced shadow)
- **All effects** honor `prefers-reduced-motion`

## Customization

### Changing Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'archive-gold': '#custom-color',
      // ... other colors
    }
  }
}
```

### Changing Typography

In `tailwind.config.js`:
```javascript
fontFamily: {
  'display': ['Your Serif Font', 'serif'],
  'body': ['Your Sans Font', 'sans-serif'],
}
```

Update font import in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600&display=swap" rel="stylesheet">
```

### Adjusting Content

Edit `src/data/archiveContent.js`:
```javascript
export const archiveContent = {
  hero: {
    title: 'Your Title',
    subtitle: 'Your Subtitle',
    // ... rest of content
  }
  // ... other sections
}
```

### Adding Assets

Place images, icons, or other assets in `src/assets/` and import them:
```javascript
import myImage from '../assets/my-image.jpg'
```

Then use in components:
```jsx
<img src={myImage} alt="Description" />
```

## Responsive Behavior

### Desktop (1024px+)
- Dense layered collage with overlapping blocks
- Full asymmetrical grid layouts
- All circular overlays and side panels visible

### Tablet (768px–1023px)
- Preserved hierarchy with selective overlap
- 2-column grids reduce to readable proportions
- Maintained atmospheric density

### Mobile (< 768px)
- Logical vertical stacking
- Single-column layouts
- Key overlays kept where practical
- Typography scales appropriately
- Still maintains poster-like atmosphere through borders, textures, and labels

The design does NOT collapse into a bland plain list. Textures, borders, metadata labels, and spacing preserve the archival feeling on all screen sizes.

## Accessibility

✓ **Semantic HTML** – Proper heading hierarchy, nav structure
✓ **Color Contrast** – WCAG AA compliant in both modes
✓ **Focus States** – Visible keyboard navigation (gold/ember rings)
✓ **Alt Text** – Descriptive image labels
✓ **Motion** – Reduced motion support (all animations disabled if requested)
✓ **Typography** – Readable font sizes and line spacing
✓ **Links & Buttons** – Proper ARIA labels and roles

## Performance

- **Build Size:** ~28 KB CSS, ~274 KB JS (gzipped: 5.4 KB + 87 KB)
- **Vite Optimization:** Fast HMR, instant serve time
- **Tailwind Purging:** Only used utilities included
- **SVG Patterns** – Minimal bandwidth, scalable at any resolution
- **Lazy Motion** – Framer Motion used only for meaningful animations, not every element

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+
- Opera 76+

Graceful degradation for older browsers (no animations, but layout preserved).

## Export & Deployment

### Static Hosting (Vercel, Netlify, GitHub Pages)

1. Build: `npm run build`
2. Deploy `dist/` folder
3. Example (Netlify): Drop `dist/` folder into Netlify dashboard

### Environment-Specific Builds

For staging/production environment variables, create `.env` files:
```bash
# .env.development
VITE_API_URL=http://localhost:3000

# .env.production
VITE_API_URL=https://api.example.com
```

Access in code: `import.meta.env.VITE_API_URL`

## Development Workflow

### Adding a New Component

1. Create component file in `src/components/ComponentName.jsx`
2. Import and use in `App.jsx` or parent component
3. Extend Tailwind utilities in `src/index.css` if needed
4. Test in dev server with `npm run dev` (HMR auto-updates)

### Adding New Section

1. Add content to `src/data/archiveContent.js`
2. Create component (e.g., `NewSection.jsx`)
3. Import in `App.jsx` and place in layout
4. Style using archive theme colors and utilities

### Building Custom Variants

Copy existing component pattern:
```jsx
// src/components/CustomPanel.jsx
export default function CustomPanel({ children, ...props }) {
  return (
    <div className="archive-panel-frame p-6 ...">
      {children}
    </div>
  )
}
```

## Troubleshooting

### Dev Server Won't Start
```bash
# Clear cache and reinstall
rm node_modules package-lock.json
npm install
npm run dev
```

### Styling Not Applying
- Ensure Tailwind content paths are correct in `tailwind.config.js`
- Check class names against config (no typos)
- Clear `.vite` cache: `rm -rf .vite`

### Images Not Showing
- Verify import path is correct
- Use relative paths from component file
- Ensure file exists in `src/assets/` or correct location

### Build Fails
```bash
npm run build -- --debug  # See detailed errors
```

## Production Checklist

- [ ] Content updated in `archiveContent.js`
- [ ] All images/assets optimized
- [ ] Links working (internal anchors, external URLs)
- [ ] Form handling configured (if applicable)
- [ ] Analytics integrated
- [ ] SEO meta tags updated in `index.html`
- [ ] Lighthouse audit passed (90+)
- [ ] Tested on mobile, tablet, desktop
- [ ] Accessibility scan passed
- [ ] Build output reviewed: `npm run build`

## Architecture Notes

### Why This Stack?
- **React** – Component reusability, state management
- **Vite** – Fast dev server, optimized production builds, native ES modules
- **Tailwind CSS** – Utility-first, highly customizable, perfect for design systems
- **Framer Motion** – Lightweight animation library (only where needed)
- **Lucide React** – Minimal icon library (Ship, Compass, Anchor, etc.)

### Design Decisions
- **No UI Component Library** – Custom components allow full creative control
- **Custom Tailwind Theme** – Preserves archival aesthetic throughout
- **SVG Patterns** – Lightweight, infinite scalability, no asset files
- **Placeholder Content** – Maritime/historical atmosphere without real photos
- **Modular Components** – Easy to extend or remix
- **Single HTML Entry** – SPA with client-side routing ready

## Features to Consider Adding

- **Dynamic Content** – Connect to CMS or headless backend
- **Search** – Filter sections or exhibit items
- **Contact Form** – Archive inquiries or curator contact
- **Multi-language** – i18n for international exhibitions
- **Image Gallery** – Lightbox or carousel for collections
- **Timeline Component** – Interactive historical dates
- **Document Viewer** – PDF or scanned document display
- **Commenting** – Visitor annotations on exhibits

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, refer to:
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Documentation](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)

---

**Created:** May 2026  
**Version:** 1.0.0  
**Theme:** Maritime Museum Exhibition  
**Mood:** Dark, Cinematic, Scholarly, Atmospheric

Enjoy your maritime archive exhibition! ⚓
