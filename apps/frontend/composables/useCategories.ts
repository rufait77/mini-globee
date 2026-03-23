/**
 * useCategories — Composable for fetching category data.
 *
 * NOW USING REAL ALOKAI SDK:
 *   sdk.unified.getCategories()
 *   sdk.unified.getCategory({ id, slug })
 *
 * GLOBEE EQUIVALENT: composables/useCategories/*.ts + composables/useCategory/*.ts
 */

import type { Category } from '~/types';

export const useCategories = () => {
    const sdk = useSdk();

    const categories = useState<Category[]>('categories', () => []);
    const category = useState<Category | null>('category', () => null);
    const loading = useState<boolean>('categories-loading', () => false);

    const fetchCategories = async () => {
        loading.value = true;
        try {
            const response = await sdk.unified.getCategories();
            categories.value = response.categories;
        } catch (e) {
            console.error('fetchCategories error:', e);
        } finally {
            loading.value = false;
        }
    };

    const fetchCategory = async (params: { id?: string; slug?: string }) => {
        loading.value = true;
        try {
            const response = await sdk.unified.getCategory(params);
            category.value = response.category;
        } catch (e) {
            console.error('fetchCategory error:', e);
        } finally {
            loading.value = false;
        }
    };

    return {
        categories,
        category,
        loading,
        fetchCategories,
        fetchCategory,
    };
};
