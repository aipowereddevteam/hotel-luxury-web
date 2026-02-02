'use client';

import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="bg-luxury-black text-white py-20">
            <div className="container-wrapper">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Column 1: Hotel Info */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h3 className="font-serif text-3xl mb-6 tracking-wider">Heritage Haven</h3>
                        <p className="text-white/70 leading-relaxed text-sm mb-6">
                            A sanctuary where India's rich heritage meets modern luxury, offering
                            an unforgettable experience rooted in tradition and warm hospitality.
                        </p>
                        <div className="text-sm text-white/70">
                            <p>Palace Road, Heritage District</p>
                            <p>Udaipur, Rajasthan 313001</p>
                            <p>India</p>
                        </div>
                    </motion.div>

                    {/* Column 2: Quick Links */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="font-sans uppercase tracking-widest text-sm mb-6 text-luxury-gold">
                            Explore
                        </h4>
                        <ul className="space-y-3">
                            {['Rooms & Suites', 'Dining', 'Experiences', 'Wellness', 'Gallery', 'Contact'].map((link) => (
                                <li key={link}>
                                    <motion.a
                                        href="#"
                                        whileHover={{ x: 5 }}
                                        className="text-white/70 hover:text-white transition-colors text-sm"
                                    >
                                        {link}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Column 3: Contact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="font-sans uppercase tracking-widest text-sm mb-6 text-luxury-gold">
                            Contact
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <a href="tel:+912942345678" className="text-white/70 hover:text-white transition-colors">
                                    +91 294 234 5678
                                </a>
                            </li>
                            <li>
                                <a href="mailto:reservations@heritagehaven.in" className="text-white/70 hover:text-white transition-colors">
                                    reservations@heritagehaven.in
                                </a>
                            </li>
                            <li className="pt-4">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-luxury-gold text-luxury-black px-6 py-2 uppercase tracking-widest text-xs font-semibold"
                                >
                                    Book Now
                                </motion.button>
                            </li>
                        </ul>
                    </motion.div>

                    {/* Column 4: Newsletter */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        viewport={{ once: true }}
                    >
                        <h4 className="font-sans uppercase tracking-widest text-sm mb-6 text-luxury-gold">
                            Stay Connected
                        </h4>
                        <p className="text-white/70 text-sm mb-4">
                            Subscribe for exclusive offers and updates
                        </p>
                        <div className="mb-6">
                            <input
                                type="email"
                                placeholder="Your email"
                                className="w-full bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-luxury-gold transition-colors"
                            />
                            <motion.button
                                whileHover={{ backgroundColor: '#D4AF37' }}
                                className="w-full bg-white text-luxury-black px-4 py-3 mt-2 uppercase tracking-widest text-xs font-semibold hover:bg-luxury-gold transition-colors"
                            >
                                Subscribe
                            </motion.button>
                        </div>

                        {/* Social Icons */}
                        <div className="flex gap-4">
                            {['facebook', 'instagram', 'twitter'].map((social) => (
                                <motion.a
                                    key={social}
                                    href="#"
                                    whileHover={{ scale: 1.2, color: '#D4AF37' }}
                                    className="w-10 h-10 border border-white/30 flex items-center justify-center text-white/70 hover:border-luxury-gold transition-colors"
                                >
                                    <span className="text-xs uppercase">{social[0]}</span>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50"
                >
                    <p>© 2026 Heritage Haven India. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
