'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Crown, LogOut, Package, Heart, MapPin, CreditCard, UserCircle, Edit, ChevronRight, Clock, Plus, X, Trash2, CheckCircle2, Wallet } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '../contexts/AuthContext';

interface Address {
  id: string;
  title: string;
  address: string;
  isDefault: boolean;
}

interface PaymentMethod {
  id: string;
  type: 'Online Payment' | 'Cash on Delivery';
  isDefault: boolean;
  details?: string;
}

const AccountPage = () => {
  const router = useRouter();
  const { user, isAuthenticated, isLoading: authLoading, logout } = useAuth();
  const [userData, setUserData] = useState<{ name: string; email: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('orders');
  
  // Addresses State
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [newAddress, setNewAddress] = useState({ title: '', address: '' });

  // Payment State
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: '1', type: 'Online Payment', isDefault: true, details: 'Linked via PhonePe/GPay' },
    { id: '2', type: 'Cash on Delivery', isDefault: false }
  ]);

  const [orders, setOrders] = useState<any[]>([]);

  // Profile State
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({ name: '', email: '' });

  useEffect(() => {
    // Wait for auth to load
    if (authLoading) return;

    // Redirect if not authenticated — middleware already handles this
    // but this is the client-side fallback
    if (!isAuthenticated) {
      router.push('/login?redirect=/account');
      return;
    }

    const displayData = {
      name: user?.name || localStorage.getItem('userName') || 'Guest User',
      email: user?.email || localStorage.getItem('userEmail') || '',
    };

    // Load addresses from localStorage
    const savedAddresses = localStorage.getItem(`addresses_${displayData.email}`);
    if (savedAddresses) {
      setAddresses(JSON.parse(savedAddresses));
    }

    const storageKey = `orders_${displayData.email}`;
    const savedOrders = localStorage.getItem(storageKey);
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      setOrders([]);
    }

    setUserData(displayData);
    setProfileForm(displayData);
    setIsLoading(false);
  }, [authLoading, isAuthenticated, user, router]);

  const saveAddresses = (updatedAddresses: Address[]) => {
    setAddresses(updatedAddresses);
    if (userData?.email) {
      localStorage.setItem(`addresses_${userData.email}`, JSON.stringify(updatedAddresses));
    }
  };

  const handleUpdateProfile = () => {
    if (!profileForm.name || !profileForm.email) return;
    localStorage.setItem('userName', profileForm.name);
    localStorage.setItem('userEmail', profileForm.email);
    setUserData(profileForm);
    setIsProfileModalOpen(false);
  };

  // Use AuthContext logout so cookie is also cleared
  const handleLogout = () => {
    logout();
  };

  const handleAddAddress = () => {
    if (!newAddress.title || !newAddress.address) return;
    
    if (editingAddress) {
      const updated = addresses.map(addr => 
        addr.id === editingAddress.id ? { ...addr, ...newAddress } : addr
      );
      saveAddresses(updated);
    } else {
      const nextId = Math.random().toString(36).substr(2, 9);
      const updated = [
        ...addresses, 
        { 
          id: nextId, 
          ...newAddress, 
          isDefault: addresses.length === 0 
        }
      ];
      saveAddresses(updated);
    }
    
    setIsAddressModalOpen(false);
    setEditingAddress(null);
    setNewAddress({ title: '', address: '' });
  };

  const handleEditAddress = (addr: Address) => {
    setEditingAddress(addr);
    setNewAddress({ title: addr.title, address: addr.address });
    setIsAddressModalOpen(true);
  };

  const handleDeleteAddress = (id: string) => {
    const updated = addresses.filter(addr => addr.id !== id);
    // If we deleted the default, set first available as default
    if (addresses.find(a => a.id === id)?.isDefault && updated.length > 0) {
      updated[0].isDefault = true;
    }
    saveAddresses(updated);
  };

  const handleSetDefaultAddress = (id: string) => {
    const updated = addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    }));
    saveAddresses(updated);
  };

  const handleSetDefaultPayment = (id: string) => {
    setPaymentMethods(paymentMethods.map(p => ({
      ...p,
      isDefault: p.id === id
    })));
  };

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen bg-royal-black flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-royal-gold/30 border-t-royal-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen bg-royal-black">
      {/* Header */}
      <header className="bg-royal-dark border-b border-royal-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Crown className="w-6 h-6 text-royal-gold" />
              <span className="text-lg font-serif font-semibold">
                <span className="gold-gradient">MEN&apos;S</span>
                <span className="text-white ml-2">WORLD</span>
              </span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-white/70 hover:text-red-400 hover:bg-red-500/10 rounded transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="card-royal rounded-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-royal-gold/10 border-2 border-royal-gold/30 flex items-center justify-center">
              <UserCircle className="w-10 h-10 text-royal-gold" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-serif text-white mb-1">{userData?.name}</h1>
              <p className="text-white/50">{userData?.email}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="px-3 py-1 bg-royal-gold/10 border border-royal-gold/30 rounded-full text-royal-gold text-xs">
                  Royal Member
                </span>
                <span className="text-white/40 text-sm">Joined March 2024</span>
              </div>
            </div>
            <button 
              onClick={() => setIsProfileModalOpen(true)}
              className="px-4 py-2 border border-royal-gold/30 rounded text-royal-gold hover:bg-royal-gold/10 transition-colors flex items-center gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="card-royal rounded-lg overflow-hidden">
              <nav className="divide-y divide-white/5">
                {[
                  { id: 'orders', label: 'My Orders', icon: Package },
                  { id: 'addresses', label: 'Addresses', icon: MapPin },
                  { id: 'payment', label: 'Payment Methods', icon: CreditCard },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-6 py-4 text-left transition-colors ${
                      activeTab === item.id 
                        ? 'bg-royal-gold/10 text-royal-gold border-l-2 border-royal-gold' 
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="card-royal rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">Recent Orders</h2>
                  <Link href="/category/collections" className="text-royal-gold hover:text-royal-goldlight text-sm">
                    Shop More
                  </Link>
                </div>
                <div className="space-y-4">
                  {orders.length > 0 ? (
                    orders.map((order) => (
                      <div key={order.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-royal-black/50 rounded-lg border border-white/5">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-royal-gold/10 rounded-lg">
                            <Package className="w-5 h-5 text-royal-gold" />
                          </div>
                          <div>
                            <p className="text-white font-medium">{order.id}</p>
                            <p className="text-white/50 text-sm flex items-center gap-2">
                              <Clock className="w-3 h-3" />
                              {order.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-6 mt-4 md:mt-0">
                          <div className="text-right">
                            <p className="text-white font-medium">₹{order.total.toLocaleString()}</p>
                            <p className="text-white/50 text-sm">{order.items} item(s)</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs ${
                            order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                            order.status === 'Confirmed' ? 'bg-blue-500/20 text-blue-400' :
                            order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-white/10 text-white/70'
                          }`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-lg">
                      <p className="text-white/60 mb-3">No orders yet.</p>
                      <p className="text-white/30">Your orders will appear here once you place an order.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="card-royal rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">Saved Addresses</h2>
                  <button 
                    onClick={() => {
                      setEditingAddress(null);
                      setNewAddress({ title: '', address: '' });
                      setIsAddressModalOpen(true);
                    }}
                    className="btn-royal flex items-center gap-2 px-4 py-2 text-sm"
                  >
                    <Plus className="w-4 h-4" />
                    + ADD NEW ADDRESS
                  </button>
                </div>

                {addresses.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-lg">
                    <MapPin className="w-12 h-12 text-white/10 mx-auto mb-4" />
                    <p className="text-white/40">No addresses saved yet.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div key={addr.id} className={`p-4 rounded-lg border transition-all ${addr.isDefault ? 'border-royal-gold bg-royal-gold/5' : 'border-white/10 bg-royal-black/50'}`}>
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-royal-gold" />
                            <span className="text-white font-medium">{addr.title}</span>
                          </div>
                          {addr.isDefault && (
                            <span className="px-2 py-0.5 bg-royal-gold/20 text-royal-gold text-[10px] uppercase font-bold tracking-wider rounded border border-royal-gold/30">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-white/60 text-sm mb-4 min-h-[40px]">{addr.address}</p>
                        <div className="flex items-center justify-between pt-3 border-t border-white/5">
                          <div className="flex gap-4">
                            <button onClick={() => handleEditAddress(addr)} className="text-royal-gold hover:text-white text-xs transition-colors font-medium">Edit</button>
                            <button onClick={() => handleDeleteAddress(addr.id)} className="text-white/40 hover:text-red-400 text-xs transition-colors">Remove</button>
                          </div>
                          {!addr.isDefault && (
                            <button 
                              onClick={() => handleSetDefaultAddress(addr.id)}
                              className="text-royal-gold/70 hover:text-royal-gold text-xs font-medium"
                            >
                              Set as Default
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Payment Tab */}
            {activeTab === 'payment' && (
              <div className="card-royal rounded-lg p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-white">Payment Methods</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {paymentMethods.map((method) => (
                    <button 
                      key={method.id}
                      onClick={() => handleSetDefaultPayment(method.id)}
                      className={`p-5 rounded-lg border text-left transition-all relative overflow-hidden group ${
                        method.isDefault ? 'border-royal-gold bg-royal-gold/5' : 'border-white/10 bg-royal-black/50 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-2 bg-royal-gold/10 rounded-lg">
                          {method.type === 'Online Payment' ? <Wallet className="w-6 h-6 text-royal-gold" /> : <CreditCard className="w-6 h-6 text-royal-gold" />}
                        </div>
                        {method.isDefault && (
                          <CheckCircle2 className="w-5 h-5 text-royal-gold" />
                        )}
                      </div>
                      <h3 className="text-white font-medium mb-1">{method.type}</h3>
                      <p className="text-white/40 text-xs">{method.details || 'Pay at your doorstep'}</p>
                      
                      {method.isDefault && (
                        <div className="absolute top-0 right-0 p-1">
                          <div className="text-[10px] bg-royal-gold text-royal-black font-bold px-2 py-0.5 rounded-bl uppercase">Active</div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Address Modal */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-royal-black/80 backdrop-blur-sm" onClick={() => setIsAddressModalOpen(false)} />
          <div className="relative w-full max-w-md bg-royal-dark border border-royal-gold/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-serif text-white">{editingAddress ? 'Edit Address' : 'Add New Address'}</h3>
              <button 
                onClick={() => setIsAddressModalOpen(false)}
                className="p-1 text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Address Label (Home, Office, etc.)</label>
                <input 
                  type="text" 
                  value={newAddress.title}
                  onChange={(e) => setNewAddress({...newAddress, title: e.target.value})}
                  className="w-full bg-royal-black border border-white/10 rounded-lg py-2.5 px-4 text-white focus:border-royal-gold outline-none transition-all"
                  placeholder="e.g. Home"
                />
              </div>
              <div>
                <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Complete Address</label>
                <textarea 
                  value={newAddress.address}
                  onChange={(e) => setNewAddress({...newAddress, address: e.target.value})}
                  className="w-full bg-royal-black border border-white/10 rounded-lg py-2.5 px-4 text-white focus:border-royal-gold outline-none transition-all min-h-[100px] resize-none"
                  placeholder="Street, City, State, ZIP"
                />
              </div>
              <button 
                onClick={handleAddAddress}
                className="w-full btn-royal py-3 mt-4"
              >
                {editingAddress ? 'Save Changes' : 'Add Address'}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Profile Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-royal-black/80 backdrop-blur-sm" onClick={() => setIsProfileModalOpen(false)} />
          <div className="relative w-full max-w-md bg-royal-dark border border-royal-gold/30 rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-serif text-white">Edit Profile</h3>
              <button 
                onClick={() => setIsProfileModalOpen(false)}
                className="p-1 text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Full Name</label>
                <input 
                  type="text" 
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                  className="w-full bg-royal-black border border-white/10 rounded-lg py-2.5 px-4 text-white focus:border-royal-gold outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-white/50 text-xs uppercase tracking-wider mb-1.5">Email Address</label>
                <input 
                  type="email" 
                  value={profileForm.email}
                  onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                  className="w-full bg-royal-black border border-white/10 rounded-lg py-2.5 px-4 text-white focus:border-royal-gold outline-none transition-all"
                />
              </div>
              <button 
                onClick={handleUpdateProfile}
                className="w-full btn-royal py-3 mt-4"
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountPage;
