/**
 * useCustomer — Composable for authentication and customer data.
 *
 * NOW USING REAL ALOKAI SDK:
 *   sdk.unified.loginCustomer({ email, password })
 *   sdk.unified.registerCustomer({ email, password, firstName, lastName })
 *   sdk.unified.getCustomer()
 *   sdk.unified.logoutCustomer()
 *   sdk.unified.getCustomerOrders()
 *
 * GLOBEE EQUIVALENT: composables/useCustomer/*.ts
 */

import type { Customer, Order } from '~/types';

export const useCustomer = () => {
    const sdk = useSdk();

    // State — 'useCustomer' matches Globee's key
    const customer = useState<Customer | null>('useCustomer', () => null);
    const loading = useState<boolean>('customer-loading', () => false);
    const error = useState<string | null>('customer-error', () => null);
    const orders = useState<Order[]>('customer-orders', () => []);

    const getCustomer = async () => {
        try {
            const response = await sdk.unified.getCustomer();
            customer.value = response.customer;
        } catch (e) {
            customer.value = null;
        }
    };

    const login = async (email: string, password: string) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await sdk.unified.loginCustomer({ email, password });
            customer.value = response.customer;
            return { success: true };
        } catch (e: any) {
            error.value = e?.data?.error || 'Login failed';
            return { success: false, error: error.value };
        } finally {
            loading.value = false;
        }
    };

    const register = async (data: {
        email: string;
        password: string;
        firstName: string;
        lastName: string;
    }) => {
        loading.value = true;
        error.value = null;
        try {
            const response = await sdk.unified.registerCustomer(data);
            customer.value = response.customer;
            return { success: true };
        } catch (e: any) {
            error.value = e?.data?.error || 'Registration failed';
            return { success: false, error: error.value };
        } finally {
            loading.value = false;
        }
    };

    const logout = async () => {
        try {
            await sdk.unified.logoutCustomer();
            customer.value = null;
            orders.value = [];
        } catch (e) {
            console.error('logout error:', e);
        }
    };

    const fetchOrders = async () => {
        try {
            const response = await sdk.unified.getCustomerOrders();
            orders.value = response.orders;
        } catch (e) {
            console.error('fetchOrders error:', e);
        }
    };

    const isLoggedIn = computed(() => !!customer.value);
    const fullName = computed(() =>
        customer.value ? `${customer.value.firstName} ${customer.value.lastName}` : '',
    );

    return {
        customer,
        loading,
        error,
        orders,
        isLoggedIn,
        fullName,
        getCustomer,
        login,
        register,
        logout,
        fetchOrders,
    };
};
