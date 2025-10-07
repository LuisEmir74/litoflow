# Design Guidelines: Lito Impresores JM Institutional Website

## Design Approach: Reference-Based (Creative Industry + E-commerce Hybrid)

Drawing inspiration from **Behance**, **Dribbble** (creative portfolios), **Vistaprint** (printing services), and **Shopify** (product presentation), creating a vibrant, conversion-focused design that showcases craftsmanship and innovation.

### Core Design Principles
- **Visual Confidence**: Bold use of color and imagery to demonstrate creative capability
- **Trust Through Transparency**: Clear service presentation, visible credentials
- **Conversion-Focused**: Every section guides toward quotation or contact
- **Colombian Context**: Warm, approachable tone with professional execution

## Color Palette

### Light Mode
- **Primary Brand**: 210 100% 45% (Vibrant cyan-blue - represents technology and trust)
- **Secondary/Accent**: 340 85% 55% (Energetic magenta - creative energy)
- **Success/CTA**: 160 75% 45% (Bright teal - action and growth)
- **Neutral Dark**: 220 15% 20% (Professional charcoal for text)
- **Neutral Light**: 210 20% 98% (Soft blue-tinted white for backgrounds)

### Dark Mode
- **Background**: 220 25% 12% (Deep blue-black)
- **Surface**: 220 20% 18% (Elevated surfaces)
- **Primary**: 210 90% 60% (Lighter vibrant blue)
- **Accent**: 340 80% 65% (Softer magenta)

## Typography

**Primary Font**: 'Montserrat' (Google Fonts) - Modern, clean, excellent Spanish language support
- Headings: 700-800 weight, -0.02em tracking
- Body: 400-500 weight, normal tracking
- Buttons/Labels: 600 weight, 0.025em tracking

**Secondary Font**: 'Inter' (Google Fonts) - Technical content, forms
- Used for: Form labels, specifications, technical details
- Weights: 400, 500, 600

### Type Scale
- Hero: text-5xl to text-7xl (60-72px desktop)
- Section Headers: text-4xl (36-48px)
- Subsections: text-2xl (24-30px)
- Body: text-base to text-lg (16-18px)
- Small/Captions: text-sm (14px)

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 20, 24** for consistency
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24 (desktop), py-12 (mobile)
- Element gaps: gap-4, gap-6, gap-8
- Container: max-w-7xl with px-6

**Grid Strategy**:
- Services: 3-column grid (lg:grid-cols-3, md:grid-cols-2, grid-cols-1)
- Portfolio: Masonry-style 3-column (staggered heights)
- Testimonials: 2-column cards
- Footer: 4-column navigation layout

## Component Library

### Navigation
- Sticky header with company logo (left), main nav (center), WhatsApp CTA button (right)
- Mobile: Hamburger menu with slide-out drawer
- Background: backdrop-blur-md with subtle shadow on scroll

### Hero Section (Inicio)
- **Large hero image**: Full-width product showcase (printing samples, design work)
- Overlay gradient: From transparent to primary color (bottom 20%)
- Centered content: Company slogan in large typography, tagline, dual CTAs
- WhatsApp floating button (fixed bottom-right): Vibrant green with pulse animation

### Service Cards
- Card design: Rounded corners (rounded-xl), hover lift effect (transform scale-105)
- Structure: Top image (aspect-video), color-coded category tag, title, 2-line description, "Cotizar" button
- Color coding: Each service category gets unique accent from palette

### Portfolio Gallery
- Mixed layout: Featured work (large cards) + grid of smaller examples
- Lightbox functionality for full-size viewing
- Before/After slider component for transformation showcases
- Testimonial integration: Quote overlays on relevant project images

### Forms (Cotizaciones/Contacto)
- Two-column layout (desktop): Form fields left, supportive info/visual right
- Input styling: Outlined fields with focus ring in primary color
- File upload: Drag-and-drop zone with preview thumbnails
- Progressive disclosure: Show relevant fields based on service selection

### Virtual Assistant Chatbot
- Bottom-right bubble launcher (when not in use)
- Expanded chat: max-w-md panel, primary color header
- Message bubbles: User (accent color, right), Bot (neutral, left)
- Typing indicator animation during responses

### Footer
- Four columns: Company info, Services quick links, Contact, Social media
- Chamber of Commerce certificate badge (visual trust element)
- Social icons: Facebook, Instagram, TikTok with hover color transitions
- Copyright and legal links at bottom

## Images Strategy

### Required Images:
1. **Hero Section**: Large panoramic image (16:9 ratio) showing diverse printing products (business cards, brochures, promotional items) - professional photography with shallow depth of field
2. **Service Cards**: Individual service images - lithography press, graphic design workspace, finished products
3. **Portfolio**: 12-15 real project examples showcasing range and quality
4. **About Section**: Founder photo (Marco Antonio), team workspace, equipment close-ups
5. **Background Elements**: Subtle texture overlays (paper grain, ink patterns) at low opacity

### Image Treatment:
- Subtle hover zoom on interactive images (scale-105)
- Lazy loading for performance
- WebP format with fallbacks
- Consistent border-radius: rounded-lg to rounded-xl

## Animations & Interactions

**Minimal Motion Philosophy** - Use sparingly for impact:
- Scroll-triggered fade-in for sections (opacity 0 to 1)
- Service card hover: Slight lift (translateY -4px) + shadow increase
- Button hover: Subtle scale (scale-105) + color shift
- Portfolio image hover: Zoom overlay reveal
- NO auto-playing carousels or distracting effects

## Responsive Breakpoints

- Mobile: < 768px (single column, stacked navigation)
- Tablet: 768px - 1024px (2-column grids, condensed spacing)
- Desktop: > 1024px (full multi-column layouts, expanded spacing)

## Accessibility & Dark Mode

- WCAG AA contrast ratios maintained
- Form labels clearly associated
- Focus indicators: 2px ring in primary color
- Dark mode toggle in header (sun/moon icon)
- Consistent dark mode across all forms and inputs
- Reduced motion preferences respected

This design creates a vibrant, professional showcase that converts visitors through visual confidence, clear service presentation, and seamless interaction pathways.