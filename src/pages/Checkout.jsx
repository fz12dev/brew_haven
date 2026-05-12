import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import Button from '../components/ui/Button';

const Checkout = () => {
 const { cart, getCartTotal, clearCart } = useCart();
 const navigate = useNavigate();
 const [isSuccess, setIsSuccess] = useState(false);
 const [isProcessing, setIsProcessing] = useState(false);

 // Form State
 const [formData, setFormData] = useState({
 firstName: '', lastName: '', email: '',
 address: '', city: '', zip: '',
 cardNumber: '', expiry: '', cvc: ''
 });

 const subtotal = getCartTotal();
 const shipping = subtotal > 50 ? 0 : 5.99;
 const total = subtotal + shipping;

 const handleInputChange = (e) => {
 const { name, value } = e.target;
 setFormData(prev => ({ ...prev, [name]: value }));
 };

 const handleSubmit = (e) => {
 e.preventDefault();
 setIsProcessing(true);
 
 // Simulate API call for payment processing
 setTimeout(() => {
 setIsProcessing(false);
 setIsSuccess(true);
 clearCart();
 }, 2000);
 };

 if (isSuccess) {
 return (
 <div className="min-h-[70vh] flex flex-col items-center justify-center bg-coffee-50 px-4 transition-colors duration-300">
 <div className="bg-coffee-100 p-8 md:p-12 rounded-2xl shadow-sm border border-coffee-200 text-center max-w-lg w-full">
 <div className="flex justify-center mb-6">
 <div className="rounded-full bg-green-100 p-4">
 <CheckCircle className="text-green-600" size={48} />
 </div>
 </div>
 <h2 className="text-3xl font-heading font-bold text-coffee-950 mb-4">Order Confirmed!</h2>
 <p className="text-coffee-600 mb-8">
 Thank you for your order. We've received it and will begin processing it right away. 
 A confirmation email has been sent to your inbox.
 </p>
 <Button onClick={() => navigate('/shop')} fullWidth>
 Continue Shopping
 </Button>
 </div>
 </div>
 );
 }

 if (cart.length === 0) {
 navigate('/cart');
 return null;
 }

 return (
 <div className="bg-coffee-50 min-h-screen py-12 transition-colors duration-300">
 <div className="container mx-auto px-4">
 <h1 className="text-3xl md:text-4xl font-heading font-bold text-coffee-950 mb-8">Checkout</h1>

 <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-8">
 
 {/* Form Sections */}
 <div className="lg:w-2/3 space-y-8">
 
 {/* Contact Info */}
 <div className="bg-coffee-100 rounded-2xl shadow-sm border border-coffee-200 p-8">
 <h2 className="text-xl font-heading font-semibold text-coffee-950 mb-6">Contact & Shipping</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <input required type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleInputChange} className="input-field text-coffee-950 placeholder-coffee-400" />
 <input required type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} className="input-field text-coffee-950 placeholder-coffee-400" />
 <input required type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleInputChange} className="input-field md:col-span-2 text-coffee-950 placeholder-coffee-400" />
 <input required type="text" name="address" placeholder="Street Address" value={formData.address} onChange={handleInputChange} className="input-field md:col-span-2 text-coffee-950 placeholder-coffee-400" />
 <input required type="text" name="city" placeholder="City" value={formData.city} onChange={handleInputChange} className="input-field text-coffee-950 placeholder-coffee-400" />
 <input required type="text" name="zip" placeholder="ZIP / Postal Code" value={formData.zip} onChange={handleInputChange} className="input-field text-coffee-950 placeholder-coffee-400" />
 </div>
 </div>

 {/* Payment Info */}
 <div className="bg-coffee-100 rounded-2xl shadow-sm border border-coffee-200 p-8">
 <h2 className="text-xl font-heading font-semibold text-coffee-950 mb-6">Payment Method</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <input required type="text" name="cardNumber" placeholder="Card Number" value={formData.cardNumber} onChange={handleInputChange} className="input-field md:col-span-2 text-coffee-950 placeholder-coffee-400" />
 <input required type="text" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} className="input-field text-coffee-950 placeholder-coffee-400" />
 <input required type="text" name="cvc" placeholder="CVC" value={formData.cvc} onChange={handleInputChange} className="input-field text-coffee-950 placeholder-coffee-400" />
 </div>
 </div>

 </div>

 {/* Order Summary Sidebar */}
 <div className="lg:w-1/3">
 <div className="bg-coffee-100 rounded-2xl shadow-sm border border-coffee-200 p-8 sticky top-24">
 <h2 className="text-xl font-heading font-semibold text-coffee-950 mb-6">Order Summary</h2>
 
 <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
 {cart.map((item) => (
 <div key={item.id} className="flex justify-between text-sm">
 <span className="text-coffee-700 truncate pr-4">{item.quantity}x {item.name}</span>
 <span className="text-coffee-900 font-medium">${(item.price * item.quantity).toFixed(2)}</span>
 </div>
 ))}
 </div>
 
 <div className="border-t border-coffee-100 pt-4 space-y-4 mb-6">
 <div className="flex justify-between text-coffee-700 ">
 <span>Subtotal</span>
 <span>${subtotal.toFixed(2)}</span>
 </div>
 <div className="flex justify-between text-coffee-700 ">
 <span>Shipping</span>
 <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
 </div>
 </div>
 
 <div className="border-t border-coffee-100 pt-4 mb-8">
 <div className="flex justify-between items-center">
 <span className="text-lg font-semibold text-coffee-900">Total</span>
 <span className="text-2xl font-bold text-coffee-950">${total.toFixed(2)}</span>
 </div>
 </div>
 
 <Button 
 type="submit"
 fullWidth 
 size="lg"
 isLoading={isProcessing}
 >
 Place Order
 </Button>
 </div>
 </div>

 </form>
 </div>

 <style jsx="true">{`
 .input-field {
 width: 100%;
 padding: 0.75rem 1rem;
 background-color: #ffffff;
 border: 1px solid #d4c8b8;
 border-radius: 0.5rem;
 color: #1a1614;
 font-size: 0.875rem;
 outline: none;
 transition: all 0.2s;
 }
 .input-field:focus {
 border-color: #a18a7d;
 box-shadow: 0 0 0 2px rgba(161, 138, 125, 0.2);
 }
 `}</style>
 </div>
 );
};

export default Checkout;
