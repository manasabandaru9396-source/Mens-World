const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: string;
  originalPrice?: string;
  rating: number;
  image: string;
  relatedImages: string[];
  badge?: string;
  description: string;
  category: string;
}

export interface CategoryData {
  title: string;
  description: string;
  products: Product[];
}

// Fetch all products
export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${API_BASE}/products`);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

// Fetch products by category
export async function fetchCategory(slug: string): Promise<CategoryData> {
  const res = await fetch(`${API_BASE}/categories/${slug}`);
  if (!res.ok) throw new Error('Failed to fetch category');
  return res.json();
}

// Create a new product
export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
  });
  if (!res.ok) throw new Error('Failed to create product');
  return res.json();
}

// Update a product
export async function updateProduct(category: string, id: number, updates: Partial<Product>): Promise<Product> {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category, id, ...updates })
  });
  if (!res.ok) throw new Error('Failed to update product');
  return res.json();
}

// Delete a product
export async function deleteProduct(category: string, id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/products`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category, id })
  });
  if (!res.ok) throw new Error('Failed to delete product');
}
