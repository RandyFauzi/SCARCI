import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './ui/Button';

import { images } from '../constants/images';

export default function Hero() {
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
    const heroImages = Array.isArray(images.hero.background) ? images.hero.background : [images.hero.background];

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
        }, 7000);
        return () => clearInterval(interval);
    }, [heroImages.length]);

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image Carousel */}
            <div className="absolute inset-0 z-0">
                <AnimatePresence>
                    <motion.img
                        key={currentImageIndex}
                        src={heroImages[currentImageIndex]}
                        alt="Hero Background"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5 }}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent z-10" />
            </div>

            <div className="container mx-auto px-4 z-10 relative text-left">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 className="text-brand-yellow uppercase tracking-[0.2em] mb-4 text-sm md:text-base font-bold">
                        Established 2025 • Indonesia
                    </h2>
                    <h1 className="text-5xl md:text-7xl lg:text-9xl font-heading font-bold text-brand-black mb-6 uppercase leading-none tracking-tighter">
                        MINERS DNA,<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-black to-gray-500">FARM AURA+++</span>
                    </h1>
                    <p className="text-gray-600 text-lg md:text-xl mb-10 leading-relaxed font-light max-w-xl">
                        The First Mining Streetwear in Indonesia. Wear your pride from the pit to the street.
                        Engineered for the hustle.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-start gap-4">
                        <Button variant="primary" className="w-full md:w-auto">
                            Shop Batch 6
                        </Button>
                        <Button variant="outline" className="w-full md:w-auto">
                            View Lookbook
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-brand-yellow to-transparent" />
            </motion.div>
        </section>
    );
}
