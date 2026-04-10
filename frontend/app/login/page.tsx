'use client';

import React, { useState, useEffect } from 'react';
import { User, Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

const UserLogin = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If already logged in, redirect away from login page
  useEffect(() => {
    if (isAuthenticated) {
      const redirect = searchParams.get('redirect') || '/account';
      router.replace(redirect);
    }
  }, [isAuthenticated, router, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Demo credentials — replace with real API call in production
    if (email === 'user@mensworld.com' && password === 'user123') {
      const userData = {
        id: 'user-001',
        name: 'John Doe',
        email: email,
      };

      // This sets localStorage AND syncs cookie for middleware
      login('user-demo-token-12345', userData);

      // Redirect to intended destination or account page
      const redirect = searchParams.get('redirect') || '/account';
      router.push(redirect);
    } else {
      setError('Invalid email or password. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-royal-black flex items-center justify-center px-4">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=1920&auto=format&fit=crop')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-black/80 via-royal-black/90 to-royal-black" />
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="card-royal rounded-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-royal-gold/10 border border-royal-gold/30 mb-4">
              <User className="w-8 h-8 text-royal-gold" />
            </div>
            <h1 className="text-2xl font-serif text-white mb-2">Welcome Back</h1>
            <p className="text-white/50 text-sm">Sign in to your Men&apos;s World account</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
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
                  placeholder="Enter your password"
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

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/50 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-royal-black text-royal-gold focus:ring-royal-gold" />
                Remember me
              </label>
              <Link href="/forgot-password" className="text-royal-gold hover:text-royal-goldlight transition-colors">
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full btn-royal flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-royal-black/30 border-t-royal-black rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-white/50 text-sm">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-royal-gold hover:text-royal-goldlight transition-colors font-medium">
                Create Account
              </Link>
            </p>
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-white/40 text-sm">or</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Demo Credentials */}
          <div className="p-4 bg-royal-black/50 rounded border border-white/5">
            <p className="text-xs text-white/40 text-center">
              <strong className="text-royal-gold">Demo Login:</strong><br />
              Email: <strong>user@mensworld.com</strong> | Password: <strong>user123</strong>
            </p>
          </div>

          {/* Back to Website */}
          <div className="mt-6 text-center">
            <Link href="/" className="text-white/50 hover:text-royal-gold transition-colors text-sm">
              &larr; Back to Website
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-white/30 text-sm mt-6">
          &copy; 2024 Men&apos;s World. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default UserLogin;
