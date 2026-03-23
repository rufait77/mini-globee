/**
 * useProducts — Composable for fetching product data.
 *
 * NOW USING THE REAL ALOKAI SDK! Compare:
 *
 *   BEFORE (useApi):  const api = useApi();
 *                     const data = await api<SearchProductsResponse>('/searchProducts', { body: params });
 *
 *   AFTER (useSdk):   const sdk = useSdk();
 *                     const data = await sdk.unified.searchProducts(params);
 *
 * The SDK version is:
 * - TYPED: IDE shows autocomplete for method names + parameters
 * - CLEANER: No manual URL paths or generic types
 * - IDENTICAL to Globee: Same useSdk().unified.* syntax
 */

import type { Product } from '~/types';

export const useProducts = () => {
    const sdk = useSdk(); // ← THE REAL ALOKAI SDK!

    // ─────── State ───────
    const products = useState<Product[]>('products', () => []);
    const product = useState<Product | null>('product', () => null);
    const relatedProducts = useState<Product[]>('relatedProducts', () => []);
    const loading = useState<boolean>('products-loading', () => false);
    const error = useState<string | null>('products-error', () => null);
    const pagination = useState('products-pagination', () => ({
        currentPage: 1,
        totalPages: 1,
        totalProducts: 0,
        limit: 12,
    }));

    /**
     * Search/filter products
     *
     * Globee equivalent: sdk.unified.searchProducts() or sdk.catalog.searchProducts()
     */
    const searchProducts = async (params: {
        categoryId?: string;
        query?: string;
        sort?: string;
        page?: number;
        limit?: number;
    } = {}) => {
        loading.value = true;
        error.value = null;
        try {
            // ✅ Real SDK call — same syntax as Globee!
            const response = await sdk.unified.searchProducts(params);
            products.value = response.products;
            pagination.value = response.pagination;
        } catch (e: any) {
            error.value = e?.message || 'Failed to fetch products';
            console.error('searchProducts error:', e);
        } finally {
            loading.value = false;
        }
    };

    /**
     * Get single product details
     *
     * Globee equivalent: sdk.unified.getProductDetails({ id }) / sdk.catalog.getProductDetails({ id, sku })
     */
    const fetchProduct = async (params: { id?: string; slug?: string }) => {
        loading.value = true;
        error.value = null;
        try {
            // ✅ Real SDK call
            const response = await sdk.unified.getProductDetails(params);
            product.value = response.product;
            relatedProducts.value = response.relatedProducts;
        } catch (e: any) {
            error.value = e?.message || 'Failed to fetch product';
            console.error('fetchProduct error:', e);
        } finally {
            loading.value = false;
        }
    };

    return {
        products,
        product,
        relatedProducts,
        loading,
        error,
        pagination,
        searchProducts,
        fetchProduct,
    };
};
