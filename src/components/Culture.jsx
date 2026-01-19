import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Culture() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Parallax effect for text or background elements if we added them
    const yText = useTransform(scrollYProgress, [0, 1], [100, -100]);

    return (
        <section ref={ref} className="py-24 bg-brand-grey relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-end justify-between gap-12">

                    <motion.div style={{ y: yText }} className="md:w-1/2">
                        <motion.h2
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-heading font-bold uppercase leading-none mb-6 text-brand-black"
                        >
                            Born in the <br />
                            <span className="text-brand-yellow">Danger Zone.</span>
                        </motion.h2>
                        <div className="h-1 w-24 bg-brand-black/20 mb-8" />
                    </motion.div>

                    <div className="md:w-1/2">
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-gray-600 text-lg leading-relaxed mb-6"
                        >
                            SCARCI isn't just a brand; it's a badge of honor. We represent the unspoken brotherhood of the pit—the dust, the heat, and the grind.
                        </motion.p>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="text-brand-black text-xl font-medium"
                        >
                            "More than just apparel. We represent the hard work and hustle of the mining site."
                        </motion.p>
                    </div>

                </div>
            </div>
        </section >
    );
}
