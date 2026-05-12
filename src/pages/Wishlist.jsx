import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useWishlist } from '../contexts/WishlistContext';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/ui/EmptyState';

const Wishlist = () => {
 const { wishlist } = useWishlist();

 return (
 <div className="bg-coffee-50 min-h-screen py-12 transition-colors duration-300">
 <div className="container mx-auto px-4">
 
 <div className="text-center mb-12">
 <h1 className="text-4xl md:text-5xl font-heading font-bold text-coffee-950 mb-4 flex items-center justify-center gap-3">
 <Heart className="text-gold-500 fill-gold-500" size={36} /> My Wishlist
 </h1>
 <p className="text-coffee-600 max-w-2xl mx-auto">
 Your personal collection of favorite brews and accessories.
 </p>
 </div>

 {wishlist.length > 0 ? (
 <motion.div 
 layout
 className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
 >
 <AnimatePresence>
 {wishlist.map((product) => (
 <motion.div
 layout
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.9 }}
 transition={{ duration: 0.3 }}
 key={product.id}
 >
 <ProductCard product={product} />
 </motion.div>
 ))}
 </AnimatePresence>
 </motion.div>
 ) : (
 <EmptyState 
 icon={Heart}
 title="Your wishlist is empty" 
 description="Browse our shop and click the heart icon to save items for later."
 />
 )}
 
 </div>
 </div>
 );
};

export default Wishlist;
