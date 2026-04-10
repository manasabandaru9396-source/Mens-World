'use client';

import React, { useState, useEffect } from 'react';
import { X, MapPin, CreditCard, CheckCircle, ArrowRight, Truck, Wallet, Banknote } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import PhonePePayment from './PhonePePayment';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface UserOrder {
  id: string;
  date: string;
  total: number;
  status: string;
  items: number;
  products: any[];
  deliveryAddress: string;
  paymentMethod: string;
}

const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
  const { user } = useAuth();
  const [orderedItems, setOrderedItems] = useState<any[]>([]);
  const { totalPrice, clearCart, items } = useCart();
  const [step, setStep] = useState(1); // 1: Address, 2: Payment, 3: PhonePe, 4: Success
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'phonepe' | 'cod'>('card');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    pinCode: '',
    city: '',
  });
  const [feedbackText, setFeedbackText] = useState('');
  const [rating, setRating] = useState(5);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [currentOrderId, setCurrentOrderId] = useState<string | null>(null);

  const saveUserOrder = (order: UserOrder) => {
    if (!user?.email) return;
    const storageKey = `orders_${user.email}`;
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      saved.push(order);
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      localStorage.setItem(storageKey, JSON.stringify([order]));
    }
  };

  const saveUserFeedback = (feedback: string, rating: number) => {
    if (!user?.email || !currentOrderId) return;
    const storageKey = `feedback_${user.email}`;
    const feedbackEntry = {
      orderId: currentOrderId,
      feedback,
      rating,
      date: new Date().toISOString(),
    };
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      saved.push(feedbackEntry);
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      localStorage.setItem(storageKey, JSON.stringify([feedbackEntry]));
    }
  };

  const createOrder = (): UserOrder => {
    return {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      total: totalPrice,
      status: paymentMethod === 'cod' ? 'Pending' : 'Confirmed',
      items: items.length,
      products: [...items],
      deliveryAddress: `${formData.address}, ${formData.city}, ${formData.pinCode}`,
      paymentMethod: paymentMethod === 'card' ? 'Card' : paymentMethod === 'phonepe' ? 'PhonePe/UPI' : 'COD',
    };
  };

  // Reset all state every time the modal is opened so users can place a new order
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPaymentMethod('card');
      setOrderedItems([]);
      setFormData({ fullName: '', phone: '', address: '', pinCode: '', city: '' });
      setFeedbackText('');
      setRating(5);
      setFeedbackSubmitted(false);
      setCurrentOrderId(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 1) setStep(2);
    else if (step === 2) {
      if (paymentMethod === 'phonepe') {
        setStep(3);
      } else {
        const order = createOrder();
        saveUserOrder(order);
        setCurrentOrderId(order.id);
        setOrderedItems([...items]);
        setStep(4);
        clearCart();
      }
    }
    else if (step === 3) {
      const order = createOrder();
      saveUserOrder(order);
      setCurrentOrderId(order.id);
      setOrderedItems([...items]);
      setStep(4);
      clearCart();
    }
  };

  const handlePhonePeBack = () => {
    setStep(2);
  };

  const handlePhonePeSuccess = () => {
    const order = createOrder();
    saveUserOrder(order);
    setCurrentOrderId(order.id);
    setOrderedItems([...items]);
    setStep(4);
    clearCart();
  };

  const handleSubmitFeedback = () => {
    saveUserFeedback(feedbackText, rating);
    setFeedbackSubmitted(true);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handlePrintBill = () => {
    const printContent = document.getElementById('printable-bill');
    if (printContent) {
      const win = window.open('', '', 'height=700,width=900');
      win?.document.write('<html><head><title>Men\'s World - Invoice</title>');
      win?.document.write('<style>body { font-family: serif; padding: 40px; background: #fff; color: #000; } .invoice-header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; } .item-table { width: 100%; border-collapse: collapse; margin: 20px 0; } .item-table th, .item-table td { text-align: left; padding: 12px; border-bottom: 1px solid #eee; } .total { text-align: right; font-size: 1.5rem; margin-top: 30px; } .footer { margin-top: 50px; font-size: 0.8rem; color: #666; }</style>');
      win?.document.write('</head><body>');
      win?.document.write(printContent.innerHTML);
      win?.document.write('</body></html>');
      win?.document.close();
      win?.print();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-xl bg-royal-dark border border-royal-gold/30 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Progress Bar */}
        <div className="h-1 bg-royal-black">
          <div 
            className="h-full bg-royal-gold transition-all duration-500"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Header */}
        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-serif text-white">
              {step === 1 ? 'Delivery Details' : step === 2 ? 'Payment Method' : step === 3 ? 'PhonePe Payment' : 'Order Confirmed'}
            </h2>
            <p className="text-white/40 text-sm">
              {step === 1 ? 'Where should we send your luxury items?' : step === 2 ? 'Secure checkout via encrypted gateway' : step === 3 ? 'Complete your UPI payment' : 'Thank you for choosing Men\'s World'}
            </p>
          </div>
          {step < 4 && (
            <button onClick={onClose} className="p-2 text-white/30 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="p-8 max-h-[70vh] overflow-y-auto">
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Full Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white focus:border-royal-gold outline-none"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white focus:border-royal-gold outline-none"
                    placeholder="+91 95732 93588"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-white/70 text-sm mb-2">Shipping Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white focus:border-royal-gold outline-none"
                  placeholder="Street address, Apartment, Suite"
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                    className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white focus:border-royal-gold outline-none"
                    placeholder="Hyderabad"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">PIN / Zip Code</label>
                  <input
                    type="text"
                    value={formData.pinCode}
                    onChange={(e) => setFormData({...formData, pinCode: e.target.value})}
                    className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white focus:border-royal-gold outline-none"
                    placeholder="500001"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleNext}
                  disabled={!formData.fullName || !formData.address || !formData.pinCode}
                  className="w-full btn-royal flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  Continue to Payment
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-royal-gold/5 border border-royal-gold/20 rounded-lg mb-6">
                <div>
                  <p className="text-white/50 text-xs uppercase tracking-wider">Total Amount</p>
                  <p className="text-2xl font-serif text-royal-gold">{formatPrice(totalPrice)}</p>
                </div>
                <div className="text-right">
                  <p className="text-white/50 text-xs uppercase tracking-wider">Items</p>
                  <p className="text-white font-medium">Standard Delivery</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    paymentMethod === 'card' 
                      ? 'border-royal-gold bg-royal-gold/10' 
                      : 'border-white/10 bg-royal-black hover:border-white/20'
                  }`}
                >
                  <div className={`p-3 rounded-lg ${paymentMethod === 'card' ? 'bg-royal-gold text-royal-black' : 'bg-white/5 text-white/40'}`}>
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">Credit / Debit Card</p>
                    <p className="text-white/40 text-xs">Visa, Mastercard, AMEX</p>
                  </div>
                  <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-royal-gold' : 'border-white/20'}`}>
                    {paymentMethod === 'card' && <div className="w-2.5 h-2.5 bg-royal-gold rounded-full" />}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('phonepe')}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    paymentMethod === 'phonepe' 
                      ? 'border-royal-gold bg-royal-gold/10' 
                      : 'border-white/10 bg-royal-black hover:border-white/20'
                  }`}
                >
                  <div className={`p-3 rounded-lg ${paymentMethod === 'phonepe' ? 'bg-purple-600 text-white' : 'bg-white/5 text-white/40'}`}>
                    <Wallet className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">PhonePe / UPI</p>
                    <p className="text-white/40 text-xs">Instant payment via UPI</p>
                  </div>
                  <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'phonepe' ? 'border-royal-gold' : 'border-white/20'}`}>
                    {paymentMethod === 'phonepe' && <div className="w-2.5 h-2.5 bg-royal-gold rounded-full" />}
                  </div>
                </button>

                <button
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
                    paymentMethod === 'cod' 
                      ? 'border-royal-gold bg-royal-gold/10' 
                      : 'border-white/10 bg-royal-black hover:border-white/20'
                  }`}
                >
                  <div className={`p-3 rounded-lg ${paymentMethod === 'cod' ? 'bg-green-600 text-white' : 'bg-white/5 text-white/40'}`}>
                    <Banknote className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <p className="text-white font-medium">Cash on Delivery</p>
                    <p className="text-white/40 text-xs">Pay when you receive your order</p>
                  </div>
                  <div className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-royal-gold' : 'border-white/20'}`}>
                    {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 bg-royal-gold rounded-full" />}
                  </div>
                </button>
              </div>

              {paymentMethod === 'card' && (
                <div className="grid grid-cols-1 gap-4 animate-in slide-in-from-top-2">
                  <input
                    type="text"
                    className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white focus:border-royal-gold outline-none font-mono"
                    placeholder="**** **** **** ****"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white placeholder-white/20 outline-none" placeholder="MM/YY" />
                    <input type="text" className="w-full p-3 bg-royal-black border border-white/10 rounded-lg text-white placeholder-white/20 outline-none" placeholder="CVV" />
                  </div>
                </div>
              )}

              <button
                onClick={handleNext}
                className="w-full btn-royal flex items-center justify-center gap-2 mt-4"
              >
                {paymentMethod === 'phonepe' ? 'Continue to PhonePe' : paymentMethod === 'cod' ? 'Place Order (COD)' : 'Pay & Place Order'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 3 && (
            <PhonePePayment
              amount={totalPrice}
              onPaymentSuccess={handlePhonePeSuccess}
              onBack={handlePhonePeBack}
            />
          )}

          {step === 4 && (
            <div className="text-center py-4 animate-in zoom-in-95 duration-500">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full" />
                <div className="relative w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20">
                  <CheckCircle className="w-10 h-10 text-royal-black" />
                </div>
              </div>
              
              <h2 className="text-3xl font-serif text-white mb-2">Order Confirmed</h2>
              <p className="text-white/60 mb-6 max-w-sm mx-auto text-sm">
                Your luxury selection will be delivered to {formData.fullName} at {formData.city} soon.
              </p>

              <div className="space-y-5 mb-6">
                <div className="text-left p-5 bg-royal-black border border-white/10 rounded-2xl">
                  <p className="text-white/70 text-sm mb-3">Help us make checkout better.</p>
                  <div className="flex items-center gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className={`w-10 h-10 rounded-full transition-colors ${rating >= star ? 'bg-royal-gold text-royal-black' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
                      >
                        {star}
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={4}
                    value={feedbackText}
                    onChange={(e) => setFeedbackText(e.target.value)}
                    className="w-full p-4 bg-royal-black border border-white/10 rounded-xl text-white focus:border-royal-gold outline-none"
                    placeholder="Tell us how your checkout experience was..."
                  />
                  <button
                    type="button"
                    onClick={handleSubmitFeedback}
                    disabled={feedbackSubmitted}
                    className="mt-4 w-full btn-royal disabled:opacity-50"
                  >
                    {feedbackSubmitted ? 'Feedback Submitted' : 'Submit Feedback'}
                  </button>
                  {feedbackSubmitted && (
                    <p className="mt-3 text-sm text-green-300">Thank you! Your feedback has been recorded.</p>
                  )}
                </div>
              </div>

              <div className="card-royal p-4 rounded-xl mb-6 flex items-center gap-4 text-left">
                <div className="w-10 h-10 bg-royal-gold/10 rounded-lg flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-royal-gold" />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-0.5">Estimated Delivery</p>
                  <p className="text-white font-serif text-base">Tomorrow, by 8:00 PM</p>
                </div>
              </div>

              {/* Bill Integration */}
              <div id="printable-bill" className="hidden">
                <div className="invoice-header">
                  <h1 style={{ margin: 0 }}>MEN&apos;S WORLD</h1>
                  <p>Luxury Men&apos;s Fashion & Lifestyle</p>
                  <p style={{ marginTop: 20 }}><strong>Invoice To:</strong> {formData.fullName}</p>
                  <p>{formData.address}, {formData.city} - {formData.pinCode}</p>
                  <p><strong>Phone:</strong> {formData.phone}</p>
                  <p><strong>Order Date:</strong> {new Date().toLocaleDateString()}</p>
                </div>
                <table className="item-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Brand</th>
                      <th style={{ textAlign: 'right' }}>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderedItems.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.name}</td>
                        <td>{item.brand}</td>
                        <td style={{ textAlign: 'right' }}>₹{item.price.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="total">
                  <strong>Total Paid: {formatPrice(totalPrice)}</strong>
                </div>
                <div className="footer">
                  <p>This is a computer generated invoice and does not require a signature.</p>
                  <p>Thank you for shopping with Men&apos;s World. Visit again for more luxury collections.</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  onClick={handlePrintBill}
                  className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-lg font-medium transition-colors border border-white/10 flex items-center justify-center gap-2"
                >
                  <CreditCard className="w-4 h-4" />
                  Download Bill / Receipt
                </button>
                <button
                  onClick={() => {
                    onClose();
                  }}
                  className="w-full btn-royal py-3"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
