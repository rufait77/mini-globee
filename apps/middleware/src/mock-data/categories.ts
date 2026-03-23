/**
 * MOCK CATEGORY DATA
 *
 * Categories organize products into groups.
 * In Globee, these come from BigCommerce. Here they're hardcoded.
 */

export interface MockCategory {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    parentId: string | null; // null = top-level category
    productCount: number;
}

export const categories: MockCategory[] = [
    {
        id: 'cat-asia',
        name: 'Asia',
        slug: 'asia',
        description: 'eSIM plans for Asian countries including Japan, Thailand, South Korea, and more.',
        image: 'https://placehold.co/400x300/018937/white?text=Asia',
        parentId: null,
        productCount: 4,
    },
    {
        id: 'cat-europe',
        name: 'Europe',
        slug: 'europe',
        description: 'eSIM plans for European countries. One plan, 30+ countries.',
        image: 'https://placehold.co/400x300/1a3a8a/white?text=Europe',
        parentId: null,
        productCount: 3,
    },
    {
        id: 'cat-americas',
        name: 'Americas',
        slug: 'americas',
        description: 'eSIM plans for North and South America including USA, Canada, Brazil, and more.',
        image: 'https://placehold.co/400x300/3c3b6e/white?text=Americas',
        parentId: null,
        productCount: 2,
    },
    {
        id: 'cat-global',
        name: 'Global',
        slug: 'global',
        description: 'Worldwide eSIM plans that work in 100+ countries. One eSIM for the entire planet.',
        image: 'https://placehold.co/400x300/333333/white?text=Global',
        parentId: null,
        productCount: 3,
    },
];
