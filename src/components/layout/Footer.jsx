import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee } from 'lucide-react';

const Footer = () => {
 return (
 <footer className="bg-coffee-50 text-coffee-950 pt-16 pb-8 border-t border-coffee-200 transition-colors duration-300">
 <div className="container mx-auto px-4 md:px-8">
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
 
 {/* Brand */}
 <div className="col-span-1 lg:col-span-1">
 <Link to="/" className="flex items-center gap-2 mb-6">
 <Coffee className="text-coffee-900" size={32} />
 <span className="font-heading font-bold text-2xl tracking-tight">
 Brew Haven
 </span>
 </Link>
 <p className="text-coffee-700 mb-6 text-sm leading-relaxed">
 Crafting exceptional coffee experiences. Sourcing the finest beans globally for the perfect cup every time.
 </p>
 <div className="flex gap-4">
 <a href="#" className="w-10 h-10 rounded-full bg-coffee-200 flex items-center justify-center hover:bg-coffee-300 transition-colors text-coffee-950">
 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
 </a>
 <a href="#" className="w-10 h-10 rounded-full bg-coffee-200 flex items-center justify-center hover:bg-coffee-300 transition-colors text-coffee-950">
 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
 </a>
 <a href="#" className="w-10 h-10 rounded-full bg-coffee-200 flex items-center justify-center hover:bg-coffee-300 transition-colors text-coffee-950">
 <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
 </a>
 </div>
 </div>

 {/* Quick Links */}
 <div>
 <h4 className="font-heading text-lg font-semibold mb-6 text-coffee-900">Quick Links</h4>
 <ul className="space-y-3 text-sm text-coffee-700">
 <li><Link to="/" className="hover:text-coffee-950 transition-colors">Home</Link></li>
 <li><Link to="/shop" className="hover:text-coffee-950 transition-colors">Shop All</Link></li>
 <li><Link to="/about" className="hover:text-coffee-950 transition-colors">Our Story</Link></li>
 <li><Link to="/contact" className="hover:text-coffee-950 transition-colors">Contact Us</Link></li>
 </ul>
 </div>

 {/* Support */}
 <div>
 <h4 className="font-heading text-lg font-semibold mb-6 text-coffee-900">Support</h4>
 <ul className="space-y-3 text-sm text-coffee-700">
 <li><Link to="/faq" className="hover:text-coffee-950 transition-colors">FAQ</Link></li>
 <li><Link to="/shipping" className="hover:text-coffee-950 transition-colors">Shipping & Returns</Link></li>
 <li><Link to="/track-order" className="hover:text-coffee-950 transition-colors">Track Order</Link></li>
 <li><Link to="/privacy" className="hover:text-coffee-950 transition-colors">Privacy Policy</Link></li>
 </ul>
 </div>

 {/* Newsletter */}
 <div>
 <h4 className="font-heading text-lg font-semibold mb-6 text-coffee-900">Newsletter</h4>
 <p className="text-sm text-coffee-700 mb-4">
 Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
 </p>
 <form className="flex flex-col gap-3">
 <input 
 type="email" 
 placeholder="Enter your email" 
 className="bg-white border border-coffee-200 rounded-full px-4 py-2.5 text-sm text-coffee-900 placeholder:text-coffee-400 focus:outline-none focus:border-coffee-400 focus:ring-1 focus:ring-coffee-400 transition-all"
 />
 <button 
 type="button"
 className="bg-coffee-500 text-white font-medium rounded-full px-4 py-2.5 hover:bg-coffee-600 transition-colors text-sm"
 >
 Subscribe
 </button>
 </form>
 </div>
 </div>

 <div className="pt-8 border-t border-coffee-200 text-center text-sm text-coffee-500">
 <p>&copy; {new Date().getFullYear()} Brew Haven. All rights reserved.</p>
 </div>
 </div>
 </footer>
 );
};

export default Footer;
