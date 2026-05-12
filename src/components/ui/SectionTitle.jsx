import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './Button';

const SectionTitle = ({ title, subtitle, className, centered = true }) => {
 return (
 <div className={cn("mb-12", centered && "text-center", className)}>
 {subtitle && (
 <motion.span 
 initial={{ opacity: 0, y: 10 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 className="text-gold-500 font-medium tracking-wider uppercase text-sm mb-2 block"
 >
 {subtitle}
 </motion.span>
 )}
 <motion.h2 
 initial={{ opacity: 0, y: 10 }}
 whileInView={{ opacity: 1, y: 0 }}
 viewport={{ once: true }}
 transition={{ delay: 0.1 }}
 className="text-3xl md:text-4xl lg:text-5xl font-heading text-coffee-950 font-semibold"
 >
 {title}
 </motion.h2>
 </div>
 );
};

export default SectionTitle;
