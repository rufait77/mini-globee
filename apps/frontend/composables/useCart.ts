/**
 * useCart — Composable for cart operations.
 *
 * NOW USING REAL ALOKAI SDK:
 *   sdk.unified.getCart()
 *   sdk.unified.addCartLineItem({ productId, quantity })
 *   sdk.unified.removeCartLineItem({ lineItemId })
 *   sdk.unified.updateCartLineItem({ lineItemId, quantity })
 *
 * GLOBEE EQUIVALENT: composables/useCart/*.ts
 */

import type { Cart } from '~/types';

export const useCart = () => {
    const sdk = useSdk();

    // State — 'useCart-main' matches Globee's key
    const cart = useState<Cart | null>('useCart-main', () => null);
    const loading = useState<boolean>('cart-loading', () => false);

    const fetchCart = async () => {
        loading.value = true;
        try {
            const response = await sdk.unified.getCart();
            cart.value = response.cart;
        } catch (e) {
            console.error('fetchCart error:', e);
        } finally {
            loading.value = false;
        }
    };

    const addToCart = async (productId: string, quantity: number = 1) => {
        const { success, error: notifError } = useNotification();
        loading.value = true;
        try {
            const response = await sdk.unified.addCartLineItem({ productId, quantity });
            cart.value = response.cart;
            success('Added to cart!');
        } catch (e) {
            console.error('addToCart error:', e);
            notifError('Failed to add to cart');
        } finally {
            loading.value = false;
        }
    };

    const removeFromCart = async (lineItemId: string) => {
        loading.value = true;
        try {
            const response = await sdk.unified.removeCartLineItem({ lineItemId });
            cart.value = response.cart;
        } catch (e) {
            console.error('removeFromCart error:', e);
        } finally {
            loading.value = false;
        }
    };

    const updateQuantity = async (lineItemId: string, quantity: number) => {
        loading.value = true;
        try {
            const response = await sdk.unified.updateCartLineItem({ lineItemId, quantity });
            cart.value = response.cart;
        } catch (e) {
            console.error('updateQuantity error:', e);
        } finally {
            loading.value = false;
        }
    };

    const cartItemCount = computed(() => cart.value?.totalItems ?? 0);
    const cartTotal = computed(() => cart.value?.totalPrice ?? 0);

    return {
        cart,
        loading,
        cartItemCount,
        cartTotal,
        fetchCart,
        addToCart,
        removeFromCart,
        updateQuantity,
    };
};
