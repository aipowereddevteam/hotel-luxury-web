'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Globe } from 'lucide-react';
import FullScreenMenu from './Navigation/FullScreenMenu';
import Link from 'next/link';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-gradient-to-b from-black/50 to-transparent flex items-center ${isScrolled || isMenuOpen
                        ? 'py-4 bg-luxury-dining-bg/90 backdrop-blur-md shadow-sm min-h-[70px] md:min-h-[80px]'
                        : 'py-8 md:py-12 min-h-[100px] md:min-h-[140px]'
                    }`}
            >
                <div className="container-wrapper mx-auto">
                    <div className="flex items-center justify-between relative px-4 md:px-0">
                        {/* LEFT GROUP: Hamburger + Language */}
                        <div className="flex items-center gap-6 md:gap-8 z-50 shrink-0">
                            {/* Hamburger Menu */}
                            <button
                                onClick={() => setIsMenuOpen(true)}
                                className="group flex flex-col gap-1.5 md:gap-2 p-2 focus:outline-none"
                                aria-label="Menu"
                            >
                                <span
                                    className={`h-0.5 w-6 md:w-8 transition-all duration-300 bg-white group-hover:w-10`}
                                />
                                <span
                                    className={`h-0.5 w-6 md:w-8 transition-all duration-300 bg-white group-hover:w-10 delay-75`}
                                />
                                <span
                                    className={`h-0.5 w-6 md:w-8 transition-all duration-300 bg-white group-hover:w-10 delay-150`}
                                />
                            </button>

                             {/* Language Switcher */}
                             <div className="hidden md:flex items-center gap-2 text-white text-xs tracking-widest uppercase">
                                <span className="font-bold border-b border-white">EN</span>
                                <span className="text-white/50">|</span>
                                <span className="hover:text-luxury-gold transition-colors cursor-pointer">IT</span>
                             </div>
                        </div>

                        {/* CENTER: Logo */}
                        {/* Mobile: Flex Item (Standard Flow), Desktop: Absolute Centered */}
                         <div className="md:absolute md:left-1/2 md:top-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 text-center pointer-events-none z-40 flex-1 md:flex-none mx-2">
                             <Link href="/" className={`pointer-events-auto inline-block font-script text-xl sm:text-2xl md:text-5xl lg:text-7xl font-bold tracking-wider text-white transition-opacity duration-300 ${isScrolled ? 'opacity-100' : 'opacity-100'}`}>
                                Rajwada
                            </Link>
                        </div>

                        {/* RIGHT GROUP: Socials + Book Now */}
                        <div className="flex items-center gap-4 md:gap-8 z-50 shrink-0">
                            {/* Social Icons (Desktop only) */}
                            <div className="hidden md:flex items-center gap-5 text-white">
                                <a href="#" className="hover:text-luxury-gold transition-colors text-xs uppercase tracking-widest font-medium">FB</a>
                                <a href="#" className="hover:text-luxury-gold transition-colors text-xs uppercase tracking-widest font-medium">IG</a>
                                <a href="#" className="hover:text-luxury-gold transition-colors text-xs uppercase tracking-widest font-medium">PI</a>
                            </div>

                            {/* Book Now Button */}
                            <button className="border border-white/40 bg-transparent hover:bg-white hover:text-black text-white px-3 py-1.5 md:px-7 md:py-2.5 rounded-full text-[10px] md:text-xs uppercase tracking-widest transition-all duration-300 flex items-center gap-1.5 md:gap-3 group font-medium">
                                <span className="hidden sm:inline">Book Now</span>
                                <ArrowRight className="w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            <FullScreenMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
        </>
    );
}

function ArrowRight({ className }: { className?: string }) {
    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
    )
}
