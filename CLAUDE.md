# MiniGlobee - Practice eSIM E-Commerce Store

## Overview

MiniGlobee is a **learning project** that mirrors the architecture of the Globee production codebase. It's an eSIM e-commerce store built with the same tech stack, using a mock API backend instead of BigCommerce.

### Architecture

```
Browser → Frontend (Nuxt 3, :3333) → Middleware (Express, :4000) → Mock Data (in-memory)
```

- **Frontend**: Nuxt 3 (Vue 3) website that users interact with
- **Middleware**: Express server that mimics the Alokai middleware pattern, returning fake eSIM product/cart/customer data
- **No external e-commerce backend** — all data is mocked locally

### Relationship to Globee

This project mirrors `../apps/storefront-unified-nuxt` (frontend) and `../apps/storefront-middleware` (middleware) from the real Globee codebase. Every pattern, composable, and component here has a direct equivalent in Globee.

---

## Tech Stack

| Layer | Package | Version | Purpose |
|-------|---------|---------|---------|
| Framework | nuxt | 3.10.3 | Vue 3 + SSR + file routing + auto-imports |
| Styling | @nuxtjs/tailwindcss | latest | Utility-first CSS |
| UI Library | @storefront-ui/vue | 2.x | Pre-built e-commerce components |
| CMS | @storyblok/nuxt | 6.x | Headless CMS (visual page editor) |
| i18n | @nuxtjs/i18n | 8.x | Multi-language (EN + DE) |
| PWA | @vite-pwa/nuxt | latest | Offline support, installable app |
| Analytics | nuxt-gtag | latest | Google Analytics |
| Images | @nuxt/image | latest | Image optimization (lazy, responsive, WebP) |
| Carousel | @splidejs/vue-splide | latest | Product sliders |
| Utilities | @vueuse/core | latest | Vue composition utilities |
| Utilities | lodash-es | latest | General utilities (debounce, throttle) |
| Backend | express | 4.x | Middleware API server |
| Caching | node-cache | 5.x | In-memory cache for middleware |
| Build | turbo | 1.10.5 | Monorepo orchestration |
| Types | typescript | 5.4.3 | Type safety |

---

## Commands

```bash
# From root (mini-globee/)
yarn install              # Install all dependencies for both apps
yarn dev                  # Start both apps (frontend :3333, middleware :4000)
yarn build                # Build both apps for production
yarn start                # Start production servers
yarn lint                 # Run ESLint on both apps

# From apps/frontend/
yarn dev                  # Frontend only on port 3333
yarn build                # Build Nuxt app
yarn typecheck            # TypeScript type checking
yarn lint:fix             # Auto-fix lint errors

# From apps/middleware/
yarn dev                  # Middleware only on port 4000
yarn build                # Compile TypeScript to dist/
yarn start                # Run compiled middleware
```

---

## Directory Structure

```
mini-globee/
├── package.json                          # Root monorepo config (Yarn Workspaces)
├── turbo.json                            # Turborepo pipeline
├── .gitignore
│
├── apps/
│   ├── frontend/                         # NUXT 3 FRONTEND
│   │   ├── app.vue                       # Root component (NuxtLayout + NuxtPage)
│   │   ├── nuxt.config.ts                # Nuxt configuration (modules, SEO, runtime config)
│   │   ├── sdk.config.ts                 # Alokai SDK modules → middleware connection
│   │   ├── tailwind.config.ts            # Tailwind colors, fonts, breakpoints
│   │   ├── i18n.config.ts                # i18n fallback locale
│   │   ├── tsconfig.json
│   │   │
│   │   ├── pages/                        # File-based routing (filename = URL)
│   │   │   ├── index.vue                 # / — Homepage
│   │   │   ├── login.vue                 # /login
│   │   │   ├── signup.vue                # /signup
│   │   │   ├── cart.vue                  # /cart
│   │   │   ├── search.vue               # /search
│   │   │   ├── contact-us.vue           # /contact-us
│   │   │   ├── offline.vue              # /offline (PWA fallback)
│   │   │   ├── category/[...slugs].vue  # /category/:slugs
│   │   │   ├── product/[slug]/[id].vue  # /product/:slug/:id
│   │   │   ├── my-account/              # Protected account pages
│   │   │   ├── blog/                    # Blog pages
│   │   │   └── [...slug].vue            # Catch-all for CMS pages
│   │   │
│   │   ├── layouts/                      # Page wrappers
│   │   │   ├── default.vue              # Full layout (header + nav + footer)
│   │   │   ├── auth.vue                 # Minimal auth layout
│   │   │   ├── account.vue              # Account sidebar layout
│   │   │   └── checkout.vue             # Simplified checkout layout
│   │   │
│   │   ├── components/                   # Vue components
│   │   │   ├── ui/                      # Design system (ProductCard, Modal, Nav, etc.)
│   │   │   ├── Notifications/           # Toast notification system
│   │   │   └── [Feature]/               # Feature components
│   │   │
│   │   ├── composables/                  # Reusable logic (Vue hooks)
│   │   │   ├── useCart/                 # Cart state + operations
│   │   │   ├── useCustomer/            # Auth + customer data
│   │   │   ├── useProduct/             # Product fetching
│   │   │   ├── useSearchProducts/      # Search with filters + pagination
│   │   │   ├── useNotification/        # Toast notifications
│   │   │   ├── useMutation/            # Generic mutation handler
│   │   │   └── useFormatPrice/         # Currency formatting
│   │   │
│   │   ├── storyblok/                    # Storyblok CMS components
│   │   │   ├── Page.vue                 # Root CMS page wrapper
│   │   │   ├── HeroBanner.vue           # Hero section
│   │   │   ├── FeatureGrid.vue          # Features section
│   │   │   ├── FAQ.vue                  # FAQ accordion
│   │   │   └── ...                      # More CMS blocks
│   │   │
│   │   ├── middleware/                   # Route guards
│   │   │   └── auth.ts                  # Redirects to /login if not authenticated
│   │   │
│   │   ├── plugins/                      # Nuxt plugins (run on app startup)
│   │   ├── utils/                        # Pure helper functions
│   │   ├── types/                        # TypeScript type definitions
│   │   ├── lang/                         # Translation files (en.json, de.json)
│   │   ├── assets/                       # Styles (style.scss) + SVG icons
│   │   └── public/                       # Static files (favicon, flags, PWA icons)
│   │
│   └── middleware/                        # EXPRESS MIDDLEWARE API
│       ├── src/
│       │   └── index.ts                  # Server entry (port 4000, CORS, routes)
│       ├── mock-data/                    # Fake eSIM products, categories, customers
│       ├── api/                          # API route handlers
│       ├── package.json
│       └── tsconfig.json
```

---

## Environment Variables

### Frontend (`apps/frontend/.env`)

| Variable | Default | Purpose |
|----------|---------|---------|
| `NUXT_PUBLIC_API_BASE_URL` | `http://localhost:4000` | Middleware API URL |

### Middleware (`apps/middleware/.env`)

| Variable | Default | Purpose |
|----------|---------|---------|
| `API_PORT` | `4000` | Port for the middleware server |

---

## Key Patterns

### State Management
No Redux/Vuex. State lives in composables using Nuxt's `useState()`:
```
useState('useCart-main')     → Cart data
useState('useCustomer')      → Customer/auth data
useState('notifications')    → Notification queue
```

### Composable Pattern
Every composable follows the same structure:
```typescript
export const useXxx = () => {
    const state = useState('key', () => initialValue);
    const loading = ref(false);
    const error = ref(null);

    const fetchData = async () => { /* SDK call */ };
    const mutateData = async () => { /* SDK call + update state */ };

    return { state, loading, error, fetchData, mutateData };
};
```

### Data Flow
```
Page → Composable → $fetch / SDK → Middleware (:4000) → Mock Data → Response → State → UI
```

### Authentication
- Mock auth via middleware cookies
- Route guard: `middleware/auth.ts` checks customer data, redirects to /login
- Protected routes: all `/my-account/*` pages

### Component Organization
- Feature components: `components/[FeatureName]/FeatureName.vue` + `types.ts`
- UI components: `components/ui/[ComponentName]/ComponentName.vue` + `types.ts`
- Storyblok components: `storyblok/[BlockName].vue` (auto-registered)

---

## Coding Conventions

### Style
- **Tabs** for indentation (width: 4)
- **Single quotes** for strings
- **Semicolons**: yes
- **Trailing commas**: all
- **Max line length**: 120 characters
- **Import order**: Vue → Nuxt → Third-party → Relative

### Vue Components
- Tag order: `<template>`, `<script setup>`, `<style>`
- Self-closing tags for all HTML elements
- Use `<script setup lang="ts">` (Composition API, not Options API)

### Files
- Components: PascalCase (`ProductCard.vue`)
- Composables: camelCase with `use` prefix (`useCart.ts`)
- Pages: kebab-case (`forgot-password.vue`)
- Utils: camelCase (`formatPrice.ts`)

---

## Milestones (Build Order)

1. **Monorepo Skeleton** — Turborepo + Yarn Workspaces + basic apps
2. **Mock API + SDK** — Fake data endpoints + frontend composables
3. **Tailwind + UI + Pages** — Styling + Storefront UI + all page routes
4. **Storyblok CMS** — CMS-driven homepage + catch-all pages
5. **i18n** — English + German translations
6. **Auth + My Account** — Login/signup/logout + protected routes
7. **PWA + Analytics + Images** — Offline support, GA, image optimization
8. **Polish** — Filters, breadcrumbs, error page, SEO

---

## Local Windows Setup

### Prerequisites
- **Node.js** v18 or v20 (https://nodejs.org/)
- **Yarn** (`npm install -g yarn`)
- **Git** (https://git-scm.com/)

### Quick Start
```bash
cd "d:\Nahin Freelancing\Globee Frontend\GL-frontend-main\mini-globee"
yarn install          # Install all dependencies (2-5 min first time)
yarn dev              # Start both apps
                      # Frontend: http://localhost:3333
                      # Middleware: http://localhost:4000
```

### Troubleshooting
- **Port in use**: `netstat -ano | findstr :3333` then `taskkill /PID <PID> /F`
- **Permission errors**: Run terminal as Administrator
- **Long path errors**: Enable long paths in Windows registry (see LEARNING-GUIDE.md)
- **node_modules issues**: Delete `node_modules` in root + both apps, re-run `yarn install`

---

## Mapping to Globee Codebase

| MiniGlobee | Globee Equivalent |
|------------|-------------------|
| `apps/frontend/` | `apps/storefront-unified-nuxt/` |
| `apps/middleware/` | `apps/storefront-middleware/` |
| `apps/frontend/nuxt.config.ts` | `apps/storefront-unified-nuxt/nuxt.config.ts` |
| `apps/frontend/sdk.config.ts` | `apps/storefront-unified-nuxt/sdk.config.ts` |
| `apps/frontend/composables/useCart/` | `apps/storefront-unified-nuxt/composables/useCart/` |
| `apps/frontend/composables/useCustomer/` | `apps/storefront-unified-nuxt/composables/useCustomer/` |
| `apps/frontend/storyblok/` | `apps/storefront-unified-nuxt/storyblok/` |
| `apps/frontend/middleware/auth.ts` | `apps/storefront-unified-nuxt/middleware/auth.ts` |
| `apps/middleware/src/index.ts` | `apps/storefront-middleware/src/index.ts` |
| `apps/middleware/mock-data/` | BigCommerce API (external service) |
