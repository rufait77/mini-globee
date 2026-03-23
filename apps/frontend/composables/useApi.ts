/**
 * useApi — DEPRECATED: Replaced by useSdk() from @vue-storefront/nuxt
 *
 * This file is kept as a REFERENCE to show what the SDK does under the hood.
 *
 * BEFORE (Milestone 2):
 *   const api = useApi();
 *   const data = await api<SearchProductsResponse>('/searchProducts', { body: params });
 *
 * AFTER (Mini-Milestone 2.5 — now):
 *   const sdk = useSdk();
 *   const data = await sdk.unified.searchProducts(params);
 *
 * What useSdk() does behind the scenes is essentially what useApi() did:
 * 1. Takes the method name (e.g., 'searchProducts')
 * 2. Sends POST to ${middlewareUrl}/commerce/searchProducts
 * 3. Sends the args as the request body
 * 4. Returns the typed response
 *
 * The difference: useSdk() adds type safety, autocomplete, and follows the
 * Alokai convention — making your code identical to the real Globee project.
 */

// This composable is no longer used. All composables now use useSdk() directly.
// Keeping it here so you can compare the "manual" approach vs the "SDK" approach.

export const useApi = () => {
    const config = useRuntimeConfig();
    const baseUrl = `${config.public.apiBaseUrl}/commerce`;

    const api = <T>(endpoint: string, options?: { body?: Record<string, unknown> }): Promise<T> => {
        return $fetch<T>(`${baseUrl}${endpoint}`, {
            method: 'POST',
            body: options?.body || {},
            credentials: 'include',
        });
    };

    return api;
};
