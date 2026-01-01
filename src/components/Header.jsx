import React, { useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/#categories' },
        { name: 'About', path: '/about' }
    ];

    return (
        <header className="glass sticky top-0 z-50 px-4 py-3 mb-6 shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <Heart className="w-6 h-6 md:w-8 md:h-8 text-pink-600 fill-pink-600 animate-pulse" />
                    <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-700 bg-clip-text text-transparent truncate max-w-[200px] sm:max-w-none">
                        Wedding Invitation Templates
                    </h1>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-6 text-gray-700 font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`hover:text-pink-600 transition-colors ${location.pathname === link.path ? 'text-pink-600 font-bold' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-gray-700 hover:bg-white/20 rounded-full"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Nav Dropdown */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="md:hidden overflow-hidden bg-white/90 backdrop-blur-md rounded-b-2xl border-t border-white/20"
                    >
                        <nav className="flex flex-col p-4 space-y-4 text-center font-medium text-gray-800">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="py-2 hover:text-pink-600 hover:bg-white/40 rounded-lg transition-all"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
