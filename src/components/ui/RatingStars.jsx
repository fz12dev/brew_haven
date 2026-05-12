import React from 'react';
import { Star, StarHalf } from 'lucide-react';

const RatingStars = ({ rating, reviews, className }) => {
 const fullStars = Math.floor(rating);
 const hasHalfStar = rating % 1 !== 0;
 const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

 return (
 <div className={`flex items-center gap-1 ${className}`}>
 <div className="flex text-gold-500">
 {[...Array(fullStars)].map((_, i) => (
 <Star key={`full-${i}`} size={16} fill="currentColor" strokeWidth={0} />
 ))}
 {hasHalfStar && <StarHalf size={16} fill="currentColor" strokeWidth={0} />}
 {[...Array(emptyStars)].map((_, i) => (
 <Star key={`empty-${i}`} size={16} strokeWidth={2} className="text-coffee-300" />
 ))}
 </div>
 {reviews !== undefined && (
 <span className="text-sm text-coffee-600 ml-1">({reviews})</span>
 )}
 </div>
 );
};

export default RatingStars;
