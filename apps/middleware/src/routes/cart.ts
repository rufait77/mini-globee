/**
 * CART API ROUTES
 *
 * Cart state is stored in-memory on the server, keyed by a cart ID stored in a cookie.
 * This mimics how Globee's middleware stores cart IDs in httpOnly cookies.
 *
 * In Globee: sdk.unified.getCart() / addCartLineItem() / removeCartLineItem()
 * In MiniGlobee: $fetch('/commerce/getCart') etc.
 */

import { Router, Request, Response } from 'express';
import { products } from '../mock-data/products';
import { v4Fallback } from '../utils';

export interface CartLineItem {
    id: string;           // Unique line item ID
    productId: string;
    name: string;
    slug: string;
    sku: string;
    image: string;
    price: number;        // Price per unit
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

// In-memory cart storage (resets when server restarts)
const carts: Map<string, Cart> = new Map();

const CART_COOKIE = 'mini-globee-cart-id';

function getOrCreateCart(req: Request, res: Response): Cart {
    let cartId = req.cookies?.[CART_COOKIE];

    if (cartId && carts.has(cartId)) {
        return carts.get(cartId)!;
    }

    // Create new cart
    cartId = v4Fallback();
    const cart: Cart = {
        id: cartId,
        lineItems: [],
        totalItems: 0,
        totalPrice: 0,
    };
    carts.set(cartId, cart);

    // Set cookie so frontend can identify this cart on next request
    res.cookie(CART_COOKIE, cartId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' as const : 'lax' as const,
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return cart;
}

function recalculate(cart: Cart): void {
    cart.totalItems = cart.lineItems.reduce((sum, item) => sum + item.quantity, 0);
    cart.totalPrice = cart.lineItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    cart.totalPrice = Math.round(cart.totalPrice * 100) / 100; // Fix floating point
}

const router = Router();

/**
 * POST /commerce/getCart
 * Returns the current cart (or creates an empty one)
 */
router.post('/getCart', (req: Request, res: Response) => {
    const cart = getOrCreateCart(req, res);
    res.json({ cart });
});

/**
 * POST /commerce/addCartLineItem
 * Adds a product to the cart
 * Body: { productId: string, quantity?: number }
 */
router.post('/addCartLineItem', (req: Request, res: Response) => {
    const { productId, quantity = 1 } = req.body;
    const cart = getOrCreateCart(req, res);

    const product = products.find((p) => p.id === productId);
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }

    // Check if already in cart → increase quantity
    const existing = cart.lineItems.find((item) => item.productId === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.lineItems.push({
            id: v4Fallback(),
            productId: product.id,
            name: product.name,
            slug: product.slug,
            sku: product.sku,
            image: product.images[0]?.url || '',
            price: product.price.special ?? product.price.regular,
            quantity,
            customFields: {
                data: product.customFields.data,
                validity: product.customFields.validity,
                coverage: product.customFields.coverage,
            },
        });
    }

    recalculate(cart);
    res.json({ cart });
});

/**
 * POST /commerce/removeCartLineItem
 * Removes an item from the cart
 * Body: { lineItemId: string }
 */
router.post('/removeCartLineItem', (req: Request, res: Response) => {
    const { lineItemId } = req.body;
    const cart = getOrCreateCart(req, res);

    cart.lineItems = cart.lineItems.filter((item) => item.id !== lineItemId);
    recalculate(cart);

    res.json({ cart });
});

/**
 * POST /commerce/updateCartLineItem
 * Updates quantity of a cart item
 * Body: { lineItemId: string, quantity: number }
 */
router.post('/updateCartLineItem', (req: Request, res: Response) => {
    const { lineItemId, quantity } = req.body;
    const cart = getOrCreateCart(req, res);

    const item = cart.lineItems.find((i) => i.id === lineItemId);
    if (!item) {
        return res.status(404).json({ error: 'Cart item not found' });
    }

    if (quantity <= 0) {
        cart.lineItems = cart.lineItems.filter((i) => i.id !== lineItemId);
    } else {
        item.quantity = quantity;
    }

    recalculate(cart);
    res.json({ cart });
});

export default router;
