'use client';

import React, { useState } from 'react';
import { ArrowLeft, Smartphone, QrCode, CheckCircle, AlertCircle, Copy, Shield, Clock, ArrowRight } from 'lucide-react';

interface PhonePePaymentProps {
  amount: number;
  onPaymentSuccess: () => void;
  onBack: () => void;
}

const PhonePePayment = ({ amount, onPaymentSuccess, onBack }: PhonePePaymentProps) => {
  const [paymentStep, setPaymentStep] = useState<'upi' | 'qr' | 'processing' | 'success'>('upi');
  const [upiId, setUpiId] = useState('');
  const [copied, setCopied] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handlePayWithUPI = () => {
    if (upiId) {
      setPaymentStep('processing');
      // Simulate payment processing
      setTimeout(() => {
        setPaymentStep('success');
        setTimeout(onPaymentSuccess, 2000);
      }, 3000);
    }
  };

  const handlePayWithQR = () => {
    setPaymentStep('qr');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const merchantUPI = 'mensworld@ybl';
  const transactionId = 'MW' + Date.now();

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-serif text-white">PhonePe Payment</h2>
          <p className="text-white/40 text-sm">Secure UPI payment gateway</p>
        </div>
      </div>

      {/* Payment Amount Display */}
      <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-2xl p-6 mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/50 text-sm uppercase tracking-wider mb-2">Total Amount</p>
            <p className="text-3xl font-bold text-white">{formatPrice(amount)}</p>
          </div>
          <div className="flex items-center gap-2 text-green-400">
            <Shield className="w-5 h-5" />
            <span className="text-sm">Secured by PhonePe</span>
          </div>
        </div>
      </div>

      {paymentStep === 'upi' && (
        <div className="space-y-6 animate-in fade-in-50 duration-300">
          {/* UPI Payment Option */}
          <div className="card-royal p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-600 rounded-xl">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Pay with UPI ID</h3>
                <p className="text-white/40 text-sm">Enter your UPI ID to proceed</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Your UPI ID</label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full p-4 bg-royal-black border border-white/10 rounded-xl text-white focus:border-purple-500 outline-none"
                  placeholder="username@ybl / username@okicici"
                />
              </div>

              <div className="bg-royal-gold/5 border border-royal-gold/20 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-royal-gold mt-0.5" />
                  <div className="text-sm">
                    <p className="text-white/70">You will receive a payment request on your UPI app</p>
                    <p className="text-white/50 mt-1">Approve the request to complete payment</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handlePayWithUPI}
                disabled={!upiId || !upiId.includes('@')}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-white/10 disabled:text-white/30 text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
              >
                Pay {formatPrice(amount)}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* QR Code Option */}
          <div className="card-royal p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-600 rounded-xl">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Scan QR Code</h3>
                <p className="text-white/40 text-sm">Pay using any UPI app</p>
              </div>
            </div>

            <button
              onClick={handlePayWithQR}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
            >
              Show QR Code
              <QrCode className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {paymentStep === 'qr' && (
        <div className="space-y-6 animate-in fade-in-50 duration-300">
          <div className="card-royal p-8 rounded-2xl text-center">
            <h3 className="text-lg font-semibold text-white mb-6">Scan QR Code</h3>
            
            {/* QR Code Placeholder */}
            <div className="relative inline-block mb-6">
              <div className="w-64 h-64 bg-white rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <QrCode className="w-32 h-32 text-black mb-4" />
                  <p className="text-black font-mono text-sm">QR Code</p>
                </div>
              </div>
              <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl blur-xl opacity-30" />
            </div>

            <div className="space-y-4">
              <div className="bg-royal-black rounded-xl p-4">
                <p className="text-white/50 text-sm mb-2">Merchant UPI ID</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-white font-mono">{merchantUPI}</span>
                  <button
                    onClick={() => copyToClipboard(merchantUPI)}
                    className="p-1 text-white/50 hover:text-white transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
                {copied && <p className="text-green-400 text-xs mt-2">Copied!</p>}
              </div>

              <div className="bg-royal-black rounded-xl p-4">
                <p className="text-white/50 text-sm mb-2">Transaction ID</p>
                <p className="text-white font-mono text-sm">{transactionId}</p>
              </div>

              <div className="flex items-center justify-center gap-2 text-amber-400">
                <Clock className="w-4 h-4" />
                <span className="text-sm">QR expires in 10:00</span>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setPaymentStep('upi')}
                className="flex-1 py-3 border border-white/20 rounded-xl text-white/70 hover:bg-white/5 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => {
                  setPaymentStep('processing');
                  setTimeout(() => {
                    setPaymentStep('success');
                    setTimeout(onPaymentSuccess, 2000);
                  }, 3000);
                }}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-all duration-200"
              >
                I've Paid
              </button>
            </div>
          </div>
        </div>
      )}

      {paymentStep === 'processing' && (
        <div className="text-center py-12 animate-in fade-in-50 duration-300">
          <div className="relative inline-block mb-8">
            <div className="w-24 h-24 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full" />
          </div>
          
          <h3 className="text-2xl font-serif text-white mb-4">Processing Payment</h3>
          <p className="text-white/60 mb-2">Please wait while we confirm your payment</p>
          <p className="text-white/40 text-sm">Do not close this window</p>
          
          <div className="mt-8 space-y-2">
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/50 text-sm">Connecting to PhonePe...</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse delay-75" />
              <span className="text-white/50 text-sm">Verifying payment...</span>
            </div>
          </div>
        </div>
      )}

      {paymentStep === 'success' && (
        <div className="text-center py-12 animate-in zoom-in-95 duration-500">
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full" />
            <div className="relative w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-green-500/20">
              <CheckCircle className="w-12 h-12 text-royal-black" />
            </div>
          </div>
          
          <h3 className="text-3xl font-serif text-white mb-4">Payment Successful!</h3>
          <p className="text-white/60 mb-8 max-w-sm mx-auto">
            Your payment of {formatPrice(amount)} has been successfully processed via PhonePe
          </p>
          
          <div className="bg-royal-gold/5 border border-royal-gold/20 rounded-xl p-6 mb-8">
            <p className="text-white/50 text-sm mb-2">Transaction ID</p>
            <p className="text-royal-gold font-mono text-lg">{transactionId}</p>
          </div>

          <div className="flex items-center justify-center gap-2 text-green-400">
            <CheckCircle className="w-5 h-5" />
            <span className="text-sm">Order confirmed</span>
          </div>
        </div>
      )}

      {/* Security Badge */}
      <div className="flex items-center justify-center gap-6 mt-8 text-xs text-white/40">
        <div className="flex items-center gap-1">
          <Shield className="w-3 h-3" />
          <span>256-bit SSL</span>
        </div>
        <div className="flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          <span>RBI Certified</span>
        </div>
        <div className="flex items-center gap-1">
          <Smartphone className="w-3 h-3" />
          <span>UPI Powered</span>
        </div>
      </div>
    </div>
  );
};

export default PhonePePayment;
