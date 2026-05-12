import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
 return (
 <div className="min-h-screen flex flex-col font-body bg-coffee-50 text-coffee-950">
 <Navbar />
 <main className="flex-grow pt-20">
 {children}
 </main>
 <Footer />
 </div>
 );
};

export default Layout;
