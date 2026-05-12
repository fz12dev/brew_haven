import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Search, X, ChevronDown } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/ui/EmptyState';
import { products, categories } from '../data/mockData';

const Shop = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('featured');
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const filteredProducts = useMemo(() => {
        let result = products;

        if (activeCategory !== 'all') {
            result = result.filter(p => p.category === activeCategory);
        }

        if (searchQuery.trim()) {
            const lowerQuery = searchQuery.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(lowerQuery) ||
                p.description.toLowerCase().includes(lowerQuery)
            );
        }

        switch (sortBy) {
            case 'price-low':
                return [...result].sort((a, b) => a.price - b.price);
            case 'price-high':
                return [...result].sort((a, b) => b.price - a.price);
            case 'rating':
                return [...result].sort((a, b) => b.rating - a.rating);
            case 'newest':
                return result;
            default:
                return [...result].sort((a, b) => (b.featured === a.featured) ? 0 : b.featured ? 1 : -1);
        }
    }, [activeCategory, searchQuery, sortBy]);

    return (
        <div className="bg-coffee-50 min-h-screen py-12 transition-colors duration-300">
            <div className="container mx-auto px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-heading font-semibold text-coffee-950 mb-4 tracking-tight">Coffee Menu</h1>
                    <p className="text-coffee-600 max-w-2xl mx-auto">
                        Explore our carefully curated selection of premium coffees, teas, and accessories. Find your perfect brew.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Mobile Filter Toggle */}
                    <div className="lg:hidden flex items-center justify-between bg-coffee-100 p-4 rounded-2xl shadow-sm border border-coffee-200 ">
                        <span className="font-medium text-coffee-900 ml-2">Filters & Sort</span>
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="p-2 bg-coffee-100 rounded-full text-coffee-900 hover:bg-coffee-200 transition-colors"
                        >
                            {isFilterOpen ? <X size={20} /> : <Filter size={20} />}
                        </button>
                    </div>

                    {/* Sidebar */}
                    <AnimatePresence>
                        {(isFilterOpen || window.innerWidth >= 1024) && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="lg:w-1/4 space-y-6 lg:block overflow-hidden lg:overflow-visible"
                            >
                                {/* Search */}
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search your fav coffee..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-coffee-100 border border-coffee-200 rounded-xl focus:ring-2 focus:ring-coffee-400 text-sm outline-none transition-all text-coffee-900 placeholder:text-coffee-400 shadow-sm"
                                    />
                                    <Search className="absolute left-4 top-3.5 text-coffee-500 " size={18} />
                                    {searchQuery && (
                                        <button
                                            onClick={() => setSearchQuery('')}
                                            className="absolute right-4 top-3.5 text-coffee-400 hover:text-coffee-900 "
                                        >
                                            <X size={16} />
                                        </button>
                                    )}
                                </div>

                                {/* Categories */}
                                <div className="space-y-2">
                                    <h3 className="font-heading font-medium text-sm text-coffee-500 uppercase tracking-wider mb-4 ml-2">Categories</h3>
                                    <div className="flex flex-wrap lg:flex-col gap-2">
                                        <button
                                            onClick={() => setActiveCategory('all')}
                                            className={`text-left px-5 py-3 rounded-xl text-sm font-medium transition-all ${activeCategory === 'all'
                                                    ? 'bg-coffee-900 text-white shadow-md'
                                                    : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200 shadow-sm border border-coffee-200 '
                                                }`}
                                        >
                                            All Products
                                        </button>
                                        {categories.map((cat) => (
                                            <button
                                                key={cat.id}
                                                onClick={() => setActiveCategory(cat.id)}
                                                className={`text-left px-5 py-3 rounded-xl text-sm font-medium transition-all ${activeCategory === cat.id
                                                        ? 'bg-coffee-900 text-white shadow-md'
                                                        : 'bg-coffee-100 text-coffee-700 hover:bg-coffee-200 shadow-sm border border-coffee-200 '
                                                    }`}
                                            >
                                                {cat.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Main Content */}
                    <div className="lg:w-3/4">

                        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4 px-2">
                            <p className="text-coffee-600 text-sm font-medium">
                                {filteredProducts.length} items
                            </p>

                            <div className="relative w-full sm:w-auto group">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="appearance-none w-full sm:w-auto bg-coffee-100 border border-coffee-200 rounded-xl pl-5 pr-12 py-3 text-sm focus:ring-2 focus:ring-coffee-500 outline-none cursor-pointer text-coffee-950 shadow-sm font-medium transition-all hover:bg-coffee-200 "
                                >
                                    <option value="featured">Featured</option>
                                    <option value="newest">Newest Arrivals</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Highest Rated</option>
                                </select>
                                <div className="absolute right-4 top-0 bottom-0 pointer-events-none flex items-center justify-center">
                                    <ChevronDown size={18} className="text-coffee-600 group-hover:text-coffee-900 transition-colors" />
                                </div>
                            </div>
                        </div>

                        {/* Product Grid */}
                        {filteredProducts.length > 0 ? (
                            <motion.div
                                layout
                                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                <AnimatePresence>
                                    {filteredProducts.map((product) => (
                                        <motion.div
                                            layout
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.3 }}
                                            key={product.id}
                                        >
                                            <ProductCard product={product} />
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </motion.div>
                        ) : (
                            <div className="bg-coffee-100 rounded-3xl p-12 border border-coffee-200 shadow-sm text-center">
                                <EmptyState
                                    title="No products found"
                                    description="We couldn't find anything matching your current filters."
                                    actionText=""
                                />
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
