import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from './Button';

const Loader = ({ className, fullScreen }) => {
 const content = (
 <div className={cn("flex flex-col items-center justify-center text-coffee-900 space-y-4", className)}>
 <Loader2 className="w-10 h-10 animate-spin text-gold-500" />
 <span className="font-heading tracking-widest text-sm uppercase">Brewing...</span>
 </div>
 );

 if (fullScreen) {
 return (
 <div className="fixed inset-0 bg-coffee-50/80 backdrop-blur-sm z-50 flex items-center justify-center">
 {content}
 </div>
 );
 }

 return content;
};

export default Loader;
