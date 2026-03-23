/**
 * MOCK PRODUCT DATA
 *
 * This is fake eSIM product data that mimics what BigCommerce would return.
 * In the real Globee project, this data comes from BigCommerce API.
 * Here we hardcode it so you can learn the architecture without needing a real backend.
 *
 * Each product follows the same shape as Alokai's Unified Data Layer (UDL).
 */

export interface MockProduct {
    id: string;
    sku: string;
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    price: {
        regular: number;
        special: number | null;
        currency: string;
    };
    images: {
        url: string;
        alt: string;
    }[];
    categoryId: string;
    categoryName: string;
    region: string;
    // eSIM-specific custom fields (like Globee's CustomProduct type)
    customFields: {
        data: string;       // e.g., "5GB", "10GB"
        validity: string;   // e.g., "7 Days", "30 Days"
        coverage: string;   // e.g., "Japan", "All of Asia"
        speed: string;      // e.g., "4G/LTE", "5G"
    };
    inStock: boolean;
    rating: number;
    reviewCount: number;
}

export const products: MockProduct[] = [
    // ─────────────────────────── ASIA ───────────────────────────
    {
        id: 'prod-001',
        sku: 'ESIM-JP-5GB',
        name: 'Japan eSIM - 5GB',
        slug: 'japan-esim-5gb',
        description:
            'Stay connected across Japan with 5GB of high-speed 4G/LTE data. Works with all major Japanese carriers including NTT Docomo and SoftBank. Perfect for a short trip — browse maps, message friends, and share photos without worrying about roaming charges.',
        shortDescription: '5GB data for Japan. 7-day validity. 4G/LTE speeds.',
        price: { regular: 12.99, special: null, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/018937/white?text=Japan+eSIM+5GB', alt: 'Japan eSIM 5GB' },
            { url: 'https://placehold.co/600x400/016b2a/white?text=Japan+Coverage', alt: 'Japan Coverage Map' },
        ],
        categoryId: 'cat-asia',
        categoryName: 'Asia',
        region: 'Asia',
        customFields: { data: '5GB', validity: '7 Days', coverage: 'Japan', speed: '4G/LTE' },
        inStock: true,
        rating: 4.7,
        reviewCount: 234,
    },
    {
        id: 'prod-002',
        sku: 'ESIM-JP-10GB',
        name: 'Japan eSIM - 10GB',
        slug: 'japan-esim-10gb',
        description:
            'Our most popular Japan plan! 10GB of blazing-fast data across all of Japan. Stream videos, video call home, and use GPS navigation without limits. Covers all major cities including Tokyo, Osaka, Kyoto, and rural areas.',
        shortDescription: '10GB data for Japan. 30-day validity. 4G/LTE speeds.',
        price: { regular: 24.99, special: 19.99, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/018937/white?text=Japan+eSIM+10GB', alt: 'Japan eSIM 10GB' },
        ],
        categoryId: 'cat-asia',
        categoryName: 'Asia',
        region: 'Asia',
        customFields: { data: '10GB', validity: '30 Days', coverage: 'Japan', speed: '4G/LTE' },
        inStock: true,
        rating: 4.9,
        reviewCount: 512,
    },
    {
        id: 'prod-003',
        sku: 'ESIM-TH-3GB',
        name: 'Thailand eSIM - 3GB',
        slug: 'thailand-esim-3gb',
        description:
            'Explore Thailand with 3GB of data. Perfect for navigating Bangkok, booking rides, and staying connected on the islands. Works with AIS and DTAC networks for excellent coverage.',
        shortDescription: '3GB data for Thailand. 7-day validity. 4G/LTE speeds.',
        price: { regular: 8.99, special: null, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/eb6d00/white?text=Thailand+eSIM+3GB', alt: 'Thailand eSIM 3GB' },
        ],
        categoryId: 'cat-asia',
        categoryName: 'Asia',
        region: 'Asia',
        customFields: { data: '3GB', validity: '7 Days', coverage: 'Thailand', speed: '4G/LTE' },
        inStock: true,
        rating: 4.5,
        reviewCount: 178,
    },
    {
        id: 'prod-004',
        sku: 'ESIM-ASIA-10GB',
        name: 'Asia Multi-Country - 10GB',
        slug: 'asia-multi-country-10gb',
        description:
            'One eSIM for all of Asia! Covers Japan, Thailand, South Korea, Singapore, Malaysia, Indonesia, Vietnam, and more. Perfect for multi-country trips across the continent.',
        shortDescription: '10GB data across 15 Asian countries. 30-day validity.',
        price: { regular: 34.99, special: 29.99, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/018937/white?text=Asia+Multi+10GB', alt: 'Asia Multi-Country eSIM' },
        ],
        categoryId: 'cat-asia',
        categoryName: 'Asia',
        region: 'Asia',
        customFields: { data: '10GB', validity: '30 Days', coverage: '15 Asian Countries', speed: '4G/LTE' },
        inStock: true,
        rating: 4.6,
        reviewCount: 89,
    },

    // ─────────────────────────── EUROPE ───────────────────────────
    {
        id: 'prod-005',
        sku: 'ESIM-EU-5GB',
        name: 'Europe eSIM - 5GB',
        slug: 'europe-esim-5gb',
        description:
            'Travel across Europe with one eSIM. Covers all EU countries plus UK, Switzerland, and Norway. Works seamlessly as you cross borders — no need to switch SIMs or plans.',
        shortDescription: '5GB data across 30+ European countries. 15-day validity.',
        price: { regular: 14.99, special: null, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/1a3a8a/white?text=Europe+eSIM+5GB', alt: 'Europe eSIM 5GB' },
        ],
        categoryId: 'cat-europe',
        categoryName: 'Europe',
        region: 'Europe',
        customFields: { data: '5GB', validity: '15 Days', coverage: '30+ European Countries', speed: '4G/LTE' },
        inStock: true,
        rating: 4.8,
        reviewCount: 342,
    },
    {
        id: 'prod-006',
        sku: 'ESIM-EU-20GB',
        name: 'Europe eSIM - 20GB',
        slug: 'europe-esim-20gb',
        description:
            'Our premium Europe plan with 20GB. Stream, work remotely, and share your adventure with plenty of data. Includes 5G where available in major European cities.',
        shortDescription: '20GB data across 30+ European countries. 30-day validity. 5G ready.',
        price: { regular: 39.99, special: 34.99, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/1a3a8a/white?text=Europe+eSIM+20GB', alt: 'Europe eSIM 20GB' },
        ],
        categoryId: 'cat-europe',
        categoryName: 'Europe',
        region: 'Europe',
        customFields: { data: '20GB', validity: '30 Days', coverage: '30+ European Countries', speed: '5G/4G' },
        inStock: true,
        rating: 4.9,
        reviewCount: 267,
    },
    {
        id: 'prod-007',
        sku: 'ESIM-UK-10GB',
        name: 'UK eSIM - 10GB',
        slug: 'uk-esim-10gb',
        description:
            'Stay connected in the United Kingdom with 10GB of data. Full coverage across England, Scotland, Wales, and Northern Ireland. Works with EE and Three networks.',
        shortDescription: '10GB data for the UK. 30-day validity. 4G/LTE speeds.',
        price: { regular: 19.99, special: null, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/c8102e/white?text=UK+eSIM+10GB', alt: 'UK eSIM 10GB' },
        ],
        categoryId: 'cat-europe',
        categoryName: 'Europe',
        region: 'Europe',
        customFields: { data: '10GB', validity: '30 Days', coverage: 'United Kingdom', speed: '4G/LTE' },
        inStock: true,
        rating: 4.6,
        reviewCount: 156,
    },

    // ─────────────────────────── AMERICAS ───────────────────────────
    {
        id: 'prod-008',
        sku: 'ESIM-US-10GB',
        name: 'USA eSIM - 10GB',
        slug: 'usa-esim-10gb',
        description:
            'Coast-to-coast coverage across the United States. Works with T-Mobile network for nationwide 4G/LTE and 5G coverage. Perfect for road trips and business travel.',
        shortDescription: '10GB data for the USA. 30-day validity. 5G/4G speeds.',
        price: { regular: 22.99, special: null, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/3c3b6e/white?text=USA+eSIM+10GB', alt: 'USA eSIM 10GB' },
        ],
        categoryId: 'cat-americas',
        categoryName: 'Americas',
        region: 'Americas',
        customFields: { data: '10GB', validity: '30 Days', coverage: 'United States', speed: '5G/4G' },
        inStock: true,
        rating: 4.4,
        reviewCount: 198,
    },
    {
        id: 'prod-009',
        sku: 'ESIM-BR-5GB',
        name: 'Brazil eSIM - 5GB',
        slug: 'brazil-esim-5gb',
        description:
            'Navigate Brazil with ease. Coverage across all major cities including São Paulo, Rio de Janeiro, and Brasília. Works with Claro and Vivo networks.',
        shortDescription: '5GB data for Brazil. 15-day validity. 4G/LTE speeds.',
        price: { regular: 11.99, special: 9.99, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/009c3b/white?text=Brazil+eSIM+5GB', alt: 'Brazil eSIM 5GB' },
        ],
        categoryId: 'cat-americas',
        categoryName: 'Americas',
        region: 'Americas',
        customFields: { data: '5GB', validity: '15 Days', coverage: 'Brazil', speed: '4G/LTE' },
        inStock: true,
        rating: 4.3,
        reviewCount: 87,
    },

    // ─────────────────────────── GLOBAL ───────────────────────────
    {
        id: 'prod-010',
        sku: 'ESIM-GLOBAL-5GB',
        name: 'Global eSIM - 5GB',
        slug: 'global-esim-5gb',
        description:
            'The ultimate travel companion. One eSIM that works in 100+ countries worldwide. From Tokyo to Paris to New York — stay connected wherever your journey takes you.',
        shortDescription: '5GB data in 100+ countries. 30-day validity. 4G/LTE speeds.',
        price: { regular: 29.99, special: 24.99, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/333333/white?text=Global+eSIM+5GB', alt: 'Global eSIM 5GB' },
        ],
        categoryId: 'cat-global',
        categoryName: 'Global',
        region: 'Global',
        customFields: { data: '5GB', validity: '30 Days', coverage: '100+ Countries', speed: '4G/LTE' },
        inStock: true,
        rating: 4.7,
        reviewCount: 445,
    },
    {
        id: 'prod-011',
        sku: 'ESIM-GLOBAL-20GB',
        name: 'Global eSIM - 20GB',
        slug: 'global-esim-20gb',
        description:
            'Our biggest global plan for heavy travelers and digital nomads. 20GB across 100+ countries with 30-day validity. Work remotely from anywhere in the world.',
        shortDescription: '20GB data in 100+ countries. 30-day validity. 4G/LTE speeds.',
        price: { regular: 59.99, special: 49.99, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/333333/white?text=Global+eSIM+20GB', alt: 'Global eSIM 20GB' },
        ],
        categoryId: 'cat-global',
        categoryName: 'Global',
        region: 'Global',
        customFields: { data: '20GB', validity: '30 Days', coverage: '100+ Countries', speed: '4G/LTE' },
        inStock: false,
        rating: 4.8,
        reviewCount: 312,
    },
    {
        id: 'prod-012',
        sku: 'ESIM-GLOBAL-UNLIM',
        name: 'Global eSIM - Unlimited',
        slug: 'global-esim-unlimited',
        description:
            'Unlimited data worldwide. No throttling, no caps, no worries. The premium choice for business travelers who need reliable connectivity everywhere. Fair usage policy applies after 50GB.',
        shortDescription: 'Unlimited data in 100+ countries. 30-day validity. Premium speeds.',
        price: { regular: 89.99, special: null, currency: 'USD' },
        images: [
            { url: 'https://placehold.co/600x400/8b5cf6/white?text=Global+Unlimited', alt: 'Global Unlimited eSIM' },
        ],
        categoryId: 'cat-global',
        categoryName: 'Global',
        region: 'Global',
        customFields: { data: 'Unlimited', validity: '30 Days', coverage: '100+ Countries', speed: '5G/4G' },
        inStock: true,
        rating: 4.9,
        reviewCount: 156,
    },
];
