/**
 * MOCK CUSTOMER DATA
 *
 * Fake users for testing login/signup.
 * In Globee, customer data lives in BigCommerce.
 * Here we store it in memory — it resets every time the server restarts.
 */

export interface MockCustomer {
    id: string;
    email: string;
    password: string; // In real apps, NEVER store plain text! This is just for learning.
    firstName: string;
    lastName: string;
    createdAt: string;
}

// Pre-created test users you can log in with
export const customers: MockCustomer[] = [
    {
        id: 'cust-001',
        email: 'test@miniglobee.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
        createdAt: '2024-01-15T10:00:00Z',
    },
    {
        id: 'cust-002',
        email: 'john@example.com',
        password: 'john1234',
        firstName: 'John',
        lastName: 'Doe',
        createdAt: '2024-02-20T14:30:00Z',
    },
];

// Orders linked to customers
export interface MockOrder {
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

export const orders: MockOrder[] = [
    {
        id: 'order-001',
        customerId: 'cust-001',
        items: [
            { productId: 'prod-002', productName: 'Japan eSIM - 10GB', quantity: 1, price: 19.99 },
            { productId: 'prod-005', productName: 'Europe eSIM - 5GB', quantity: 2, price: 14.99 },
        ],
        total: 49.97,
        status: 'completed',
        createdAt: '2024-03-01T09:15:00Z',
    },
    {
        id: 'order-002',
        customerId: 'cust-001',
        items: [
            { productId: 'prod-010', productName: 'Global eSIM - 5GB', quantity: 1, price: 24.99 },
        ],
        total: 24.99,
        status: 'processing',
        createdAt: '2024-03-10T16:45:00Z',
    },
];
