import React from 'react';
import { motion } from 'framer-motion';
import { Coffee } from 'lucide-react';
import Button from './Button';
import { useNavigate } from 'react-router-dom';

const EmptyState = ({ title, description, icon: Icon = Coffee, actionText = 'Continue Shopping', actionRoute = '/shop' }) => {
 const navigate = useNavigate();

 return (
 <motion.div 
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 className="flex flex-col items-center justify-center py-16 text-center px-4"
 >
 <div className="bg-coffee-100 p-6 rounded-full text-coffee-800 mb-6">
 <Icon size={48} strokeWidth={1.5} />
 </div>
 <h3 className="text-2xl font-heading font-semibold text-coffee-950 mb-3">{title}</h3>
 <p className="text-coffee-600 max-w-md mb-8">{description}</p>
 
 {actionText && (
 <Button onClick={() => navigate(actionRoute)}>
 {actionText}
 </Button>
 )}
 </motion.div>
 );
};

export default EmptyState;
