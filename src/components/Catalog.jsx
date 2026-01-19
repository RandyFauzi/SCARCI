import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../constants/images';

export default function Catalog() {
    return (
        <section className="bg-white py-12 md:py-24">
            <div className="container mx-auto px-4">

                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase text-brand-black">
                        SCARCI <span className="text-brand-yellow">COLLECTION</span>
                    </h2>
                    <a href="#" className="hidden md:block text-sm uppercase tracking-widest border-b border-brand-yellow pb-1 hover:text-brand-yellow transition-colors text-brand-black">
                        All Products
                    </a>
                </div>

                {/* Dynamic Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-auto md:h-[600px]">

                    {/* Column 1: Detail Shot + Text Block */}
                    <div className="md:col-span-1 flex flex-col gap-4 h-full">
                        <div className="h-1/2 relative overflow-hidden group">
                            <img
                                src={images.catalog.detail}
                                alt="Detail Shot"
                                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                            />
                        </div>
                        <div className="h-1/2 bg-brand-yellow p-6 flex flex-col justify-center relative overflow-hidden">
                            <motion.h3
                                initial={{ x: -50, opacity: 0 }}
                                whileInView={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.6 }}
                                className="text-4xl md:text-5xl font-heading font-bold uppercase text-black italic leading-none"
                            >
                                ULTRA<br />
                                HEAVY<br />
                                DUTY
                            </motion.h3>
                            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-black/80">
                                Engineered for the Pit
                            </p>
                        </div>
                    </div>

                    {/* Column 2: Center Hero Portion */}
                    <div className="md:col-span-1 h-full relative overflow-hidden group">
                        <img
                            src={images.catalog.portrait}
                            alt="Main Portrait"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {/* Overlay Text */}
                        <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                            <h3 className="text-white font-heading text-2xl uppercase tracking-widest">
                                Batch 06
                            </h3>
                        </div>
                    </div>


                    {/* Column 3: Right Action Shot (Spans 2 cols for impact) */}
                    <div className="md:col-span-2 h-full relative overflow-hidden group bg-black">
                        <img
                            src={images.catalog.action}
                            alt="Action Shot"
                            className="w-full h-full object-cover opacity-90 transition-opacity duration-500 group-hover:opacity-100"
                        />

                        {/* Angled Overlay Graphic (CSS Simulation) */}
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-yellow/90 transform skew-x-12 translate-x-full group-hover:translate-x-1/2 transition-transform duration-700 ease-out flex items-center justify-center">
                            <div className="transform -skew-x-12 p-8">
                                <h2 className="text-5xl font-heading font-bold uppercase text-black leading-none mb-2">
                                    FAST<br />IS NOT<br />ENOUGH.
                                </h2>
                                <p className="text-black font-medium tracking-wider">
                                    #SCARCIUNDERGROUND
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}
