import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import QuantitySelector from '../components/ui/QuantitySelector';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';

const Cart = () => {
 const { cart, removeFromCart, updateQuantity, getCartTotal } = useCart();
 const navigate = useNavigate();

 if (cart.length === 0) {
 return (
 <div className="min-h-[70vh] flex items-center justify-center bg-coffee-50 transition-colors duration-300">
 <EmptyState 
 icon={ShoppingCart}
 title="Your cart is empty" 
 description="Looks like you haven't added any delicious brews to your cart yet."
 />
 </div>
 );
 }

 const subtotal = getCartTotal();
 const shipping = subtotal > 50 ? 0 : 5.99;
 const total = subtotal + shipping;

 return (
 <div className="bg-coffee-50 min-h-screen py-12 transition-colors duration-300">
 <div className="container mx-auto px-4">
 <h1 className="text-3xl md:text-4xl font-heading font-bold text-coffee-950 mb-8">Shopping Cart</h1>

 <div className="flex flex-col lg:flex-row gap-8">
 
 {/* Cart Items */}
 <div className="lg:w-2/3">
 <div className="bg-coffee-100 rounded-2xl shadow-sm border border-coffee-200 overflow-hidden">
 <div className="hidden sm:grid grid-cols-12 gap-4 p-6 bg-coffee-200 border-b border-coffee-200 text-sm font-medium text-coffee-700 uppercase tracking-wider">
 <div className="col-span-6">Product</div>
 <div className="col-span-3 text-center">Quantity</div>
 <div className="col-span-2 text-right">Total</div>
 <div className="col-span-1"></div>
 </div>
 
 <div className="divide-y divide-coffee-100 ">
 {cart.map((item) => (
 <motion.div 
 layout
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 key={item.id} 
 className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
 >
 {/* Mobile Product Header */}
 <div className="sm:hidden flex justify-between items-center w-full mb-4">
 <span className="font-medium text-coffee-900">{item.name}</span>
 <button 
 onClick={() => removeFromCart(item.id)}
 className="text-red-400 hover:text-red-600 p-2"
 >
 <Trash2 size={20} />
 </button>
 </div>

 <div className="col-span-1 sm:col-span-6 flex gap-4 items-center">
 <Link to={`/product/${item.id}`} className="flex-shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-coffee-50 ">
 <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
 </Link>
 <div className="hidden sm:block">
 <Link to={`/product/${item.id}`} className="font-heading font-semibold text-lg text-coffee-950 hover:text-coffee-700 transition-colors">
 {item.name}
 </Link>
 <div className="text-coffee-500 mt-1">${item.price.toFixed(2)}</div>
 </div>
 </div>
 
 <div className="col-span-1 sm:col-span-3 flex justify-between sm:justify-center items-center">
 <span className="sm:hidden text-coffee-600 font-medium">Quantity:</span>
 <QuantitySelector 
 quantity={item.quantity}
 onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
 onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
 />
 </div>
 
 <div className="col-span-1 sm:col-span-2 flex justify-between sm:justify-end items-center font-semibold text-coffee-900">
 <span className="sm:hidden text-coffee-600 font-medium">Total:</span>
 ${(item.price * item.quantity).toFixed(2)}
 </div>
 
 <div className="hidden sm:flex col-span-1 justify-end">
 <button 
 onClick={() => removeFromCart(item.id)}
 className="text-coffee-300 hover:text-red-500 transition-colors p-2"
 title="Remove item"
 >
 <Trash2 size={20} />
 </button>
 </div>
 </motion.div>
 ))}
 </div>
 </div>
 
 <div className="mt-6 flex justify-between items-center">
 <Link to="/shop" className="text-coffee-700 hover:text-coffee-900 font-medium flex items-center">
 <ArrowLeft size={16} className="mr-2" /> Continue Shopping
 </Link>
 </div>
 </div>

 {/* Order Summary */}
 <div className="lg:w-1/3">
 <div className="bg-coffee-100 rounded-2xl shadow-sm border border-coffee-200 p-8 sticky top-24">
 <h2 className="text-xl font-heading font-semibold text-coffee-950 mb-6">Order Summary</h2>
 
 <div className="space-y-4 mb-6">
 <div className="flex justify-between text-coffee-700 ">
 <span>Subtotal</span>
 <span>${subtotal.toFixed(2)}</span>
 </div>
 <div className="flex justify-between text-coffee-700 ">
 <span>Shipping</span>
 <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
 </div>
 {shipping > 0 && (
 <div className="text-sm text-gold-600 bg-gold-50 p-3 rounded-lg border border-gold-100 ">
 Add ${(50 - subtotal).toFixed(2)} more to your cart to get free shipping!
 </div>
 )}
 </div>
 
 <div className="border-t border-coffee-100 pt-4 mb-8">
 <div className="flex justify-between items-center">
 <span className="text-lg font-semibold text-coffee-900">Total</span>
 <span className="text-2xl font-bold text-coffee-950">${total.toFixed(2)}</span>
 </div>
 </div>
 
 <Button 
 fullWidth 
 size="lg"
 onClick={() => navigate('/checkout')}
 >
 Proceed to Checkout <ArrowRight size={20} className="ml-2" />
 </Button>
 </div>
 </div>

 </div>
 </div>
 </div>
 );
};

// Simple arrow left component inline to avoid extra import if not at top
const ArrowLeft = ({ size, className }) => (
 <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
 <path d="m12 19-7-7 7-7"/>
 <path d="M19 12H5"/>
 </svg>
);

export default Cart;
