'use client';

import React, { useState, useEffect } from 'react';
import { User, Eye, EyeOff, Lock, Mail, UserCircle, ArrowRight, CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';

const Signup = () => {
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    if (isAuthenticated) router.replace('/account');
  }, [isAuthenticated, router]);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }
    if (!agreedToTerms) {
      setError('Please agree to the terms and conditions');
      return;
    }

    const existingEmail = localStorage.getItem('userEmail');
    if (existingEmail && existingEmail === formData.email) {
      setError('An account with this email already exists. Please sign in.');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      const token = 'user-demo-token-' + Date.now();
      const userData = {
        id: 'user-' + Date.now(),
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
      };
      // Sets localStorage + cookie so middleware allows access
      login(token, userData);
      router.push('/account');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-royal-black flex items-center justify-center px-4 py-8">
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

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-lg">
        <div className="card-royal rounded-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-royal-gold/10 border border-royal-gold/30 mb-4">
              <UserCircle className="w-8 h-8 text-royal-gold" />
            </div>
            <h1 className="text-2xl font-serif text-white mb-2">Create Account</h1>
            <p className="text-white/50 text-sm">Join the Men&apos;s World Royal Circle</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 rounded text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Fields */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="First name"
                  required
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="Last name"
                  required
                />
              </div>
            </div>

            {/* Email Field */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                  <Mail className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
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
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-12 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="Create password"
                  required
                  minLength={8}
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

            {/* Confirm Password Field */}
            <div>
              <label className="block text-white/70 text-sm mb-2">Confirm Password</label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full pl-12 pr-12 py-3 bg-royal-black border border-white/10 rounded text-white placeholder-white/30 focus:outline-none focus:border-royal-gold transition-colors"
                  placeholder="Confirm password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-royal-gold transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Terms Checkbox */}
            <label className="flex items-start gap-3 text-sm cursor-pointer">
              <input 
                type="checkbox" 
                className="mt-1 w-4 h-4 rounded border-white/20 bg-royal-black text-royal-gold focus:ring-royal-gold"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
              />
              <span className="text-white/50">
                I agree to the{' '}
                <Link href="#" className="text-royal-gold hover:text-royal-goldlight transition-colors">Terms of Service</Link>
                {' '}and{' '}
                <Link href="#" className="text-royal-gold hover:text-royal-goldlight transition-colors">Privacy Policy</Link>
              </span>
            </label>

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
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-white/50 text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-royal-gold hover:text-royal-goldlight transition-colors font-medium">
                Sign In
              </Link>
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
          &copy; 2026 Men&apos;s World. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Signup;
