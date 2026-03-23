/**
 * TAILWIND CONFIGURATION
 *
 * Matches Globee's color scheme and design tokens.
 * Primary = Green (#018937) — Globee's brand color
 * Secondary = Orange (#eb6d00) — Accent color
 */

import type { Config } from 'tailwindcss';

export default {
    content: [
        './components/**/*.{js,vue,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './composables/**/*.{js,ts}',
        './plugins/**/*.{js,ts}',
        './app.vue',
        './error.vue',
        // Include Storefront UI components for purging
        './node_modules/@storefront-ui/vue/**/*.{js,mjs}',
    ],
    theme: {
        extend: {
            // Globee's color palette
            colors: {
                primary: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#018937',  // ← Globee's main brand green
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                    DEFAULT: '#018937',
                },
                secondary: {
                    50: '#fff9eb',
                    100: '#ffefc6',
                    200: '#ffdb88',
                    300: '#ffc24a',
                    400: '#ffab20',
                    500: '#eb6d00',  // ← Globee's accent orange
                    600: '#dd5e02',
                    700: '#b74006',
                    800: '#94310c',
                    900: '#461302',
                    DEFAULT: '#eb6d00',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Inter', 'system-ui', 'sans-serif'],
            },
            // Responsive breakpoints matching Globee
            screens: {
                '2xs': '360px',
                xs: '376px',
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                '2xl': '1536px',
                '3xl': '1680px',
                '4xl': '1920px',
            },
        },
    },
    plugins: [],
} satisfies Config;
