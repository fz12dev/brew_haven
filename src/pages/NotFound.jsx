import React from 'react';
import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => {
 const navigate = useNavigate();

 return (
 <div className="bg-coffee-50 min-h-[80vh] flex items-center justify-center py-12 px-4 transition-colors duration-300">
 <motion.div 
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 className="text-center"
 >
 <div className="flex justify-center mb-6 text-gold-500">
 <Coffee size={80} strokeWidth={1} />
 </div>
 <h1 className="text-6xl md:text-8xl font-heading font-bold text-coffee-950 mb-4">404</h1>
 <h2 className="text-2xl md:text-3xl font-heading font-semibold text-coffee-900 mb-6">Page Not Found</h2>
 <p className="text-coffee-600 max-w-md mx-auto mb-8">
 Oops! It seems like this page has been spilled. The brew you're looking for doesn't exist or has been moved.
 </p>
 <Button onClick={() => navigate('/')} size="lg">
 Back to Homepage
 </Button>
 </motion.div>
 </div>
 );
};

export default NotFound;
