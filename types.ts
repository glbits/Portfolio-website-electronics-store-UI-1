export type Category = 'Lighting' | 'Fans' | 'Wiring' | 'Switches' | 'Tools' | 'Smart Home';

export interface ProductSpecs {
  [key: string]: string;
}

export interface Product {
  id: string;
  title: string;
  category: Category;
  price: number;
  description: string;
  specs: ProductSpecs;
  images: string[];
  stock: number;
  featured: boolean;
}

export interface Enquiry {
  id: string;
  productId?: string;
  productName?: string;
  customerName: string;
  customerEmail: string;
  message: string;
  date: string;
  status: 'Pending' | 'Read';
}

export type Page = 'HOME' | 'PRODUCTS' | 'PRODUCT_DETAIL' | 'CONTACT' | 'ADMIN';

export interface AdminStats {
  totalProducts: number;
  totalValue: number;
  lowStock: number;
}