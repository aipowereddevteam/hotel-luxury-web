'use client';

export default function Footer() {
    return (
        <footer className="bg-secondary text-luxury-black py-20 border-t border-luxury-black/5">
            <div className="container-wrapper">
                <div className="grid md:grid-cols-4 gap-12 w-full">
                    
                    {/* Column 1: Brand */}
                    <div className="flex flex-col gap-6">
                        <h2 className="font-script text-4xl">Casa Angelina</h2>
                        <p className="font-sans text-xs uppercase tracking-widest text-text-secondary">
                            A Lifestyle Hotel
                        </p>
                    </div>

                    {/* Column 2: Address */}
                    <div className="flex flex-col gap-4 text-sm text-text-secondary">
                         <p>Via Capriglione, 147</p>
                         <p>84010 Praiano (SA)</p>
                         <p>Amalfi Coast - Italy</p>
                         <div className="pt-4">
                             <a href="tel:+390898131333" className="block hover:text-luxury-gold transition-colors">+39 089 813 1333</a>
                             <a href="mailto:info@casangelina.com" className="block hover:text-luxury-gold transition-colors">info@casangelina.com</a>
                         </div>
                    </div>

                    {/* Column 3: Links */}
                     <div className="flex flex-col gap-2 text-sm uppercase tracking-widest text-text-primary font-medium">
                         <a href="#" className="hover:text-luxury-gold transition-colors">Press</a>
                         <a href="#" className="hover:text-luxury-gold transition-colors">Careers</a>
                         <a href="#" className="hover:text-luxury-gold transition-colors">Policies</a>
                         <div className="flex gap-4 pt-4">
                            <a href="#" className="hover:text-luxury-gold font-serif italic text-lg capitalize">Fb</a>
                            <a href="#" className="hover:text-luxury-gold font-serif italic text-lg capitalize">In</a>
                            <a href="#" className="hover:text-luxury-gold font-serif italic text-lg capitalize">Li</a>
                         </div>
                     </div>

                    {/* Column 4: Newsletter */}
                    <div className="flex flex-col gap-6">
                         <h4 className="font-sans text-xs uppercase tracking-widest">Newsletter</h4>
                         <div className="border-b border-luxury-black/20 pb-2 flex justify-between items-center group">
                             <input 
                                type="email" 
                                placeholder="Email Address" 
                                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-text-secondary/50"
                             />
                             <button className="text-xs uppercase tracking-widest hover:text-luxury-gold transition-colors">
                                Subscribe
                             </button>
                         </div>
                    </div>

                </div>

                <div className="mt-20 pt-8 border-t border-luxury-black/5 flex justify-between items-center text-[10px] uppercase tracking-widest text-text-secondary w-full">
                     <p>© 2025 Casa Angelina</p>
                     <p>Made with ❤️</p>
                </div>
            </div>
        </footer>
    );
}
