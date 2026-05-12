import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Button from '../components/ui/Button';

const Contact = () => {
 const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
 const [isSubmitting, setIsSubmitting] = useState(false);
 const [isSuccess, setIsSuccess] = useState(false);

 const handleSubmit = (e) => {
 e.preventDefault();
 setIsSubmitting(true);
 // Simulate API call
 setTimeout(() => {
 setIsSubmitting(false);
 setIsSuccess(true);
 setFormData({ name: '', email: '', subject: '', message: '' });
 setTimeout(() => setIsSuccess(false), 5000);
 }, 1500);
 };

 return (
 <div className="bg-coffee-50 min-h-screen py-12 transition-colors duration-300">
 <div className="container mx-auto px-4">
 
 {/* Header */}
 <div className="text-center mb-16">
 <h1 className="text-4xl md:text-5xl font-heading font-bold text-coffee-950 mb-4">Get in Touch</h1>
 <p className="text-coffee-600 max-w-2xl mx-auto">
 Have a question about our coffee? Want to inquire about wholesale? We'd love to hear from you.
 </p>
 </div>

 <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
 
 {/* Contact Info */}
 <div className="lg:w-1/3 space-y-8">
 <div className="bg-coffee-100 p-8 rounded-3xl shadow-sm border border-coffee-200 ">
 <h3 className="font-heading font-semibold text-xl text-coffee-950 mb-8">Contact Information</h3>
 
 <div className="space-y-8">
 <div className="flex items-start gap-5">
 <div className="bg-gradient-to-br from-coffee-100 to-coffee-200 p-3.5 rounded-2xl text-coffee-900 shadow-sm">
 <MapPin size={22} />
 </div>
 <div className="pt-1">
 <h4 className="font-medium text-coffee-950">Visit Us</h4>
 <p className="text-sm text-coffee-600 mt-1.5 leading-relaxed">123 Roaster Avenue<br/>Seattle, WA 98101<br/>United States</p>
 </div>
 </div>

 <div className="flex items-start gap-5">
 <div className="bg-gradient-to-br from-coffee-100 to-coffee-200 p-3.5 rounded-2xl text-coffee-900 shadow-sm">
 <Phone size={22} />
 </div>
 <div className="pt-1">
 <h4 className="font-medium text-coffee-950">Call Us</h4>
 <p className="text-sm text-coffee-600 mt-1.5 leading-relaxed">+1 (555) 123-4567<br/>Mon-Fri, 9am - 6pm PST</p>
 </div>
 </div>

 <div className="flex items-start gap-5">
 <div className="bg-gradient-to-br from-coffee-100 to-coffee-200 p-3.5 rounded-2xl text-coffee-900 shadow-sm">
 <Mail size={22} />
 </div>
 <div className="pt-1">
 <h4 className="font-medium text-coffee-950">Email Us</h4>
 <p className="text-sm text-coffee-600 mt-1.5 leading-relaxed">hello@brewhaven.com<br/>support@brewhaven.com</p>
 </div>
 </div>

 <div className="flex items-start gap-5">
 <div className="bg-gradient-to-br from-coffee-100 to-coffee-200 p-3.5 rounded-2xl text-coffee-900 shadow-sm">
 <Clock size={22} />
 </div>
 <div className="pt-1">
 <h4 className="font-medium text-coffee-950">Café Hours</h4>
 <p className="text-sm text-coffee-600 mt-1.5 leading-relaxed">Mon-Fri: 7am - 8pm<br/>Sat-Sun: 8am - 9pm</p>
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* Contact Form */}
 <div className="lg:w-2/3">
 <div className="bg-coffee-100 p-8 md:p-10 rounded-3xl shadow-sm border border-coffee-200 ">
 <h3 className="font-heading font-semibold text-2xl text-coffee-950 mb-8">Send us a Message</h3>
 
 {isSuccess && (
 <motion.div 
 initial={{ opacity: 0, y: -10 }}
 animate={{ opacity: 1, y: 0 }}
 className="bg-green-50 text-green-700 p-4 rounded-xl mb-8 border border-green-200 "
 >
 Thank you for reaching out! Your message has been sent successfully. We will get back to you shortly.
 </motion.div>
 )}

 <form onSubmit={handleSubmit} className="space-y-6">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
 <div>
 <label className="block text-sm font-medium text-coffee-950 mb-2.5">Your Name</label>
 <input 
 type="text" 
 required
 value={formData.name}
 onChange={(e) => setFormData({...formData, name: e.target.value})}
 className="w-full px-5 py-3.5 bg-white border border-coffee-200 rounded-xl focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-950 placeholder-coffee-400"
 placeholder="John Doe"
 />
 </div>
 <div>
 <label className="block text-sm font-medium text-coffee-950 mb-2.5">Email Address</label>
 <input 
 type="email" 
 required
 value={formData.email}
 onChange={(e) => setFormData({...formData, email: e.target.value})}
 className="w-full px-5 py-3.5 bg-white border border-coffee-200 rounded-xl focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-950 placeholder-coffee-400"
 placeholder="john@example.com"
 />
 </div>
 </div>

 <div>
 <label className="block text-sm font-medium text-coffee-950 mb-2.5">Subject</label>
 <input 
 type="text" 
 required
 value={formData.subject}
 onChange={(e) => setFormData({...formData, subject: e.target.value})}
 className="w-full px-5 py-3.5 bg-white border border-coffee-200 rounded-xl focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-950 placeholder-coffee-400"
 placeholder="How can we help?"
 />
 </div>

 <div>
 <label className="block text-sm font-medium text-coffee-950 mb-2.5">Message</label>
 <textarea 
 rows="5"
 required
 value={formData.message}
 onChange={(e) => setFormData({...formData, message: e.target.value})}
 className="w-full px-5 py-3.5 bg-white border border-coffee-200 rounded-xl focus:ring-2 focus:ring-coffee-400 outline-none transition-all text-coffee-950 placeholder-coffee-400 resize-none"
 placeholder="Your message here..."
 ></textarea>
 </div>

 <div className="pt-2">
 <Button type="submit" size="lg" className="w-full sm:w-auto px-8" isLoading={isSubmitting}>
 <Send size={18} className="mr-2.5" />
 Send Message
 </Button>
 </div>
 </form>
 </div>
 </div>

 </div>

 {/* Map Placeholder */}
 <div className="max-w-6xl mx-auto mt-12">
 <div className="bg-coffee-100 p-3 rounded-3xl shadow-sm border border-coffee-200 overflow-hidden">
 <div className="w-full h-64 md:h-96 bg-coffee-50 rounded-2xl flex flex-col items-center justify-center text-coffee-500 relative overflow-hidden group">
 <MapPin size={48} className="mb-4 text-coffee-300 transition-transform group-hover:scale-110 duration-500" />
 <p className="font-medium text-lg">Interactive Map View</p>
 <p className="text-sm opacity-70 mt-1">123 Roaster Avenue, Seattle, WA</p>
 <div className="absolute inset-0 bg-gradient-to-t from-coffee-100/30 to-transparent pointer-events-none"></div>
 </div>
 </div>
 </div>

 </div>
 </div>
 );
};

export default Contact;
