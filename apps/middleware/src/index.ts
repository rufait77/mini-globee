import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

// Import route handlers
import productRoutes from './routes/products';
import categoryRoutes from './routes/categories';
import cartRoutes from './routes/cart';
import authRoutes from './routes/auth';

const app = express();
const PORT = process.env.API_PORT || 4000;

// ---------------------------------------------------------------------------
// Middleware Setup
// ---------------------------------------------------------------------------
// CORS: Allow the frontend (port 3333) to make requests to this server.
// Without this, the browser would block cross-origin requests.
// CORS origins: read from env var in production, fallback to localhost for dev
const corsOrigins = process.env.CORS_ORIGINS
    ? process.env.CORS_ORIGINS.split(',')
    : ['http://localhost:3333', 'http://localhost:3000'];

app.use(
    cors({
        origin: corsOrigins,
        credentials: true,
    }),
);

// Parse JSON request bodies (e.g., when frontend sends { productId: '123' })
app.use(bodyParser.json());

// Parse cookies from incoming requests
app.use(cookieParser());

// Log every HTTP request to the terminal (helpful for debugging)
app.use(morgan('dev'));

// ---------------------------------------------------------------------------
// SDK Request Format Unwrapper
// ---------------------------------------------------------------------------
// The Alokai SDK's middlewareModule sends arguments wrapped in an ARRAY:
//   sdk.unified.getProductDetails({ id: 'prod-010' })
//   → POST body: [{ id: 'prod-010' }]     ← Array!
//
// But our route handlers expect a plain object:
//   req.body.id → 'prod-010'
//
// This middleware unwraps the array so our routes work with both formats:
//   - SDK calls (array): [{ id: 'x' }] → { id: 'x' }
//   - Direct $fetch calls (object): { id: 'x' } → { id: 'x' } (unchanged)
//
// In the REAL Globee middleware, @vue-storefront/middleware handles this
// unwrapping automatically. Since we're using plain Express, we do it manually.
app.use('/commerce', (req, _res, next) => {
    if (Array.isArray(req.body) && req.body.length > 0) {
        req.body = req.body[0]; // Unwrap first argument from array
    }
    next();
});

// ---------------------------------------------------------------------------
// Health Check Endpoint
// ---------------------------------------------------------------------------
app.get('/healthz', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ---------------------------------------------------------------------------
// Commerce API Routes
// ---------------------------------------------------------------------------
// All routes are mounted under /commerce — same path as Globee's middleware.
//
// In Globee: sdk.unified.searchProducts() → POST /commerce/searchProducts
// In MiniGlobee: $fetch('/commerce/searchProducts') → same route, mock data
//
// This means when you eventually connect the real Alokai SDK,
// the routes will already match!
app.use('/commerce', productRoutes);
app.use('/commerce', categoryRoutes);
app.use('/commerce', cartRoutes);
app.use('/commerce', authRoutes);

// List all available endpoints
app.get('/commerce', (_req, res) => {
    res.json({
        message: 'MiniGlobee Commerce API',
        endpoints: {
            products: [
                'POST /commerce/searchProducts     — Search/filter products',
                'POST /commerce/getProductDetails   — Get single product by id/slug',
            ],
            categories: [
                'POST /commerce/getCategories       — Get all categories',
                'POST /commerce/getCategory          — Get single category by id/slug',
            ],
            cart: [
                'POST /commerce/getCart              — Get current cart',
                'POST /commerce/addCartLineItem      — Add product to cart',
                'POST /commerce/removeCartLineItem   — Remove item from cart',
                'POST /commerce/updateCartLineItem   — Update item quantity',
            ],
            auth: [
                'POST /commerce/loginCustomer        — Login',
                'POST /commerce/registerCustomer     — Register',
                'POST /commerce/getCustomer          — Get current customer',
                'POST /commerce/logoutCustomer       — Logout',
                'POST /commerce/getCustomerOrders    — Get customer orders',
            ],
        },
    });
});

// ---------------------------------------------------------------------------
// Start the server
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
    console.log('');
    console.log('===========================================');
    console.log(`  MiniGlobee Middleware running on port ${PORT}`);
    console.log(`  http://localhost:${PORT}`);
    console.log('  ');
    console.log('  Endpoints: /commerce');
    console.log('  Health:    /healthz');
    console.log('===========================================');
    console.log('');
});
