'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';

const rooms = [
    {
        id: 1,
        title: 'Maharaja Heritage Suite',
        description: 'Regal splendor with handcrafted furnishings and Rajasthani aesthetics',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2574&auto=format&fit=crop', // Authentic Bedroom
        size: '650 SQFT',
        bed: 'KING BED',
        feature: 'PRIVATE COURTYARD',
        price: 'From ₹45,000'
    },
    {
        id: 2,
        title: 'Mughal Garden Suite',
        description: 'Inspired by Mughal architecture with intricate jaali work and garden views',
        image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=2574&auto=format&fit=crop', // Luxury Suite
        size: '500 SQFT',
        bed: 'QUEEN BED',
        feature: 'GARDEN TERRACE',
        price: 'From ₹32,000'
    },
    {
        id: 3,
        title: 'Royal Lakefront Villa',
        description: 'Ultimate luxury with private plunge pool and lake vistas',
        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=2574&auto=format&fit=crop', // Bedroom with view
        size: '900 SQFT',
        bed: 'KING BED',
        feature: 'PRIVATE POOL',
        price: 'From ₹65,000'
    }
];

const HolographicCard = ({ room }: { room: any }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative h-[550px] w-full rounded-xl bg-gradient-to-br from-white/10 to-transparent p-px shadow-xl backdrop-blur-sm group perspective-1000"
        >
            {/* Holographic Border/Glow Gradient */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0" />
            
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-luxury-black shadow-2xl preserve-3d">
                {/* Image Layer - Pushed back slightly */}
                <div className="absolute inset-0 z-0 h-[60%] overflow-hidden">
                    <Image
                        src={room.image}
                        alt={room.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                     <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-luxury-black" />
                </div>

                {/* Content Layer */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 z-20 pointer-events-none">
                     <div className="transform translate-z-10 group-hover:translate-z-20 transition-transform duration-500 pointer-events-auto">
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="border-l-2 border-luxury-gold pl-4 mb-4"
                        >
                            <h3 className="font-serif text-3xl text-white mb-2 leading-tight">{room.title}</h3>
                            <p className="font-sans text-xs text-gray-400 line-clamp-2">{room.description}</p>
                        </motion.div>

                        {/* Features Grid */}
                        <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-6 text-[10px] tracking-widest text-luxury-gold uppercase opacity-80 group-hover:opacity-100 transition-all duration-500">
                             <div className="flex items-center gap-2">
                                 <span className="w-1 h-1 bg-luxury-gold rounded-full" />
                                 {room.size}
                             </div>
                             <div className="flex items-center gap-2">
                                 <span className="w-1 h-1 bg-luxury-gold rounded-full" />
                                 {room.bed}
                             </div>
                             <div className="flex items-center gap-2 col-span-2">
                                 <span className="w-1 h-1 bg-luxury-gold rounded-full" />
                                 {room.feature}
                             </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
                            <span className="font-serif text-xl text-white">{room.price}</span>
                            <button className="text-xs uppercase tracking-widest text-white group-hover:text-luxury-gold transition-colors flex items-center gap-2">
                                View Details <span>→</span>
                            </button>
                        </div>
                    </div>
                </div>

                 {/* Holographic Shine lines */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-40 pointer-events-none z-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.4)_50%,transparent_75%,transparent_100%)] bg-[length:250%_250%] animate-shine transition-all duration-700 mix-blend-overlay" />
            </div>
        </motion.div>
    );
};

export default function RoomsShowcase() {
    const headerRef = useRef(null);

    return (
        <section className="relative min-h-screen bg-luxury-black py-20 overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-luxury-gold/5 blur-[120px] rounded-full pointer-events-none" />
             <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-luxury-gold/5 blur-[100px] rounded-full pointer-events-none" />

             <div className="container-wrapper mx-auto px-4 relative z-10">
                  <div ref={headerRef} className="mb-16 md:mb-24 text-center">
                      <span className="block text-xs md:text-sm uppercase tracking-[0.3em] text-luxury-gold mb-4">
                          Royal Accommodations
                      </span>
                      <h2 className="font-serif text-5xl md:text-7xl text-white mb-6">
                          Suites & Villas
                      </h2>
                      <p className="font-sans text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
                          Experience the grandeur of a bygone era. Each suite is a masterpiece of heritage design, offering modern comforts amidst royal splendor.
                      </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-2000">
                      {rooms.map((room) => (
                          <HolographicCard key={room.id} room={room} />
                      ))}
                  </div>
             </div>
        </section>
    );
}
