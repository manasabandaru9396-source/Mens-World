'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Crown, LogOut, Package, Users, DollarSign, ShoppingCart,
  Plus, Edit, Trash2, Eye, Search, Filter, Download, Upload,
  Menu, X, BarChart3, ArrowUpRight, ArrowDownRight, RotateCcw,
  CheckCircle, XCircle, PauseCircle, TrendingUp, IndianRupee,
  Mail, Phone, MapPin, Calendar, User
} from 'lucide-react';
import Link from 'next/link';
import { verifyToken } from '../config';
import { Product, createProduct, updateProduct, deleteProduct } from '../../../lib/api';

interface Order {
  id: string;
  customer: string;
  email: string;
  phone: string;
  total: number;
  status: 'pending' | 'accepted' | 'rejected' | 'hold' | 'completed';
  date: string;
  items: number;
  address: string;
  productName: string;
}

const AdminDashboard = () => {
  const router = useRouter();
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showAddOrder, setShowAddOrder] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [categories, setCategories] = useState<string[]>([]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    brand: '',
    price: '',
    originalPrice: '',
    rating: 4.5,
    category: 'royal-suits',
    description: '',
    image: '',
    relatedImages: [] as string[],
    badge: ''
  });

  const [newOrder, setNewOrder] = useState({
    customer: '',
    email: '',
    phone: '',
    productName: '',
    total: '',
    address: '',
    status: 'pending' as Order['status']
  });

  const loadData = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'}/products`);
      if (!res.ok) throw new Error('Failed to fetch products');
      const data = await res.json();
      setProducts(data);
      
      const cats = [...new Set(data.map((p: Product) => p.category))] as string[];
      setCategories(cats);
    } catch (error) {
      console.error('Failed to load products:', error);
      setProducts([]);
      setCategories([]);
    }

    try {
      const savedOrders = localStorage.getItem('adminOrders');
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Failed to load orders:', error);
      setOrders([]);
    }
  };

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem('adminToken');
    const email = localStorage.getItem('adminEmail');

    if (!token || !verifyToken(token)) {
      // Clear invalid tokens
      localStorage.removeItem('adminToken');
      localStorage.removeItem('adminEmail');
      router.replace('/admin');
      return;
    }

    setAdminEmail(email);
    loadData().then(() => {
      setIsLoading(false);
    });
  }, [router]);

  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen bg-royal-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-royal-gold/30 border-t-royal-gold rounded-full animate-spin" />
      </div>
    );
  }

  const saveOrders = (updatedOrders: Order[]) => {
    setOrders(updatedOrders);
    localStorage.setItem('adminOrders', JSON.stringify(updatedOrders));
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    router.replace('/admin');
  };

  const handleAddProduct = async () => {
    try {
      const productData = {
        ...newProduct,
        price: `₹${newProduct.price}`,
        originalPrice: newProduct.originalPrice ? `₹${newProduct.originalPrice}` : undefined,
        relatedImages: newProduct.relatedImages.length > 0 ? newProduct.relatedImages : [newProduct.image]
      };
      
      const created = await createProduct(productData);
      setProducts(prev => [...prev, created]);
      setNewProduct({
        name: '',
        brand: '',
        price: '',
        originalPrice: '',
        rating: 4.5,
        category: 'royal-suits',
        description: '',
        image: '',
        relatedImages: [],
        badge: ''
      });
      setShowAddProduct(false);
      alert('Product added successfully!');
    } catch (error) {
      alert('Failed to add product');
    }
  };

  const handleUpdateProduct = async () => {
    if (editingProduct) {
      try {
        await updateProduct(editingProduct.category, editingProduct.id, editingProduct);
        setProducts(prev => prev.map(p => p.id === editingProduct.id ? editingProduct : p));
        setEditingProduct(null);
        alert('Product updated successfully!');
      } catch (error) {
        alert('Failed to update product');
      }
    }
  };

  const handleDeleteProduct = async (category: string, id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(category, id);
        setProducts(prev => prev.filter(p => p.id !== id));
        alert('Product deleted successfully!');
      } catch (error) {
        alert('Failed to delete product');
      }
    }
  };

  const handleAddOrder = () => {
    const order: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      customer: newOrder.customer,
      email: newOrder.email,
      phone: newOrder.phone,
      productName: newOrder.productName,
      total: parseFloat(newOrder.total),
      status: newOrder.status,
      date: new Date().toISOString().split('T')[0],
      items: 1,
      address: newOrder.address
    };
    
    saveOrders([...orders, order]);
    setNewOrder({
      customer: '',
      email: '',
      phone: '',
      productName: '',
      total: '',
      address: '',
      status: 'pending'
    });
    setShowAddOrder(false);
  };

  const handleOrderAction = (orderId: string, action: 'accepted' | 'rejected' | 'hold' | 'pending') => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: action } : order
    );
    saveOrders(updatedOrders);
  };

  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Are you sure you want to delete this order?')) {
      saveOrders(orders.filter(o => o.id !== orderId));
    }
  };

  const calculateIncome = () => {
    return orders
      .filter(o => o.status === 'completed' || o.status === 'accepted')
      .reduce((acc, order) => acc + order.total, 0);
  };

  const stats = {
    totalIncome: calculateIncome(),
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    acceptedOrders: orders.filter(o => o.status === 'accepted').length,
    rejectedOrders: orders.filter(o => o.status === 'rejected').length,
    holdOrders: orders.filter(o => o.status === 'hold').length,
    completedOrders: orders.filter(o => o.status === 'completed').length,
    totalProducts: products.length
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'income', label: 'Income', icon: IndianRupee },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-royal-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-royal-gold/30 border-t-royal-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-royal-black flex">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-royal-dark border-r border-white/10 transform transition-transform duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-royal-gold" />
              <span className="text-lg font-serif text-white">Admin Panel</span>
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden p-2 text-white/50 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <nav className="p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors mb-2 ${
                  activeTab === item.id
                    ? 'bg-royal-gold text-royal-black'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <div className="mb-4 px-4">
            <p className="text-white/50 text-sm">Welcome,</p>
            <p className="text-royal-gold font-medium">{adminEmail}</p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </div>

      <div className="flex-1 lg:ml-0 overflow-auto">
        <div className="lg:hidden bg-royal-dark border-b border-white/10 p-4 flex items-center justify-between">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-white/70 hover:text-white"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h2 className="text-lg font-serif text-white capitalize">{activeTab}</h2>
        </div>

        <div className="p-6">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-6">Dashboard Overview</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card-royal p-6">
                  <div className="flex items-center justify-between mb-4">
                    <IndianRupee className="w-8 h-8 text-royal-gold" />
                    <span className="text-xs text-green-400">Total Income</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">₹{stats.totalIncome.toLocaleString()}</h3>
                  <p className="text-white/60 text-sm">From {stats.acceptedOrders + stats.completedOrders} orders</p>
                </div>

                <div className="card-royal p-6">
                  <div className="flex items-center justify-between mb-4">
                    <ShoppingCart className="w-8 h-8 text-royal-gold" />
                    <span className="text-xs text-blue-400">Total Orders</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{stats.totalOrders}</h3>
                  <p className="text-white/60 text-sm">All orders</p>
                </div>

                <div className="card-royal p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Package className="w-8 h-8 text-royal-gold" />
                    <span className="text-xs text-yellow-400">Products</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{stats.totalProducts}</h3>
                  <p className="text-white/60 text-sm">Total products</p>
                </div>

                <div className="card-royal p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Users className="w-8 h-8 text-royal-gold" />
                    <span className="text-xs text-orange-400">Pending</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white">{stats.pendingOrders}</h3>
                  <p className="text-white/60 text-sm">Pending orders</p>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="card-royal p-8 text-center">
                  <ShoppingCart className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <h3 className="text-xl font-serif text-white mb-2">No Orders Yet</h3>
                  <p className="text-white/60 mb-4">Start adding orders manually from the Orders tab</p>
                  <button 
                    onClick={() => setActiveTab('orders')}
                    className="btn-royal"
                  >
                    Go to Orders
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card-royal p-6">
                    <h3 className="text-lg font-serif text-white mb-4">Order Status Overview</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Pending</span>
                        <span className="text-yellow-400 font-semibold">{stats.pendingOrders}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Accepted</span>
                        <span className="text-green-400 font-semibold">{stats.acceptedOrders}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Rejected</span>
                        <span className="text-red-400 font-semibold">{stats.rejectedOrders}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">On Hold</span>
                        <span className="text-blue-400 font-semibold">{stats.holdOrders}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-white/70">Completed</span>
                        <span className="text-emerald-400 font-semibold">{stats.completedOrders}</span>
                      </div>
                    </div>
                  </div>

                  <div className="card-royal p-6">
                    <h3 className="text-lg font-serif text-white mb-4">Recent Orders</h3>
                    <div className="space-y-3">
                      {orders.slice(-5).reverse().map((order) => (
                        <div key={order.id} className="flex items-center justify-between p-3 bg-royal-dark rounded">
                          <div>
                            <p className="text-white font-medium">{order.id}</p>
                            <p className="text-white/60 text-sm">{order.customer}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-royal-gold font-semibold">₹{order.total.toLocaleString()}</p>
                            <span className={`text-xs px-2 py-1 rounded ${
                              order.status === 'accepted' ? 'bg-green-500/20 text-green-400' :
                              order.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                              order.status === 'hold' ? 'bg-blue-500/20 text-blue-400' :
                              order.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                              'bg-yellow-500/20 text-yellow-400'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'products' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif text-white">Product Management</h2>
                <button 
                  onClick={() => setShowAddProduct(true)}
                  className="btn-royal flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>

              {showAddProduct && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                  <div className="bg-royal-dark rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-serif text-white">Add New Product</h3>
                      <button onClick={() => setShowAddProduct(false)} className="text-white/50 hover:text-white">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Product Name</label>
                          <input
                            type="text"
                            value={newProduct.name}
                            onChange={(e) => setNewProduct(prev => ({...prev, name: e.target.value}))}
                            className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                            placeholder="e.g. Royal Oxford Suit"
                          />
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Brand</label>
                          <input
                            type="text"
                            value={newProduct.brand}
                            onChange={(e) => setNewProduct(prev => ({...prev, brand: e.target.value}))}
                            className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                            placeholder="e.g. Kingsmen Tailors"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-white/70 text-sm mb-2">Price (₹)</label>
                            <input
                              type="number"
                              value={newProduct.price}
                              onChange={(e) => setNewProduct(prev => ({...prev, price: e.target.value}))}
                              className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="0"
                            />
                          </div>
                          <div>
                            <label className="block text-white/70 text-sm mb-2">Original Price (₹)</label>
                            <input
                              type="number"
                              value={newProduct.originalPrice}
                              onChange={(e) => setNewProduct(prev => ({...prev, originalPrice: e.target.value}))}
                              className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="0"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Category</label>
                          <select
                            value={newProduct.category}
                            onChange={(e) => setNewProduct(prev => ({...prev, category: e.target.value}))}
                            className="w-full p-3 bg-royal-black border border-white/10 rounded text-white focus:border-royal-gold outline-none"
                          >
                            <option value="royal-suits">Suits & Tailoring</option>
                            <option value="luxury-watches">Luxury Watches</option>
                            <option value="fine-footwear">Fine Footwear</option>
                            <option value="premium-fragrances">Premium Fragrances</option>
                            <option value="shirts">Shirts</option>
                            <option value="pants">Pants</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Badge (Optional)</label>
                          <input
                            type="text"
                            value={newProduct.badge}
                            onChange={(e) => setNewProduct(prev => ({...prev, badge: e.target.value}))}
                            className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                            placeholder="e.g. Best Seller"
                          />
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Rating</label>
                          <input
                            type="number"
                            min="1"
                            max="5"
                            step="0.1"
                            value={newProduct.rating}
                            onChange={(e) => setNewProduct(prev => ({...prev, rating: parseFloat(e.target.value)}))}
                            className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-white/70 text-sm mb-2">Product Image URL</label>
                      <input
                        type="text"
                        value={newProduct.image}
                        onChange={(e) => setNewProduct(prev => ({...prev, image: e.target.value}))}
                        className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                        placeholder="/images/product-name.jpg"
                      />
                    </div>

                    <div className="mt-6">
                      <label className="block text-white/70 text-sm mb-2">Product Description</label>
                      <textarea
                        value={newProduct.description}
                        onChange={(e) => setNewProduct(prev => ({...prev, description: e.target.value}))}
                        className="w-full p-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                        rows={4}
                        placeholder="Describe the product..."
                      />
                    </div>

                    <div className="flex gap-4 mt-8">
                      <button onClick={handleAddProduct} className="flex-1 btn-royal">
                        Add Product
                      </button>
                      <button onClick={() => setShowAddProduct(false)} className="flex-1 px-4 py-2 border border-white/20 rounded text-white/70 hover:bg-white/5 transition-colors">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="card-royal overflow-hidden">
                <div className="p-4 border-b border-white/10 flex items-center gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="text"
                      placeholder="Search products..."
                      className="w-full pl-10 pr-4 py-2 bg-royal-black border border-white/10 rounded text-white placeholder-white/30"
                    />
                  </div>
                  <button className="p-2 text-white/70 hover:text-white border border-white/10 rounded">
                    <Filter className="w-4 h-4" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-royal-dark border-b border-white/10">
                      <tr>
                        <th className="text-left p-4 text-white/70 font-medium">Image</th>
                        <th className="text-left p-4 text-white/70 font-medium">Product</th>
                        <th className="text-left p-4 text-white/70 font-medium">Category</th>
                        <th className="text-left p-4 text-white/70 font-medium">Price</th>
                        <th className="text-left p-4 text-white/70 font-medium">Rating</th>
                        <th className="text-left p-4 text-white/70 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="border-b border-white/5">
                          <td className="p-4">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-12 h-12 object-cover rounded"
                            />
                          </td>
                          <td className="p-4">
                            <p className="text-white font-medium">{product.name}</p>
                            <p className="text-white/60 text-sm">{product.brand}</p>
                            {product.badge && (
                              <span className="text-xs bg-royal-gold/20 text-royal-gold px-2 py-0.5 rounded">{product.badge}</span>
                            )}
                          </td>
                          <td className="p-4 text-white/70 capitalize">{product.category.replace(/-/g, ' ')}</td>
                          <td className="p-4 text-royal-gold font-semibold">{product.price}</td>
                          <td className="p-4 text-white/70">{product.rating} ★</td>
                          <td className="p-4">
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => setEditingProduct(product)}
                                className="p-2 text-white/70 hover:text-royal-gold border border-white/10 rounded"
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteProduct(product.category, product.id)}
                                className="p-2 text-white/70 hover:text-red-400 border border-white/10 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-serif text-white">Order Management</h2>
                <button 
                  onClick={() => setShowAddOrder(true)}
                  className="btn-royal flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Order
                </button>
              </div>

              {showAddOrder && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                  <div className="bg-royal-dark rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-serif text-white">Add New Order</h3>
                      <button onClick={() => setShowAddOrder(false)} className="text-white/50 hover:text-white">
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Customer Name</label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                              type="text"
                              value={newOrder.customer}
                              onChange={(e) => setNewOrder(prev => ({...prev, customer: e.target.value}))}
                              className="w-full pl-10 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="e.g. John Doe"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Email</label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                              type="email"
                              value={newOrder.email}
                              onChange={(e) => setNewOrder(prev => ({...prev, email: e.target.value}))}
                              className="w-full pl-10 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="e.g. john@example.com"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Phone</label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                              type="tel"
                              value={newOrder.phone}
                              onChange={(e) => setNewOrder(prev => ({...prev, phone: e.target.value}))}
                              className="w-full pl-10 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="e.g. +91 98765 43210"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Product Name</label>
                          <div className="relative">
                            <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                              type="text"
                              value={newOrder.productName}
                              onChange={(e) => setNewOrder(prev => ({...prev, productName: e.target.value}))}
                              className="w-full pl-10 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="e.g. Royal Oxford Suit"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Total Amount (₹)</label>
                          <div className="relative">
                            <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                            <input
                              type="number"
                              value={newOrder.total}
                              onChange={(e) => setNewOrder(prev => ({...prev, total: e.target.value}))}
                              className="w-full pl-10 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                              placeholder="0"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Status</label>
                          <select
                            value={newOrder.status}
                            onChange={(e) => setNewOrder(prev => ({...prev, status: e.target.value as Order['status']}))}
                            className="w-full p-3 bg-royal-black border border-white/10 rounded text-white focus:border-royal-gold outline-none"
                          >
                            <option value="pending">Pending</option>
                            <option value="accepted">Accepted</option>
                            <option value="rejected">Rejected</option>
                            <option value="hold">On Hold</option>
                            <option value="completed">Completed</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <label className="block text-white/70 text-sm mb-2">Delivery Address</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-white/40" />
                        <textarea
                          value={newOrder.address}
                          onChange={(e) => setNewOrder(prev => ({...prev, address: e.target.value}))}
                          className="w-full pl-10 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:border-royal-gold outline-none"
                          rows={3}
                          placeholder="Full delivery address..."
                        />
                      </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                      <button onClick={handleAddOrder} className="flex-1 btn-royal">
                        Add Order
                      </button>
                      <button onClick={() => setShowAddOrder(false)} className="flex-1 px-4 py-2 border border-white/20 rounded text-white/70 hover:bg-white/5 transition-colors">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {orders.length === 0 ? (
                <div className="card-royal p-12 text-center">
                  <ShoppingCart className="w-20 h-20 text-white/20 mx-auto mb-6" />
                  <h3 className="text-2xl font-serif text-white mb-3">No Orders Yet</h3>
                  <p className="text-white/60 mb-6 max-w-md mx-auto">
                    Your order list is empty. Start adding orders manually by clicking the "Add Order" button above.
                  </p>
                  <button 
                    onClick={() => setShowAddOrder(true)}
                    className="btn-royal flex items-center gap-2 mx-auto"
                  >
                    <Plus className="w-4 h-4" />
                    Add Your First Order
                  </button>
                </div>
              ) : (
                <div className="card-royal overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-royal-dark border-b border-white/10">
                        <tr>
                          <th className="text-left p-4 text-white/70 font-medium">Order ID</th>
                          <th className="text-left p-4 text-white/70 font-medium">Customer</th>
                          <th className="text-left p-4 text-white/70 font-medium">Product</th>
                          <th className="text-left p-4 text-white/70 font-medium">Total</th>
                          <th className="text-left p-4 text-white/70 font-medium">Status</th>
                          <th className="text-left p-4 text-white/70 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.id} className="border-b border-white/5">
                            <td className="p-4 text-white font-medium">{order.id}</td>
                            <td className="p-4">
                              <p className="text-white">{order.customer}</p>
                              <p className="text-white/60 text-sm">{order.email}</p>
                              <p className="text-white/50 text-xs">{order.phone}</p>
                            </td>
                            <td className="p-4 text-white/70">{order.productName}</td>
                            <td className="p-4 text-royal-gold font-semibold">₹{order.total.toLocaleString()}</td>
                            <td className="p-4">
                              <span className={`text-xs px-3 py-1 rounded-full ${
                                order.status === 'accepted' ? 'bg-green-500/20 text-green-400' :
                                order.status === 'rejected' ? 'bg-red-500/20 text-red-400' :
                                order.status === 'hold' ? 'bg-blue-500/20 text-blue-400' :
                                order.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                                'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                {order.status === 'pending' && (
                                  <>
                                    <button
                                      onClick={() => handleOrderAction(order.id, 'accepted')}
                                      className="p-2 text-green-400 hover:text-green-300 border border-green-500/30 rounded"
                                      title="Accept Order"
                                    >
                                      <CheckCircle className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleOrderAction(order.id, 'rejected')}
                                      className="p-2 text-red-400 hover:text-red-300 border border-red-500/30 rounded"
                                      title="Reject Order"
                                    >
                                      <XCircle className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleOrderAction(order.id, 'hold')}
                                      className="p-2 text-blue-400 hover:text-blue-300 border border-blue-500/30 rounded"
                                      title="Hold Order"
                                    >
                                      <PauseCircle className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                                {order.status !== 'pending' && (
                                  <button
                                    onClick={() => handleOrderAction(order.id, 'pending')}
                                    className="p-2 text-yellow-400 hover:text-yellow-300 border border-yellow-500/30 rounded"
                                    title="Reset to Pending"
                                  >
                                    <RotateCcw className="w-4 h-4" />
                                  </button>
                                )}
                                <button
                                  onClick={() => handleDeleteOrder(order.id)}
                                  className="p-2 text-red-400 hover:text-red-300 border border-red-500/30 rounded"
                                  title="Delete Order"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'income' && (
            <div>
              <h2 className="text-2xl font-serif text-white mb-6">Income Overview</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="card-royal p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                      <IndianRupee className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Total Income</p>
                      <h3 className="text-2xl font-bold text-white">₹{stats.totalIncome.toLocaleString()}</h3>
                    </div>
                  </div>
                </div>

                <div className="card-royal p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Accepted Orders Value</p>
                      <h3 className="text-2xl font-bold text-white">
                        ₹{orders.filter(o => o.status === 'accepted').reduce((acc, o) => acc + o.total, 0).toLocaleString()}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="card-royal p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Completed Orders Value</p>
                      <h3 className="text-2xl font-bold text-white">
                        ₹{orders.filter(o => o.status === 'completed').reduce((acc, o) => acc + o.total, 0).toLocaleString()}
                      </h3>
                    </div>
                  </div>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="card-royal p-8 text-center">
                  <IndianRupee className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <h3 className="text-xl font-serif text-white mb-2">No Income Data</h3>
                  <p className="text-white/60">Add orders to see income statistics</p>
                </div>
              ) : (
                <div className="card-royal p-6">
                  <h3 className="text-lg font-serif text-white mb-4">Income by Order Status</h3>
                  <div className="space-y-4">
                    {['accepted', 'completed', 'pending', 'hold', 'rejected'].map((status) => {
                      const income = orders.filter(o => o.status === status).reduce((acc, o) => acc + o.total, 0);
                      const count = orders.filter(o => o.status === status).length;
                      return (
                        <div key={status} className="flex items-center justify-between p-4 bg-royal-dark rounded">
                          <div className="flex items-center gap-3">
                            <span className={`w-3 h-3 rounded-full ${
                              status === 'accepted' ? 'bg-green-400' :
                              status === 'completed' ? 'bg-emerald-400' :
                              status === 'pending' ? 'bg-yellow-400' :
                              status === 'hold' ? 'bg-blue-400' :
                              'bg-red-400'
                            }`} />
                            <span className="text-white capitalize">{status}</span>
                            <span className="text-white/50 text-sm">({count} orders)</span>
                          </div>
                          <span className="text-royal-gold font-semibold">₹{income.toLocaleString()}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
