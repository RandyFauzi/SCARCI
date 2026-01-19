import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import { images } from '../constants/images';

export default function Lifestyle() {
    return (
        <section className="bg-white">
            <div className="flex flex-col md:flex-row h-auto md:h-screen">

                {/* Text Section */}
                <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 order-2 md:order-1">
                    <div className="max-w-lg">
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-heading font-bold uppercase mb-6 text-brand-black"
                        >
                            Engineered for <br />
                            <span className="text-stroke-black text-transparent">Work & Play.</span>
                        </motion.h2>

                        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                            Premium materials that withstand the heat, designed for the streets.
                            Whether you're 200m underground or hitting the city lights, SCARCI keeps you ready.
                        </p>

                        <a href="#" className="inline-flex items-center text-brand-yellow uppercase tracking-widest font-bold hover:text-brand-black transition-colors group">
                            Read Our Story <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </a>
                    </div>
                </div>

                {/* Image Section */}
                <div className="w-full md:w-1/2 h-[50vh] md:h-full relative order-1 md:order-2">
                    <img
                        src={images.lifestyle.model}
                        alt="Lifestyle Model"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-white/10" />
                </div>

            </div>
        </section>
    );
}
