import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Coffee, ShoppingBag, Heart, User, Menu, X } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
 const [isScrolled, setIsScrolled] = useState(false);
 const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
 const { getCartItemsCount } = useCart();
 const { user, logout } = useAuth();
 const location = useLocation();

 useEffect(() => {
 const handleScroll = () => {
 setIsScrolled(window.scrollY > 20);
 };
 window.addEventListener('scroll', handleScroll);
 return () => window.removeEventListener('scroll', handleScroll);
 }, []);

 useEffect(() => {
 setIsMobileMenuOpen(false);
 }, [location]);

 const navLinks = [
 { name: 'Home', path: '/' },
 { name: 'Shop', path: '/shop' },
 { name: 'Contact', path: '/contact' },
 ];

 return (
 <header
 className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
 isScrolled ? 'bg-coffee-50/90 backdrop-blur-md shadow-sm py-3' : 'bg-coffee-50/80 py-5'
 }`}
 >
 <div className="container mx-auto px-4 md:px-8">
 <div className="flex items-center justify-between">
 
 {/* Logo */}
 <Link to="/" className="flex items-center gap-2 z-50">
 <Coffee className="text-coffee-900" size={28} />
 <span className="font-heading font-bold text-2xl text-coffee-950 tracking-tight">
 Brew Haven
 </span>
 </Link>

 {/* Desktop Nav */}
 <nav className="hidden md:flex items-center gap-8">
 {navLinks.map((link) => (
 <Link 
 key={link.name} 
 to={link.path}
 className={`text-sm font-medium transition-colors hover:text-coffee-900 ${
 location.pathname === link.path ? 'text-coffee-900 border-b-2 border-gold-500' : 'text-coffee-600'
 }`}
 >
 {link.name}
 </Link>
 ))}
 </nav>

 {/* Icons */}
 <div className="flex items-center gap-5 z-50">
 <Link to="/wishlist" className="text-coffee-800 hover:text-coffee-500 transition-colors hidden sm:block">
 <Heart size={22} />
 </Link>
 
 <Link to="/cart" className="relative text-coffee-800 hover:text-coffee-500 transition-colors">
 <ShoppingBag size={22} />
 {getCartItemsCount() > 0 && (
 <span className="absolute -top-2 -right-2 bg-coffee-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
 {getCartItemsCount()}
 </span>
 )}
 </Link>

 <div className="hidden sm:block">
 {user ? (
 <div className="group relative">
 <button className="flex items-center gap-2 text-coffee-800 hover:text-coffee-500 transition-colors">
 <User size={22} />
 </button>
 <div className="absolute right-0 top-full mt-2 w-48 bg-white shadow-lg rounded-md overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all border border-coffee-200">
 <div className="px-4 py-3 border-b border-coffee-100">
 <p className="text-sm font-medium text-coffee-900 truncate">Hi, {user.name}</p>
 </div>
 <button 
 onClick={logout}
 className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-coffee-50 transition-colors"
 >
 Logout
 </button>
 </div>
 </div>
 ) : (
 <Link to="/login" className="text-coffee-800 hover:text-coffee-500 transition-colors">
 <User size={22} />
 </Link>
 )}
 </div>

 {/* Mobile Menu Toggle */}
 <button 
 className="md:hidden text-coffee-800"
 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
 >
 {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
 </button>
 </div>
 </div>
 </div>

 {/* Mobile Menu */}
 <AnimatePresence>
 {isMobileMenuOpen && (
 <motion.div 
 initial={{ opacity: 0, height: 0 }}
 animate={{ opacity: 1, height: '100vh' }}
 exit={{ opacity: 0, height: 0 }}
 className="md:hidden fixed inset-0 top-0 pt-20 bg-coffee-50 z-40 flex flex-col px-6"
 >
 <div className="flex flex-col gap-6 text-xl font-heading text-coffee-900 mt-10">
 {navLinks.map((link) => (
 <Link 
 key={link.name} 
 to={link.path}
 className="pb-4 border-b border-coffee-200"
 >
 {link.name}
 </Link>
 ))}
 <Link to="/wishlist" className="pb-4 border-b border-coffee-200 flex items-center justify-between">
 Wishlist
 <Heart size={20} />
 </Link>
 {user ? (
 <>
 <div className="pb-4 border-b border-coffee-200 text-coffee-600 text-lg">
 Signed in as {user.name}
 </div>
 <button onClick={logout} className="text-left text-red-600 pb-4">
 Logout
 </button>
 </>
 ) : (
 <Link to="/login" className="pb-4 flex items-center justify-between">
 Login / Signup
 <User size={20} />
 </Link>
 )}
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </header>
 );
};

export default Navbar;
