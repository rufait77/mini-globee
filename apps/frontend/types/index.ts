/**
 * SHARED TYPES
 *
 * These types define the shape of data flowing between frontend and middleware.
 * In Globee, these come from @vsf-enterprise/unified-api-bigcommerce.
 * Here we define them manually to match our mock data.
 */

// ─────────────────────────── Products ───────────────────────────

export interface Product {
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
    customFields: {
        data: string;
        validity: string;
        coverage: string;
        speed: string;
    };
    inStock: boolean;
    rating: number;
    reviewCount: number;
}

export interface SearchProductsResponse {
    products: Product[];
    pagination: {
        currentPage: number;
        totalPages: number;
        totalProducts: number;
        limit: number;
    };
}

export interface ProductDetailsResponse {
    product: Product;
    relatedProducts: Product[];
}

// ─────────────────────────── Categories ───────────────────────────

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image: string;
    parentId: string | null;
    productCount: number;
}

// ─────────────────────────── Cart ───────────────────────────

export interface CartLineItem {
    id: string;
    productId: string;
    name: string;
    slug: string;
    sku: string;
    image: string;
    price: number;
    quantity: number;
    customFields: {
        data: string;
        validity: string;
        coverage: string;
    };
}

export interface Cart {
    id: string;
    lineItems: CartLineItem[];
    totalItems: number;
    totalPrice: number;
}

// ─────────────────────────── Customer ───────────────────────────

export interface Customer {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    createdAt: string;
}

export interface Order {
    id: string;
    customerId: string;
    items: {
        productId: string;
        productName: string;
        quantity: number;
        price: number;
    }[];
    total: number;
    status: 'pending' | 'processing' | 'completed' | 'cancelled';
    createdAt: string;
}
