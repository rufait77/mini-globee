/**
 * SDK CONFIGURATION
 *
 * This file configures the Alokai SDK — it tells the SDK:
 * 1. WHERE the middleware is (apiUrl)
 * 2. WHAT methods are available (UnifiedEndpoints type)
 * 3. HOW to make requests (headers, credentials)
 *
 * ┌─────────────────────────────────────────────────────────────────────┐
 * │ GLOBEE's sdk.config.ts vs OURS — Side by side comparison:          │
 * │                                                                     │
 * │ GLOBEE:                                                             │
 * │   unified: buildModule(middlewareModule<UnifiedEndpoints>, {         │
 * │     apiUrl: `${middlewareUrl}/commerce`,                            │
 * │     defaultRequestConfig: { headers: getRequestHeaders() },         │
 * │   }),                                                               │
 * │                                                                     │
 * │ MINIGLOBEE (below):                                                 │
 * │   unified: buildModule(middlewareModule<UnifiedEndpoints>, {         │
 * │     apiUrl: `${middlewareUrl}/commerce`,                            │
 * │     defaultRequestConfig: { headers: getRequestHeaders() },         │
 * │   }),                                                               │
 * │                                                                     │
 * │ → IDENTICAL! Same function, same parameters, same pattern.          │
 * └─────────────────────────────────────────────────────────────────────┘
 */

import type { UnifiedEndpoints } from './types/sdk';

export default defineSdkConfig(
    ({ buildModule, middlewareUrl, getRequestHeaders, middlewareModule }) => ({
        /**
         * "unified" module — handles ALL commerce operations.
         *
         * After this config, you can call:
         *   const sdk = useSdk();
         *   sdk.unified.searchProducts({ query: 'japan' })
         *   sdk.unified.getCart()
         *   sdk.unified.loginCustomer({ email, password })
         *   ... etc
         *
         * Each method name maps to a POST endpoint:
         *   sdk.unified.searchProducts(args)
         *   → POST http://localhost:4000/commerce/searchProducts
         *   → body: args
         */
        unified: buildModule(middlewareModule<UnifiedEndpoints>, {
            apiUrl: `${middlewareUrl}/commerce`,
            defaultRequestConfig: {
                headers: getRequestHeaders(),
            },
        }),
    }),
);
