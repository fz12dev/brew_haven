import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import Button from '../components/ui/Button';

const Signup = () => {
 const [name, setName] = useState('');
 const [email, setEmail] = useState('');
 const [password, setPassword] = useState('');
 const [error, setError] = useState('');
 const [isSubmitting, setIsSubmitting] = useState(false);
 const { signup } = useAuth();
 const navigate = useNavigate();

 const handleSubmit = async (e) => {
 e.preventDefault();
 setError('');
 
 if (password.length < 6) {
 setError('Password must be at least 6 characters.');
 return;
 }

 setIsSubmitting(true);
 
 try {
 await signup(name, email, password);
 navigate('/');
 } catch (err) {
 setError('Failed to create account. Please try again.');
 } finally {
 setIsSubmitting(false);
 }
 };

 return (
 <div className="bg-coffee-50 min-h-[80vh] flex items-center justify-center py-12 px-4 transition-colors duration-300">
 <motion.div 
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="max-w-md w-full bg-coffee-100 rounded-3xl shadow-lg border border-coffee-200 p-8 md:p-10"
 >
 <div className="text-center mb-8">
 <h1 className="text-3xl font-heading font-bold text-coffee-950 mb-2">Create Account</h1>
 <p className="text-coffee-600 text-sm">Join the Brew Haven community</p>
 </div>

 {error && (
 <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-6 text-center border border-red-100 ">
 {error}
 </div>
 )}

 <form onSubmit={handleSubmit} className="space-y-5">
 <div>
 <label className="block text-sm font-medium text-coffee-900 mb-1.5">Full Name</label>
 <input 
 type="text" 
 required
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="w-full px-4 py-3 bg-white border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-900 placeholder:text-coffee-400 "
 placeholder="John Doe"
 />
 </div>

 <div>
 <label className="block text-sm font-medium text-coffee-900 mb-1.5">Email Address</label>
 <input 
 type="email" 
 required
 value={email}
 onChange={(e) => setEmail(e.target.value)}
 className="w-full px-4 py-3 bg-white border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-900 placeholder:text-coffee-400 "
 placeholder="you@example.com"
 />
 </div>
 
 <div>
 <label className="block text-sm font-medium text-coffee-900 mb-1.5">Password</label>
 <input 
 type="password" 
 required
 value={password}
 onChange={(e) => setPassword(e.target.value)}
 className="w-full px-4 py-3 bg-white border border-coffee-200 rounded-lg focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-900 placeholder:text-coffee-400 "
 placeholder="••••••••"
 />
 </div>

 <Button type="submit" fullWidth size="lg" isLoading={isSubmitting} className="mt-6">
 Create Account
 </Button>
 </form>

 <div className="mt-8 text-center text-sm text-coffee-600 ">
 Already have an account?{' '}
 <Link to="/login" className="text-gold-600 hover:text-gold-500 font-semibold transition-colors">
 Sign in
 </Link>
 </div>
 </motion.div>
 </div>
 );
};

export default Signup;
