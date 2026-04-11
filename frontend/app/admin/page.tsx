'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Eye, EyeOff, Lock, User, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import { ADMIN_CONFIG, generateToken, verifyToken } from './config';

const AdminLogin = () => {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token && verifyToken(token)) {
      router.replace('/admin/dashboard');
    }
  }, [router]);

  const handleReset = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    setEmail('');
    setPassword('');
    setError('');
    setShowPassword(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        const token = generateToken(email);
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminEmail', email);
        router.replace('/admin/dashboard');
      } else {
        // Fallback for development if backend API is not ready or fails to connect to DB
        if (email === ADMIN_CONFIG.email && password === ADMIN_CONFIG.password) {
          const token = generateToken(email);
          localStorage.setItem('adminToken', token);
          localStorage.setItem('adminEmail', email);
          router.replace('/admin/dashboard');
        } else {
          setError(data.message || 'Invalid email or password');
          setIsLoading(false);
        }
      }
    } catch (err) {
      // Secondary fallback if backend is down
      if (email === ADMIN_CONFIG.email && password === ADMIN_CONFIG.password) {
        const token = generateToken(email);
        localStorage.setItem('adminToken', token);
        localStorage.setItem('adminEmail', email);
        router.replace('/admin/dashboard');
      } else {
        setError('Server connection failed. Please check backend.');
        setIsLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-royal-black flex items-center justify-center px-4">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="card-royal rounded-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-royal-gold/10 border border-royal-gold/30 mb-4">
              <Shield className="w-8 h-8 text-royal-gold" />
            </div>
            <h1 className="text-2xl font-serif text-white mb-2">Admin Portal</h1>
            <p className="text-white/50 text-sm">Men&apos;s World Management System</p>
          </div>

          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white/70 text-sm mb-2">Email</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="Enter email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-white/70 text-sm mb-2">Password</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-royal-gold transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/50 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-royal-black text-royal-gold focus:ring-royal-gold" />
                Remember me
              </label>
              <a href="#" className="text-royal-gold hover:text-royal-goldlight transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-royal flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-royal-black/30 border-t-royal-black rounded-full animate-spin" />
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between">
            <Link href="/" className="text-white/50 hover:text-royal-gold transition-colors text-sm">
              &larr; Back to Website
            </Link>
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-white/50 hover:text-royal-gold transition-colors text-sm"
              type="button"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </div>

        <p className="text-center text-white/30 text-sm mt-6">
          &copy; 2024 Men&apos;s World. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default AdminLogin;
