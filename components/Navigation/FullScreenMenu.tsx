'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Facebook, Instagram, Linkedin } from 'lucide-react';
import MenuItem from './MenuItem';
import Link from 'next/link';

interface FullScreenMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { title: 'The Hotel', href: '/hotel' },
  { title: 'Suites & Rooms', href: '/suites' },
  { title: 'Dining', href: '/dining' },
  { title: 'Wellness', href: '/wellness' },
  { title: 'Experiences', href: '/experiences' },
  { title: 'Gallery', href: '/gallery' },
];

const secondaryLinks = [
  { title: 'Press', href: '/press' },
  { title: 'Policies', href: '/policies' },
  { title: 'FAQ', href: '/faq' },
  { title: 'Contacts', href: '/contacts' },
  { title: 'Careers', href: '/careers' },
];

export default function FullScreenMenu({ isOpen, onClose }: FullScreenMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[60] bg-luxury-black/95 text-white flex flex-col md:flex-row overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 md:top-10 md:right-10 z-70 p-2 hover:rotate-90 transition-transform duration-300"
            aria-label="Close Menu"
          >
            <X className="w-8 h-8 text-white" />
          </button>

          {/* Left Sidebar (Secondary Links & Info) */}
          <div className="w-full md:w-1/3 p-10 md:p-20 flex flex-col justify-between border-r border-white/10 relative">
            
            {/* Logo in Menu */}
             <div className="mb-10">
                <span className="font-script text-4xl text-white">Casa Angelina</span>
             </div>

            <div className="space-y-4 hidden md:block">
              {secondaryLinks.map((link) => (
                <Link 
                  key={link.title} 
                  href={link.href}
                  className="block text-sm uppercase tracking-widest hover:text-luxury-gold transition-colors text-white/70"
                >
                  {link.title}
                </Link>
              ))}
            </div>

            <div className="mt-10 md:mt-0">
               <h3 className="text-xs uppercase tracking-widest text-white/50 mb-4">Follow Us</h3>
               <div className="flex gap-4">
                  <Facebook className="w-5 h-5 hover:text-luxury-gold cursor-pointer transition-colors" />
                  <Instagram className="w-5 h-5 hover:text-luxury-gold cursor-pointer transition-colors" />
                  <Linkedin className="w-5 h-5 hover:text-luxury-gold cursor-pointer transition-colors" />
               </div>
            </div>
          </div>

          {/* Main Content (Primary Navigation) */}
          <div className="w-full md:w-2/3 p-10 md:p-20 flex flex-col justify-center">
            <div className="space-y-2">
              {menuItems.map((item, index) => (
                <MenuItem 
                  key={item.title} 
                  title={item.title} 
                  href={item.href} 
                  index={index} 
                />
              ))}
            </div>

            <div className="mt-12 md:hidden grid grid-cols-2 gap-4">
                 {secondaryLinks.map((link) => (
                <Link 
                  key={link.title} 
                  href={link.href}
                  className="block text-xs uppercase tracking-widest hover:text-luxury-gold transition-colors text-white/70"
                >
                  {link.title}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
