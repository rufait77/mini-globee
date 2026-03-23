/**
 * CATEGORY API ROUTES
 *
 * In Globee: sdk.unified.getCategory() / sdk.catalog.getCategories()
 * In MiniGlobee: $fetch('/commerce/getCategories')
 */

import { Router, Request, Response } from 'express';
import { categories } from '../mock-data/categories';

const router = Router();

/**
 * POST /commerce/getCategories
 * Returns all categories
 */
router.post('/getCategories', (_req: Request, res: Response) => {
    res.json({ categories });
});

/**
 * POST /commerce/getCategory
 * Returns a single category by ID or slug
 */
router.post('/getCategory', (req: Request, res: Response) => {
    const { id, slug } = req.body;

    const category = categories.find((c) => c.id === id || c.slug === slug);

    if (!category) {
        return res.status(404).json({ error: 'Category not found' });
    }

    res.json({ category });
});

export default router;
