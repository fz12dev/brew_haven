import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import ProductCard from '../components/ProductCard';
import { products } from '../data/mockData';

const Home = () => {
    const featuredProducts = products.filter(p => p.featured).slice(0, 4);

    return (
        <div className="w-full bg-coffee-50 min-h-screen transition-colors duration-300">

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-12 md:py-24">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2"
                    >
                        <h1 className="text-5xl md:text-7xl font-heading font-semibold text-coffee-950 mb-6 leading-tight tracking-tight">
                            Where every cup tells a story
                        </h1>
                        <p className="text-coffee-700 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
                            At our cafe, every sip unveils a new tale, inviting you to explore the rich flavors and aromas that make each cup special.
                        </p>
                        <Link to="/shop">
                            <Button size="lg" className="px-10 bg-coffee-400 hover:bg-coffee-500 text-white shadow-none">
                                View menu
                            </Button>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="md:w-1/2"
                    >
                        <div className="w-full aspect-[4/3] rounded-[3rem] overflow-hidden">
                            <img
                                src="https://thewickedsoul.com/wp-content/uploads/2018/01/Best-coffee-with-free-art-4.jpg"
                                alt="Coffee cup with white flowers"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                </div>
            </section>

            {/* Our Coffee Section */}
            <section className="container mx-auto px-6 pb-24">
                <div className="bg-coffee-400 rounded-[3rem] py-16 px-8 md:px-16 relative overflow-hidden">

                    <div className="text-center mb-12 relative z-10">
                        <h2 className="text-3xl font-heading font-medium text-white tracking-wide">
                            Our coffee
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                        {featuredProducts.map((product, idx) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <ProductCard product={product} />
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12 relative z-10">
                        <Link to="/shop">
                            <Button className="bg-coffee-100 text-coffee-950 hover:bg-white border-none shadow-none px-10">
                                See all
                            </Button>
                        </Link>
                    </div>

                </div>
            </section>

            {/* Reservation / Contact Section */}
            <section className="container mx-auto px-6 pb-24">
                <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-24">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 md:order-1 order-2"
                    >
                        <h2 className="text-4xl md:text-5xl font-heading font-semibold text-coffee-950 mb-8 leading-tight tracking-tight">
                            Want to reserve a table?
                        </h2>
                        <Link to="/contact">
                            <Button size="lg" className="px-10 bg-coffee-400 hover:bg-coffee-500 text-white shadow-none">
                                Contact now
                            </Button>
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="md:w-1/2 md:order-2 order-1"
                    >
                        <div className="w-full aspect-[4/3] rounded-[3rem] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Cafe interior"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                </div>
            </section>

        </div>
    );
};

export default Home;
