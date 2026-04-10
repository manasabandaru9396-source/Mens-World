import mongoose from 'mongoose';
import { promises as fs } from 'fs';
import { join } from 'path';

// Define the connection string (Atlas URI should be in .env)
const MONGODB_URI = process.env.MONGODB_URI;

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

// Mongoose Connections Logic
let cached = (global as any).mongoose;
if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (!MONGODB_URI) return null;
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, { 
      serverSelectionTimeoutMS: 2000 // Faster timeout (2s) to allow JSON fallback
    }).then((mongoose) => mongoose);
  }
  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (e) {
    cached.promise = null; // Reset promise to try again later
    throw e;
  }
}

// Mongoose Models
const productSchema = new mongoose.Schema({
  id: { type: Number, unique: true },
  name: String,
  brand: String,
  price: String,
  originalPrice: String,
  rating: Number,
  image: String,
  relatedImages: [String],
  badge: String,
  description: String,
  category: String,
});

const categorySchema = new mongoose.Schema({
  slug: { type: String, unique: true },
  title: String,
  description: String,
});

const adminSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: { type: String },
  role: { type: String, default: 'admin' }
});

const ProductModel = mongoose.models.Product || mongoose.model('Product', productSchema);
const CategoryModel = mongoose.models.Category || mongoose.model('Category', categorySchema);
const AdminModel = mongoose.models.Admin || mongoose.model('Admin', adminSchema);

const DATA_FILE = join(process.cwd(), 'data', 'products.json');

// Helper to read from local JSON (fallback)
async function getLocalData(): Promise<Record<string, CategoryData>> {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading local data:', error);
    return {};
  }
}

// Migration logic: Run once to seed Atlas from products.json
async function ensureConnectedAndMigrated() {
  try {
    const conn = await connectDB();
    if (!conn) return false;
    
    // Migrate products and categories
    const productCount = await ProductModel.countDocuments();
    if (productCount === 0) {
      const categories = await getLocalData();
      for (const [slug, catData] of Object.entries(categories) as [string, any][]) {
        await CategoryModel.findOneAndUpdate(
          { slug },
          { title: catData.title, description: catData.description },
          { upsert: true }
        );
        if (catData.products && catData.products.length > 0) {
          const productsWithSlug = catData.products.map((p: any) => ({ ...p, category: slug }));
          await ProductModel.insertMany(productsWithSlug);
        }
      }
      console.log('Successfully migrated product data to MongoDB Atlas');
    }

    // Migrate Admin credentials
    const adminCount = await AdminModel.countDocuments();
    if (adminCount === 0) {
      await AdminModel.create({
        email: 'manasa@gmail.com',
        password: 'Manasa@9396'
      });
      console.log('Successfully migrated admin credentials to MongoDB Atlas');
    }

    return true;
  } catch (error) {
    console.warn('MongoDB not reachable, using local JSON fallback.');
    return false;
  }
}

export async function getAdminByEmail(email: string) {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) {
    // Fallback to hardcoded for now if DB is down
    if (email === 'manasa@gmail.com') return { email: 'manasa@gmail.com', password: 'Manasa@9396' };
    return null;
  }
  return await AdminModel.findOne({ email });
}

export async function getAllCategories(): Promise<Record<string, CategoryData>> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) return getLocalData();

  const categories = await CategoryModel.find({});
  const result: Record<string, CategoryData> = {};
  for (const cat of categories) {
    const products = await ProductModel.find({ category: cat.slug });
    result[cat.slug] = {
      title: cat.title,
      description: cat.description,
      products: products.map(p => p.toObject())
    };
  }
  return result;
}

export async function getProductsByCategory(category: string): Promise<CategoryData | null> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) {
    const local = await getLocalData();
    return local[category] || null;
  }

  const cat = await CategoryModel.findOne({ slug: category });
  if (!cat) return null;
  const products = await ProductModel.find({ category });
  return {
    title: cat.title,
    description: cat.description,
    products: products.map(p => p.toObject())
  };
}

export async function getProductById(category: string, id: number): Promise<Product | null> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) {
    const local = await getLocalData();
    return local[category]?.products.find(p => p.id === id) || null;
  }

  const product = await ProductModel.findOne({ id });
  return product ? product.toObject() : null;
}

export async function createProduct(category: string, product: Omit<Product, 'id'>): Promise<Product> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) throw new Error('Cannot create product: Database offline');

  const newProduct = new ProductModel({ ...product, id: Date.now(), category });
  await newProduct.save();
  return newProduct.toObject();
}

export async function updateProduct(category: string, id: number, updates: Partial<Product>): Promise<Product | null> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) throw new Error('Cannot update product: Database offline');

  const updatedProduct = await ProductModel.findOneAndUpdate({ id }, updates, { new: true });
  return updatedProduct ? updatedProduct.toObject() : null;
}

export async function deleteProduct(category: string, id: number): Promise<boolean> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) throw new Error('Cannot delete product: Database offline');

  const result = await ProductModel.deleteOne({ id });
  return result.deletedCount > 0;
}

export async function getProducts(): Promise<Product[]> {
  const isConnected = await ensureConnectedAndMigrated();
  if (!isConnected) {
    const local = await getLocalData();
    return Object.values(local).flatMap(cat => cat.products);
  }

  const products = await ProductModel.find({});
  return products.map(p => p.toObject());
}

