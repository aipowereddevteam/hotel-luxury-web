'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

interface MenuItemProps {
  title: string;
  href: string;
  index: number;
}

export default function MenuItem({ title, href, index }: MenuItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ delay: 0.1 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={href} className="block group py-2">
        <div className="flex items-center justify-between">
          <span className={`font-serif text-4xl md:text-6xl font-light tracking-wide transition-colors duration-300 ${isHovered ? 'text-luxury-gold italic' : 'text-primary'}`}>
            {title}
          </span>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowRight className="w-8 h-8 text-luxury-gold" />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}
