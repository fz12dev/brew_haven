import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { cn } from './Button';

const QuantitySelector = ({ quantity, onIncrease, onDecrease, className }) => {
 return (
 <div className={cn("flex items-center border border-coffee-300 rounded-md bg-coffee-100 transition-colors duration-300", className)}>
 <button 
 type="button"
 onClick={onDecrease}
 className="p-2 text-coffee-600 hover:text-coffee-900 hover:bg-coffee-50 transition-colors rounded-l-md disabled:opacity-50"
 disabled={quantity <= 1}
 >
 <Minus size={16} />
 </button>
 <span className="w-10 text-center font-medium text-coffee-900 ">{quantity}</span>
 <button 
 type="button"
 onClick={onIncrease}
 className="p-2 text-coffee-600 hover:text-coffee-900 hover:bg-coffee-50 transition-colors rounded-r-md"
 >
 <Plus size={16} />
 </button>
 </div>
 );
};

export default QuantitySelector;
