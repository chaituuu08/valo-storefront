import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const DIST_DIR = path.join(__dirname, '../dist');

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to read/write JSON files safely
const readJsonFile = (filePath, fallbackValue = []) => {
  try {
    if (!fs.existsSync(filePath)) {
      return fallbackValue;
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error);
    return fallbackValue;
  }
};

const writeJsonFile = (filePath, data) => {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing file ${filePath}:`, error);
    return false;
  }
};

// API Endpoints

// 1. GET /api/products - Retrieve catalog
app.get('/api/products', (req, res) => {
  const products = readJsonFile(PRODUCTS_FILE, []);
  res.json(products);
});

// 2. POST /api/checkout - Process order submission
app.post('/api/checkout', (req, res) => {
  const { customer, cart, payment } = req.body;

  // Form Validations
  if (!cart || cart.length === 0) {
    return res.status(400).json({ success: false, message: 'Your shopping cart is empty.' });
  }
  if (!customer || !customer.name || !customer.email || !customer.address || !customer.city || !customer.zip) {
    return res.status(400).json({ success: false, message: 'Incomplete shipping details provided.' });
  }
  if (!payment || !payment.cardNumber || !payment.expiry || !payment.cvv || !payment.cardName) {
    return res.status(400).json({ success: false, message: 'Incomplete payment information provided.' });
  }

  // Calculate total price on server to prevent price tampering
  const productsCatalog = readJsonFile(PRODUCTS_FILE, []);
  let subtotal = 0;
  
  const verifiedItems = cart.map(cartItem => {
    const catalogProduct = productsCatalog.find(p => p.id === cartItem.product.id);
    if (!catalogProduct) {
      throw new Error(`Product ID ${cartItem.product.id} not found in catalog.`);
    }
    const itemCost = catalogProduct.price * cartItem.quantity;
    subtotal += itemCost;
    return {
      product: {
        id: catalogProduct.id,
        name: catalogProduct.name,
        price: catalogProduct.price
      },
      quantity: cartItem.quantity
    };
  });

  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  // Register Order
  const orderId = `VALO-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  const newOrder = {
    orderId,
    timestamp: new Date().toISOString(),
    customer: {
      name: customer.name,
      email: customer.email,
      address: customer.address,
      city: customer.city,
      zip: customer.zip
    },
    items: verifiedItems,
    summary: {
      subtotal,
      shipping,
      total
    }
  };

  // Persist order
  const orders = readJsonFile(ORDERS_FILE, []);
  orders.push(newOrder);
  const writeSuccess = writeJsonFile(ORDERS_FILE, orders);

  if (!writeSuccess) {
    return res.status(500).json({ success: false, message: 'Database error. Failed to record order.' });
  }

  res.status(201).json({
    success: true,
    orderId,
    total: total.toFixed(2),
    message: 'Order placed successfully!'
  });
});

// Production: Serve static built frontend assets
if (fs.existsSync(DIST_DIR)) {
  console.log(`Serving static files from: ${DIST_DIR}`);
  app.use(express.static(DIST_DIR));

  // Client-side single-page app fallback routing
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
} else {
  console.log('Production front-end directory "/dist" not found. API mode only.');
}

// Start Server
app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`  ValoStore API Server running on port ${PORT}`);
  console.log(`  http://localhost:${PORT}`);
  console.log(`========================================`);
});
