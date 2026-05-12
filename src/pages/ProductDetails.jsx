import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Truck, Shield, ArrowLeft } from 'lucide-react';
import { products } from '../data/mockData';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import Button from '../components/ui/Button';
import RatingStars from '../components/ui/RatingStars';
import QuantitySelector from '../components/ui/QuantitySelector';
import EmptyState from '../components/ui/EmptyState';

const ProductDetails = () => {
 const { id } = useParams();
 const navigate = useNavigate();
 const { addToCart } = useCart();
 const { toggleWishlist, isInWishlist } = useWishlist();
 
 const [product, setProduct] = useState(null);
 const [quantity, setQuantity] = useState(1);
 const [activeTab, setActiveTab] = useState('description');

 useEffect(() => {
 // Scroll to top on mount
 window.scrollTo(0, 0);
 const foundProduct = products.find(p => p.id === id);
 setProduct(foundProduct);
 }, [id]);

 if (!product) {
 return <EmptyState title="Product Not Found" description="The product you're looking for doesn't exist." />;
 }

 const isWishlisted = isInWishlist(product.id);

 const handleAddToCart = () => {
 addToCart(product, quantity);
 // Optional: Add toast notification here
 };

 return (
 <div className="bg-coffee-50 min-h-screen py-12 transition-colors duration-300">
 <div className="container mx-auto px-4">
 
 {/* Back button */}
 <button 
 onClick={() => navigate(-1)}
 className="flex items-center text-coffee-600 hover:text-coffee-900 mb-8 transition-colors group"
 >
 <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
 Back to Shop
 </button>

 <div className="bg-coffee-100 rounded-3xl shadow-sm border border-coffee-200 overflow-hidden">
 <div className="flex flex-col lg:flex-row">
 
 {/* Image Gallery (Simplified to single image for mock) */}
 <div className="lg:w-1/2 p-8 md:p-12 bg-coffee-50/50 flex items-center justify-center">
 <motion.img 
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 src={product.image} 
 alt={product.name} 
 className="w-full max-w-md aspect-square object-cover rounded-2xl shadow-lg"
 />
 </div>

 {/* Product Info */}
 <div className="lg:w-1/2 p-8 md:p-12 flex flex-col">
 <div className="mb-2 text-gold-500 font-medium tracking-wider uppercase text-sm">
 {product.category.replace('-', ' ')}
 </div>
 <h1 className="text-4xl md:text-5xl font-heading font-bold text-coffee-950 mb-4">
 {product.name}
 </h1>
 
 <div className="flex items-center gap-4 mb-6">
 <RatingStars rating={product.rating} reviews={product.reviews} />
 </div>
 
 <div className="text-3xl font-semibold text-coffee-900 mb-8">
 ${product.price.toFixed(2)}
 </div>
 
 <p className="text-coffee-600 mb-8 leading-relaxed">
 {product.description}
 </p>

 <hr className="border-coffee-100 mb-8" />

 <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
 <div className="flex-shrink-0 w-full sm:w-auto">
 <span className="block text-sm font-medium text-coffee-900 mb-2">Quantity</span>
 <QuantitySelector 
 quantity={quantity} 
 onIncrease={() => setQuantity(q => q + 1)} 
 onDecrease={() => setQuantity(q => q - 1)} 
 className="h-12"
 />
 </div>
 
 <div className="w-full flex items-end gap-4 mt-6 sm:mt-0">
 <Button 
 fullWidth 
 size="lg" 
 className="h-12"
 onClick={handleAddToCart}
 >
 <ShoppingBag size={20} className="mr-2" />
 Add to Cart
 </Button>
 <button 
 onClick={() => toggleWishlist(product)}
 className={`h-12 w-12 flex-shrink-0 rounded-md border flex items-center justify-center transition-all duration-300 ${
 isWishlisted 
 ? 'border-gold-500 bg-gold-50 text-gold-500 ' 
 : 'border-coffee-200 text-coffee-600 hover:border-coffee-900 hover:text-coffee-900 '
 }`}
 >
 <Heart size={22} fill={isWishlisted ? "currentColor" : "none"} />
 </button>
 </div>
 </div>

 {/* Features */}
 <div className="grid grid-cols-2 gap-4 mt-auto">
 <div className="flex items-center gap-3 text-coffee-700 bg-coffee-50 p-4 rounded-xl">
 <Truck size={24} className="text-gold-500 " />
 <span className="text-sm font-medium">Free shipping over $50</span>
 </div>
 <div className="flex items-center gap-3 text-coffee-700 bg-coffee-50 p-4 rounded-xl">
 <Shield size={24} className="text-gold-500 " />
 <span className="text-sm font-medium">Secure Checkout</span>
 </div>
 </div>

 </div>
 </div>
 </div>

 {/* Tabs Section */}
 <div className="mt-12 bg-coffee-100 rounded-3xl shadow-sm border border-coffee-200 p-8">
 <div className="flex gap-8 border-b border-coffee-100 mb-8">
 {['description', 'reviews', 'shipping'].map((tab) => (
 <button
 key={tab}
 onClick={() => setActiveTab(tab)}
 className={`pb-4 text-lg font-medium capitalize relative ${
 activeTab === tab ? 'text-coffee-900' : 'text-coffee-400 hover:text-coffee-600'
 }`}
 >
 {tab}
 {activeTab === tab && (
 <motion.div 
 layoutId="activeTab" 
 className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" 
 />
 )}
 </button>
 ))}
 </div>
 
 <div className="min-h-[200px]">
 {activeTab === 'description' && (
 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-coffee-700 leading-relaxed max-w-3xl">
 <p className="mb-4">
 Experience the exceptional quality of our {product.name}. We carefully select each bean/leaf to ensure that only the finest product reaches your cup. 
 </p>
 <p>
 This selection is known for its distinctive profile, carefully roasted/prepared to highlight its natural characteristics. Whether you're enjoying a quiet morning moment or serving guests, it delivers a consistently excellent experience.
 </p>
 </motion.div>
 )}
 
 {activeTab === 'reviews' && (
 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-coffee-700 ">
 <div className="flex items-center gap-4 mb-8">
 <div className="text-5xl font-heading font-bold text-coffee-900">{product.rating}</div>
 <div>
 <RatingStars rating={product.rating} />
 <div className="text-sm text-coffee-500 mt-1">Based on {product.reviews} reviews</div>
 </div>
 </div>
 {/* Mock review list could go here */}
 <p className="italic text-coffee-500 ">"Absolutely the best purchase I've made this year. The quality is unmatched." - Verified Buyer</p>
 </motion.div>
 )}
 
 {activeTab === 'shipping' && (
 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-coffee-700 leading-relaxed max-w-3xl">
 <h4 className="font-semibold text-coffee-900 mb-2">Standard Delivery</h4>
 <p className="mb-4">3-5 business days. Free for orders over $50, otherwise $5.99.</p>
 
 <h4 className="font-semibold text-coffee-900 mb-2">Express Delivery</h4>
 <p>1-2 business days. $12.99 standard rate.</p>
 </motion.div>
 )}
 </div>
 </div>

 </div>
 </div>
 );
};

export default ProductDetails;
