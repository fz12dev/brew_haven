import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import Button from './ui/Button';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const isWishlisted = isInWishlist(product.id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group bg-coffee-100 rounded-3xl overflow-hidden p-4 flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl relative border border-transparent "
        >
            {/* Action Buttons */}
            <div className="absolute top-4 right-5 sm:right-6 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        toggleWishlist(product);
                    }}
                    className="bg-white/80 backdrop-blur-md p-2.5 rounded-full text-coffee-800 hover:text-red-500 transition-all shadow-sm hover:scale-110"
                >
                    <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} className={isWishlisted ? "text-red-500 " : ""} />
                </button>
            </div>

            {/* Image Container */}
            <div className="w-full aspect-square mb-4 overflow-hidden rounded-2xl bg-coffee-50 relative flex items-center justify-center p-2">
                <Link to={`/product/${product.id}`} className="w-full h-full flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md"
                        loading="lazy"
                    />
                </Link>
            </div>

            {/* Content */}
            <div className="flex-grow flex flex-col justify-between w-full px-2 items-center text-center">
                <div className="flex flex-col items-center w-full">
                    <Link to={`/product/${product.id}`}>
                        <h3 className="font-heading text-lg font-semibold text-coffee-950 mb-1 hover:text-coffee-600 transition-colors line-clamp-1 text-center">
                            {product.name}
                        </h3>
                    </Link>
                    <div className="text-xl font-medium text-coffee-900 mb-4 text-center">
                        ${product.price.toFixed(2)}
                    </div>
                </div>

                <Button
                    variant="primary"
                    fullWidth
                    size="sm"
                    onClick={() => addToCart(product)}
                >
                    Add to cart
                </Button>
            </div>
        </motion.div>
    );
};

export default ProductCard;
