import { Product, Enquiry, AdminStats } from '../types';
import { INITIAL_PRODUCTS } from '../constants';

const PRODUCTS_KEY = 'electrovault_products_v3';
const ENQUIRIES_KEY = 'electrovault_enquiries';

// --- Backend Simulation Utilities ---

/**
 * Simulates network latency typical of a cloud database connection.
 * Random delay between 300ms and 800ms.
 */
const simulateLatency = () => new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

// Initialize "Database" (LocalStorage)
const initDB = () => {
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem(ENQUIRIES_KEY)) {
    localStorage.setItem(ENQUIRIES_KEY, JSON.stringify([]));
  }
};

initDB();

// --- Async Service Layer (The "Backend") ---

export const db = {
  getProducts: async (): Promise<Product[]> => {
    await simulateLatency();
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [];
  },

  getProductById: async (id: string): Promise<Product | undefined> => {
    await simulateLatency();
    const data = localStorage.getItem(PRODUCTS_KEY);
    const products: Product[] = data ? JSON.parse(data) : [];
    return products.find(p => p.id === id);
  },

  addProduct: async (product: Product): Promise<void> => {
    await simulateLatency();
    const data = localStorage.getItem(PRODUCTS_KEY);
    const products: Product[] = data ? JSON.parse(data) : [];
    products.push(product);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  updateProduct: async (updatedProduct: Product): Promise<void> => {
    await simulateLatency();
    const data = localStorage.getItem(PRODUCTS_KEY);
    let products: Product[] = data ? JSON.parse(data) : [];
    products = products.map(p => p.id === updatedProduct.id ? updatedProduct : p);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  deleteProduct: async (id: string): Promise<void> => {
    await simulateLatency();
    const data = localStorage.getItem(PRODUCTS_KEY);
    let products: Product[] = data ? JSON.parse(data) : [];
    products = products.filter(p => p.id !== id);
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  addEnquiry: async (enquiry: Enquiry): Promise<void> => {
    await simulateLatency();
    const data = localStorage.getItem(ENQUIRIES_KEY);
    const enquiries: Enquiry[] = data ? JSON.parse(data) : [];
    enquiries.unshift(enquiry);
    localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(enquiries));
  },

  getEnquiries: async (): Promise<Enquiry[]> => {
    await simulateLatency();
    const data = localStorage.getItem(ENQUIRIES_KEY);
    return data ? JSON.parse(data) : [];
  },

  getStats: async (): Promise<AdminStats> => {
    await simulateLatency();
    const data = localStorage.getItem(PRODUCTS_KEY);
    const products: Product[] = data ? JSON.parse(data) : [];
    return {
      totalProducts: products.length,
      totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
      lowStock: products.filter(p => p.stock < 10).length,
    };
  }
};