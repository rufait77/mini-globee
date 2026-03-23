/**
 * PRODUCT API ROUTES
 *
 * These routes handle product-related requests from the frontend.
 *
 * In Globee: The frontend calls sdk.unified.searchProducts() →
 *            SDK sends POST to middleware → middleware calls BigCommerce API
 *
 * In MiniGlobee: The frontend calls $fetch('/commerce/searchProducts') →
 *               This route handler returns mock data
 *
 * The PATTERN is the same — only the data source is different.
 */

import { Router, Request, Response } from 'express';
import { products, MockProduct } from '../mock-data/products';

const router = Router();

/**
 * POST /commerce/searchProducts
 *
 * Search/filter products. Supports:
 * - categoryId: filter by category
 * - query: search by name
 * - sort: price-asc, price-desc, name-asc, name-desc, rating
 * - page + limit: pagination
 */
router.post('/searchProducts', (req: Request, res: Response) => {
    const { categoryId, query, sort, page = 1, limit = 12 } = req.body;

    let filtered = [...products];

    // Filter by category
    if (categoryId) {
        filtered = filtered.filter((p) => p.categoryId === categoryId);
    }

    // Search by name (case-insensitive)
    if (query) {
        const q = query.toLowerCase();
        filtered = filtered.filter(
            (p) =>
                p.name.toLowerCase().includes(q) ||
                p.description.toLowerCase().includes(q) ||
                p.customFields.coverage.toLowerCase().includes(q),
        );
    }

    // Sort
    if (sort) {
        switch (sort) {
            case 'price-asc':
                filtered.sort((a, b) => (a.price.special ?? a.price.regular) - (b.price.special ?? b.price.regular));
                break;
            case 'price-desc':
                filtered.sort((a, b) => (b.price.special ?? b.price.regular) - (a.price.special ?? a.price.regular));
                break;
            case 'name-asc':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'name-desc':
                filtered.sort((a, b) => b.name.localeCompare(a.name));
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
        }
    }

    // Pagination
    const totalProducts = filtered.length;
    const totalPages = Math.ceil(totalProducts / limit);
    const startIndex = (page - 1) * limit;
    const paginatedProducts = filtered.slice(startIndex, startIndex + limit);

    res.json({
        products: paginatedProducts,
        pagination: {
            currentPage: page,
            totalPages,
            totalProducts,
            limit,
        },
    });
});

/**
 * POST /commerce/getProductDetails
 *
 * Get a single product by ID or slug.
 *
 * In Globee: sdk.unified.getProductDetails({ id }) or sdk.catalog.getProductDetails({ id, sku })
 */
router.post('/getProductDetails', (req: Request, res: Response) => {
    const { id, slug } = req.body;

    const product = products.find((p) => p.id === id || p.slug === slug);

    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    // Return related products (same category, excluding current)
    const relatedProducts = products
        .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
        .slice(0, 4);

    res.json({
        product,
        relatedProducts,
    });
});

export default router;
