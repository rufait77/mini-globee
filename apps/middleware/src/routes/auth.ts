/**
 * AUTHENTICATION API ROUTES
 *
 * Handles login, register, logout, and get-current-customer.
 *
 * In Globee: Middleware sets httpOnly cookies for customer-data.
 * Here we do the same — store a customer ID in a cookie.
 *
 * In Globee: sdk.unified.loginCustomer() / registerCustomer() / getCustomer() / logoutCustomer()
 * In MiniGlobee: $fetch('/commerce/loginCustomer') etc.
 */

import { Router, Request, Response } from 'express';
import { customers, MockCustomer, orders } from '../mock-data/customers';
import { v4Fallback } from '../utils';

const router = Router();

const CUSTOMER_COOKIE = 'mini-globee-customer-id';

function getCurrentCustomer(req: Request): MockCustomer | null {
    const customerId = req.cookies?.[CUSTOMER_COOKIE];
    if (!customerId) return null;
    return customers.find((c) => c.id === customerId) || null;
}

/**
 * POST /commerce/loginCustomer
 * Body: { email: string, password: string }
 */
router.post('/loginCustomer', (req: Request, res: Response) => {
    const { email, password } = req.body;

    const customer = customers.find((c) => c.email === email && c.password === password);
    if (!customer) {
        return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Set customer cookie (like Globee's httpOnly customer-data cookie)
    res.cookie(CUSTOMER_COOKIE, customer.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' as const : 'lax' as const,
        maxAge: 2 * 24 * 60 * 60 * 1000, // 2 days (same as Globee's jwtTokenExpirationDays)
    });

    // Return customer data (without password!)
    const { password: _, ...safeCustomer } = customer;
    res.json({ customer: safeCustomer });
});

/**
 * POST /commerce/registerCustomer
 * Body: { email: string, password: string, firstName: string, lastName: string }
 */
router.post('/registerCustomer', (req: Request, res: Response) => {
    const { email, password, firstName, lastName } = req.body;

    // Check if email already exists
    if (customers.find((c) => c.email === email)) {
        return res.status(409).json({ error: 'Email already registered' });
    }

    // Create new customer
    const newCustomer: MockCustomer = {
        id: `cust-${v4Fallback().slice(0, 8)}`,
        email,
        password,
        firstName,
        lastName,
        createdAt: new Date().toISOString(),
    };
    customers.push(newCustomer);

    // Auto-login after registration
    res.cookie(CUSTOMER_COOKIE, newCustomer.id, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' as const : 'lax' as const,
        maxAge: 2 * 24 * 60 * 60 * 1000,
    });

    const { password: _, ...safeCustomer } = newCustomer;
    res.json({ customer: safeCustomer });
});

/**
 * POST /commerce/getCustomer
 * Returns the currently logged-in customer (from cookie)
 */
router.post('/getCustomer', (req: Request, res: Response) => {
    const customer = getCurrentCustomer(req);

    if (!customer) {
        return res.json({ customer: null });
    }

    const { password: _, ...safeCustomer } = customer;
    res.json({ customer: safeCustomer });
});

/**
 * POST /commerce/logoutCustomer
 * Clears the customer cookie
 */
router.post('/logoutCustomer', (_req: Request, res: Response) => {
    res.clearCookie(CUSTOMER_COOKIE);
    res.json({ success: true });
});

/**
 * POST /commerce/getCustomerOrders
 * Returns orders for the logged-in customer
 */
router.post('/getCustomerOrders', (req: Request, res: Response) => {
    const customer = getCurrentCustomer(req);
    if (!customer) {
        return res.status(401).json({ error: 'Not logged in' });
    }

    const customerOrders = orders.filter((o) => o.customerId === customer.id);
    res.json({ orders: customerOrders });
});

export default router;
