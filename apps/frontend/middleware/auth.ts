/**
 * AUTH MIDDLEWARE — Route guard for protected pages.
 *
 * GLOBEE EQUIVALENT: middleware/auth.ts
 *
 * HOW IT WORKS:
 * 1. User navigates to /my-account (or any page with definePageMeta({ middleware: 'auth' }))
 * 2. This middleware runs BEFORE the page renders
 * 3. It checks if the user is logged in (customer data exists)
 * 4. If NOT logged in → redirect to /login
 * 5. If logged in → allow access
 *
 * In Globee, this uses callWithNuxt() for SSR compatibility.
 * We keep it simpler here but the pattern is identical.
 */
export default defineNuxtRouteMiddleware(async (_to, _from) => {
    // Only run on client side (same as Globee's import.meta.client check)
    if (import.meta.server) return;

    const { customer, getCustomer } = useCustomer();

    // If we don't have customer data yet, try fetching it
    if (!customer.value) {
        await getCustomer();
    }

    // Still no customer = not logged in → redirect to login
    if (!customer.value) {
        return navigateTo('/login');
    }
});
