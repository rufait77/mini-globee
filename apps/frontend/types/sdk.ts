/**
 * SDK ENDPOINT TYPES
 *
 * These types tell the Alokai SDK what methods exist and what they accept/return.
 *
 * In Globee: These come from @vsf-enterprise/unified-api-bigcommerce/udl
 *            (auto-generated types from the BigCommerce integration)
 *
 * In MiniGlobee: We define them manually to match our mock API.
 *
 * The key insight: The SDK uses these types for AUTOCOMPLETE and TYPE SAFETY.
 * When you type sdk.unified.search... your IDE will suggest searchProducts()
 * and show you what parameters it expects.
 */

import type {
    Product,
    Category,
    Cart,
    Customer,
    Order,
    SearchProductsResponse,
    ProductDetailsResponse,
} from './index';

/**
 * UnifiedEndpoints — All commerce methods available via sdk.unified.*
 *
 * In Globee: This is imported from @vsf-enterprise/unified-api-bigcommerce
 * Here we define the same shape manually.
 *
 * Each key = method name
 * Each value = function signature (args → return type)
 */
export interface UnifiedEndpoints {
    // Products
    searchProducts: (params?: {
        categoryId?: string;
        query?: string;
        sort?: string;
        page?: number;
        limit?: number;
    }) => Promise<SearchProductsResponse>;

    getProductDetails: (params: {
        id?: string;
        slug?: string;
    }) => Promise<ProductDetailsResponse>;

    // Categories
    getCategories: () => Promise<{ categories: Category[] }>;

    getCategory: (params: {
        id?: string;
        slug?: string;
    }) => Promise<{ category: Category }>;

    // Cart
    getCart: () => Promise<{ cart: Cart }>;

    addCartLineItem: (params: {
        productId: string;
        quantity?: number;
    }) => Promise<{ cart: Cart }>;

    removeCartLineItem: (params: {
        lineItemId: string;
    }) => Promise<{ cart: Cart }>;

    updateCartLineItem: (params: {
        lineItemId: string;
        quantity: number;
    }) => Promise<{ cart: Cart }>;

    // Auth
    loginCustomer: (params: {
        email: string;
        password: string;
    }) => Promise<{ customer: Customer }>;

    registerCustomer: (params: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
    }) => Promise<{ customer: Customer }>;

    getCustomer: () => Promise<{ customer: Customer | null }>;

    logoutCustomer: () => Promise<{ success: boolean }>;

    getCustomerOrders: () => Promise<{ orders: Order[] }>;
}
