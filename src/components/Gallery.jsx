import React from 'react';
import { motion } from 'framer-motion';

import { images } from '../constants/images';

const topMiners = [
    { id: 1, image: images.gallery.topMiners[0].image, title: 'Start of Shift', badge: 'SITE ESSENTIAL' },
    { id: 2, image: images.gallery.topMiners[1].image, title: 'Miners', badge: "MINER'S CHOICE" },
    { id: 3, image: images.gallery.topMiners[2].image, title: 'Out Of Site', badge: 'BEST SELLER' },
];



export default function Gallery() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">

                {/* Top Selling Miners Section */}
                <div className="mb-24">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase mb-12 text-center">
                        Top Selling <span className="text-brand-yellow">Miners</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {topMiners.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="group relative aspect-[3/4] overflow-hidden"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {item.badge && (
                                    <div className="absolute top-4 left-4 bg-brand-yellow text-brand-black px-3 py-1 font-bold text-xs uppercase tracking-widest z-10 shadow-md">
                                        {item.badge}
                                    </div>
                                )}
                                <div className="absolute bottom-0 left-0 p-6">
                                    <h3 className="text-white font-heading text-2xl uppercase font-bold drop-shadow-md">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Masonry / Grid Gallery */}
                <div>
                    <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase mb-12 text-center">
                        The <span className="text-brand-yellow">Gallery</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        {images.gallery.grid.map((src, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                                className={`relative overflow-hidden ${index === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'}`}
                            >
                                <img src={src} alt="Gallery" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            </motion.div>
                        ))}
                    </div>

                    {/* New Split Layout (No. 4 Replacement) */}
                    <div className="w-full flex flex-col gap-4">
                        {/* Top Wide Image */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            className="w-full aspect-[21/9] overflow-hidden relative group"
                        >
                            <img
                                src={images.gallery.split.main}
                                alt="Main Feature"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>

                        {/* Bottom 3 Images */}
                        <div className="grid grid-cols-3 gap-4">
                            {[images.gallery.split.sub1, images.gallery.split.sub2, images.gallery.split.sub3].map((src, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                                    viewport={{ once: true }}
                                    className="aspect-square overflow-hidden relative group"
                                >
                                    <img
                                        src={src}
                                        alt={`Detail ${idx + 1}`}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
