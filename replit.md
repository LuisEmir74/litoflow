# Lito Impresores JM - Institutional Website

## Overview

This is a full-stack institutional website for Lito Impresores JM, a Colombian lithography and graphic design company. The application presents the company's services, portfolio, and facilitates customer interaction through quotation requests and contact forms. Built with React frontend, Express backend, and PostgreSQL database, it features a modern, vibrant design tailored for the creative printing industry.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight React Router alternative)
- **TanStack Query (React Query)** for server state management and API data fetching

**UI Component System**
- **shadcn/ui** component library (Radix UI primitives with Tailwind CSS)
- **Tailwind CSS** for utility-first styling with custom design system
- Design follows a vibrant, conversion-focused approach inspired by creative portfolios (Behance/Dribbble) and e-commerce platforms

**Key Design Decisions**
- Custom color palette: Primary (cyan-blue), Secondary (magenta), Success (teal) for CTAs
- Typography: Montserrat for headings, Inter for technical content
- Responsive-first design with mobile considerations
- Dark mode support built into the design system

**Page Structure**
- Home: Hero section, service cards, portfolio highlights, testimonials
- Services: Detailed service listings with visual cards
- Portfolio: Tabbed gallery showcasing work examples
- About: Company history, mission, values, founder information
- Quote: Quotation request form
- Contact: Contact form with map integration
- Blog: Listing page with category filters and detail pages with Markdown rendering
- Persistent elements: Header navigation, Footer, WhatsApp button, Botpress Virtual Assistant

### Backend Architecture

**Server Framework**
- **Express.js** on Node.js with TypeScript
- RESTful API design pattern
- Middleware chain for logging, JSON parsing, error handling

**API Endpoints**
- `POST /api/quotations` - Create quotation request (validated with Zod)
- `POST /api/contact` - Submit contact message (validated with Zod)
- `GET /api/blog` - Retrieve blog posts (supports ?category= query parameter)
- `GET /api/blog/:slug` - Retrieve individual blog post by slug

**Development Workflow**
- Vite middleware integration for HMR in development
- Static file serving for production builds
- Request/response logging with duration tracking

### Data Layer

**ORM & Database**
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** via Neon Database serverless driver
- **Zod** for runtime schema validation (integrated with Drizzle)

**Database Schema**
- `quotations` table: Stores customer quotation requests with fields for contact info, service type, quantity, deadline, budget
- `contact_messages` table: Stores general contact form submissions
- `blog_posts` table: Stores blog articles with title, slug, excerpt, Markdown content, category, featured image URL, publication date
- All tables use UUID primary keys and timestamp tracking

**Storage Pattern**
- Repository pattern implementation via `IStorage` interface
- `DatabaseStorage` class encapsulates all database operations
- Separation of concerns between routes, storage, and database layers

### State Management & Data Fetching

**Client-Side Data**
- React Query for API calls with custom `queryClient` configuration
- No refetch on window focus, infinite stale time (data freshness controlled by mutations)
- Custom `apiRequest` helper for consistent fetch wrapper
- Form state managed locally with React `useState`

**Form Validation**
- Zod schemas shared between client and server (`@shared/schema`)
- Runtime validation on both frontend and backend
- Type inference from Drizzle schemas to Zod schemas

## External Dependencies

### Third-Party Services

**Botpress Virtual Assistant**
- Floating chat widget for customer support and inquiries
- Integrated via CDN scripts in client/index.html
- WhatsApp-style button for easy access
- Loads in iframe for isolated security context

**Neon Database**
- Serverless PostgreSQL provider
- WebSocket support for real-time connections
- Requires `DATABASE_URL` environment variable

**Font Services**
- Google Fonts CDN for Montserrat, Inter, DM Sans, Fira Code, Geist Mono
- Architects Daughter for decorative text

### Key NPM Packages

**UI Components**
- `@radix-ui/*` - 20+ primitive components for accessibility
- `class-variance-authority` - Component variant management
- `tailwindcss` - Utility-first CSS framework
- `embla-carousel-react` - Carousel/slider functionality

**Form Handling**
- `react-hook-form` - Performance-optimized form library
- `@hookform/resolvers` - Zod integration for validation

**Database & Backend**
- `drizzle-orm` - TypeScript ORM
- `drizzle-zod` - Schema to Zod conversion
- `@neondatabase/serverless` - Neon database driver
- `ws` - WebSocket library for database connections

**Content Rendering**
- `react-markdown` - Markdown to React component renderer
- `rehype-sanitize` - HTML sanitization plugin for security

**Development Tools**
- `@replit/*` plugins - Vite integration for Replit environment
- `tsx` - TypeScript execution for development
- `esbuild` - Fast bundler for production server build

### Asset Management

**Static Assets**
- Generated images stored in `attached_assets/generated_images/`
- Stock images stored in `attached_assets/stock_images/`
- Vite alias `@assets` configured for easy imports
- Images used for services, portfolio items, hero sections

### Environment Variables Required

```
DATABASE_URL - PostgreSQL connection string from Neon
```

### Build & Deployment

**Development**: `npm run dev` runs Express server with Vite middleware
**Production Build**: `npm run build` compiles both client (Vite) and server (esbuild)
**Production Start**: `npm start` runs compiled server from `dist/`
**Database Migrations**: `npm run db:push` syncs schema to database

## Recent Changes (September 30, 2025)

### Botpress Virtual Assistant Integration
- Integrated Botpress webchat widget for customer support
- Added WhatsApp-style floating chat button across all pages
- Scripts loaded via CDN in client/index.html for easy maintenance
- Widget loads in isolated iframe for security
- End-to-end testing confirmed widget visibility and functionality

### Blog System Implementation
- Created `blog_posts` table in PostgreSQL database with Drizzle ORM
- Added blog storage methods: `getBlogPosts()`, `getBlogPostBySlug()`, `createBlogPost()`
- Implemented GET /api/blog and GET /api/blog/:slug API endpoints
- Created Blog.tsx listing page with category filtering (diseño gráfico, IA y automatización, tendencias, consejos)
- Created BlogPost.tsx detail page with secure Markdown rendering
- Integrated react-markdown with rehype-sanitize for XSS protection
- Added "Blog" link to navigation header
- Populated database with 5 initial blog posts about graphic design and AI automation
- Added SEO meta tags to blog detail pages
- End-to-end testing validated: navigation, post listing, detail view, category filtering

### Database Integration
- Created database schema with `quotations`, `contact_messages`, and `blog_posts` tables using Drizzle ORM
- Implemented UUID primary keys with PostgreSQL `gen_random_uuid()`
- Added Zod validation schemas for runtime type checking
- Pushed schema to PostgreSQL database using `npm run db:push`

### Backend API Implementation
- Created POST endpoints for quotations and contact form submissions
- Added blog GET endpoints for retrieving posts and individual articles
- Added Zod validation on API routes for data integrity
- Implemented proper error handling with user-friendly fallback messages
- Removed public GET endpoints that exposed customer PII (security hardening)

### Frontend Implementation
- Connected Quote page form to backend API with TanStack Query mutations
- Connected Contact page form to backend API with TanStack Query mutations
- Implemented blog listing and detail pages with React Query data fetching
- Added loading states and proper error handling to all forms
- Implemented form reset on successful submission
- Added toast notifications for user feedback

### Testing & Validation
- End-to-end testing completed successfully for all features
- Verified quotation form → API → database flow
- Verified contact form → API → database flow
- Verified blog listing → filtering → detail page → navigation flows
- Confirmed all data persistence to PostgreSQL database
- All core functionality working as expected

### Security Improvements
- Implemented rehype-sanitize to prevent stored XSS attacks in blog Markdown content
- Removed public GET endpoints that exposed customer data
- Kept only necessary endpoints for application functionality
- All API routes use Zod validation to prevent invalid data
- Environment variables properly used for sensitive credentials (DATABASE_URL)