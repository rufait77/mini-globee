// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    // ---------------------------------------------------------------------------
    // Development Server
    // ---------------------------------------------------------------------------
    devServer: {
        port: 3333, // Same port as Globee
    },

    // ---------------------------------------------------------------------------
    // TypeScript
    // ---------------------------------------------------------------------------
    typescript: {
        strict: true,
    },

    // ---------------------------------------------------------------------------
    // App Configuration
    // ---------------------------------------------------------------------------
    app: {
        head: {
            title: 'MiniGlobee - eSIM Store',
            meta: [
                { charset: 'utf-8' },
                { name: 'viewport', content: 'width=device-width, initial-scale=1' },
                {
                    name: 'description',
                    content: 'MiniGlobee - Your practice eSIM e-commerce store',
                },
            ],
            link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
        },
        pageTransition: { name: 'page', mode: 'out-in' },
    },

    // ---------------------------------------------------------------------------
    // Runtime Config (environment variables accessible in the app)
    // ---------------------------------------------------------------------------
    runtimeConfig: {
        public: {
            apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:4000',
        },
    },

    // ---------------------------------------------------------------------------
    // Modules
    // ---------------------------------------------------------------------------
    modules: [
        /**
         * @vue-storefront/nuxt — The Alokai Nuxt module.
         *
         * What it does:
         * 1. Auto-imports useSdk() composable globally
         * 2. Reads sdk.config.ts to know what modules exist
         * 3. Provides typed SDK access everywhere in the app
         *
         * After this, any component/composable can do:
         *   const sdk = useSdk();
         *   const products = await sdk.unified.searchProducts();
         */
        '@vue-storefront/nuxt',
        '@nuxtjs/tailwindcss',
        '@nuxtjs/google-fonts',

        /**
         * @storyblok/nuxt — Storyblok CMS integration.
         *
         * What it does:
         * 1. Auto-registers all components in /storyblok/ folder
         * 2. Provides useAsyncStoryblok() to fetch page content
         * 3. Provides StoryblokComponent to render CMS blocks
         * 4. Enables visual editor (click-to-edit in Storyblok dashboard)
         */
        ['@storyblok/nuxt', {
            accessToken: process.env.STORYBLOK_TOKEN || 'IraLUZBY9AWVkUGqikP28Qtt',
            bridge: true,      // Enable visual editor bridge
            apiOptions: {
                region: '',    // Leave empty for default (EU)
            },
        }],

        /**
         * @vite-pwa/nuxt — Progressive Web App support.
         * Makes the site installable + works offline.
         * Same config pattern as Globee's nuxt.config.ts
         */
        '@vite-pwa/nuxt',

        /**
         * nuxt-gtag — Google Analytics.
         * Tracks page views and events automatically.
         */
        'nuxt-gtag',

        /**
         * @nuxt/image — Image optimization.
         * Use <NuxtImg> instead of <img> for auto lazy-loading, WebP, responsive sizes.
         */
        '@nuxt/image',

        // Future:
        // '@nuxtjs/i18n',            (Milestone 5 — skipped)
    ],

    // ---------------------------------------------------------------------------
    // Tailwind CSS
    // ---------------------------------------------------------------------------
    tailwindcss: {
        cssPath: '~/assets/style.scss',
    },

    // ---------------------------------------------------------------------------
    // Google Fonts (Inter — same font as Globee)
    // ---------------------------------------------------------------------------
    googleFonts: {
        families: {
            Inter: [300, 400, 500, 600, 700],
        },
        display: 'swap',
    },

    // ---------------------------------------------------------------------------
    // PWA Configuration (matches Globee's pwa config)
    // ---------------------------------------------------------------------------
    pwa: {
        registerType: 'autoUpdate',
        manifest: {
            name: 'MiniGlobee - eSIM Store',
            short_name: 'MiniGlobee',
            description: 'Practice eSIM e-commerce store',
            theme_color: '#018937',
            background_color: '#ffffff',
            icons: [
                {
                    src: '/icons/icon-192x192.png',
                    sizes: '192x192',
                    type: 'image/png',
                },
                {
                    src: '/icons/icon-512x512.png',
                    sizes: '512x512',
                    type: 'image/png',
                },
            ],
        },
        workbox: {
            navigateFallback: '/offline',
        },
    },

    // ---------------------------------------------------------------------------
    // Google Analytics
    // ---------------------------------------------------------------------------
    gtag: {
        id: process.env.NUXT_PUBLIC_GTAG_ID || 'G-XXXXXXXXXX',
    },

    // ---------------------------------------------------------------------------
    // Image Optimization
    // ---------------------------------------------------------------------------
    image: {
        screens: {
            '2xs': 360,
            xs: 376,
            sm: 640,
            md: 768,
            lg: 1024,
            xl: 1280,
            '2xl': 1536,
        },
    },

    // ---------------------------------------------------------------------------
    // Route Rules (matches Globee's caching strategy)
    // ---------------------------------------------------------------------------
    routeRules: {
        // Disable SSR for account pages (same as Globee)
        '/my-account/**': { ssr: false },
        // Cache static assets for 1 year (same as Globee)
        '/_ipx/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
        '/icons/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
    },

    // ---------------------------------------------------------------------------
    // Alokai / Vue Storefront Configuration
    // ---------------------------------------------------------------------------
    vsf: {
        middleware: {
            apiUrl: process.env.NUXT_PUBLIC_API_BASE_URL || 'http://localhost:4000',
        },
    },

    // ---------------------------------------------------------------------------
    // Compatibility date (required by Nuxt 3.10+)
    // ---------------------------------------------------------------------------
    compatibilityDate: '2024-04-03',
});
