import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView, useSpring } from 'framer-motion';
import { ShieldCheck, Users, TrendingUp, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar'; // Ensure Navbar is visible if not in layout

// --- Animation Variants ---
const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const letterContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.03, delayChildren: 0.2 }
    }
};

const letterAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

// --- Helper Components ---

// Animated Counter
function Counter({ from, to, label }) {
    const nodeRef = useRef();
    const isInView = useInView(nodeRef, { once: true, margin: "-100px" });
    const [displayValue, setDisplayValue] = useState(from);

    useEffect(() => {
        if (isInView) {
            let start = from;
            const end = parseInt(to.replace(/\D/g, '')) || 0; // Extract number
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Ease out quart
                const ease = 1 - Math.pow(1 - progress, 4);

                const current = Math.floor(start + (end - start) * ease);

                // Re-add strings if needed, simple approach for now, assuming pure numbers + suffix in parent
                setDisplayValue(current);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    setDisplayValue(end); // Ensure final value
                }
            };
            requestAnimationFrame(animate);
        }
    }, [isInView, from, to]);

    // Handle suffixes like "+" or "%" separately in render
    const suffix = to.replace(/[0-9]/g, '');

    return (
        <div ref={nodeRef} className="text-center">
            <h3 className="text-4xl md:text-6xl font-heading font-bold text-brand-yellow mb-2">
                {displayValue}{suffix}
            </h3>
            <p className="text-white uppercase tracking-widest text-sm">{label}</p>
        </div>
    );
}

// Staggered Title
const AnimatedTitle = ({ text, className }) => {
    return (
        <motion.h1
            className={`flex flex-wrap justify-center font-heading font-bold uppercase leading-tight ${className}`}
            variants={letterContainer}
            initial="hidden"
            animate="visible"
        >
            {text.split(" ").map((word, i) => (
                <div key={i} className="flex overflow-hidden pb-2 mr-4"> {/* overflow-hidden for reveal up effect */}
                    {word.split("").map((char, j) => (
                        <motion.span key={j} variants={letterAnimation}>
                            {char}
                        </motion.span>
                    ))}
                </div>
            ))}
        </motion.h1>
    );
};

export default function CompanyProfile() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start start", "end start"]
    });

    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <div ref={targetRef} className="bg-[#1a1a1a] min-h-screen text-white font-sans selection:bg-brand-yellow selection:text-black overflow-hidden relative">

            {/* 1. Hero Section (Immersive & Bold) */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ y: heroY, opacity: heroOpacity }}
                    className="absolute inset-0 z-0"
                >
                    <div className="w-full h-full bg-[url('/images/hero-cp.jpg')] bg-cover bg-center grayscale opacity-40 scale-110" />
                    {/* Metal Texture Overlay */}
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-50 mix-blend-overlay" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/40 to-black/60" />
                </motion.div>

                <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center">
                    <AnimatedTitle
                        text="MITRA TERPERCAYA KOMUNITAS TAMBANG INDONESIA."
                        className="text-5xl md:text-7xl mb-6 text-brand-yellow drop-shadow-2xl"
                    />

                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100px" }}
                        transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                        className="h-1 bg-brand-yellow mb-8 shadow-[0_0_15px_rgba(234,179,8,0.6)]"
                    />

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="text-xl md:text-2xl text-gray-200 font-light max-w-3xl mx-auto tracking-wide"
                    >
                        Menghadirkan standar baru dalam apparel pertambangan. <br className="hidden md:block" />
                        <span className="text-white font-medium">ONSITE OR OFFSITE</span>
                    </motion.h2>
                </div>
            </section>

            {/* 2. The Vision (Brand Philosophy) */}
            <section className="py-24 bg-[#1a1a1a] relative">
                {/* Decorative Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row items-center gap-16">
                        <motion.div
                            variants={fadeInUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="md:w-1/2"
                        >
                            <h3 className="text-4xl md:text-5xl font-heading font-bold uppercase mb-4 leading-none text-white">
                                WEAR YOUR <span className="text-brand-yellow inline-block">HARD WORK.</span>
                            </h3>
                            <h4 className="text-xl md:text-2xl font-bold text-gray-400 mb-8 tracking-[0.2em] uppercase border-l-4 border-brand-yellow pl-4">
                                Pride of the Miner
                            </h4>
                            <p className="text-gray-300 text-lg leading-relaxed text-justify">
                                Menjadi pekerja tambang bukan hanya soal profesi, tapi soal <strong className="text-brand-yellow">mentalitas dan ketangguhan</strong>. SCARCI hadir untuk menyuarakan rasa bangga tersebut. Kami merancang apparel streetwear yang membawa semangat kerja keras Anda keluar dari lubang tambang. Sebuah simbol identitas yang bisa Anda kenakan dengan kepala tegak—baik saat santai di area camp (on-site) maupun saat menikmati waktu luang bersama keluarga (off-site).
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="md:w-1/2 relative h-[600px] w-full group"
                        >
                            <div className="absolute inset-0 border-2 border-brand-yellow/20 translate-x-4 translate-y-4 rounded-lg group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500" />
                            <img
                                src="/images/miner-jacket.png"
                                alt="Confident SCARCI Model"
                                className="w-full h-full object-cover rounded-lg grayscale group-hover:grayscale-0 transition-all duration-700 relative z-10 shadow-2xl"
                            />
                            <div className="absolute bottom-6 right-6 z-20 bg-black/80 backdrop-blur px-6 py-2 border-l-4 border-brand-yellow">
                                <p className="text-brand-yellow font-heading uppercase text-sm tracking-widest">Est. Kalimantan, ID</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 3. Why Partner With Us (Value Proposition Grid) */}
            <section className="py-32 bg-[#1d1d1d] relative">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase text-white mb-4">
                            MENGAPA MEMILIH <span className="text-brand-yellow">SCARCI?</span>
                        </h2>
                        <div className="w-24 h-1 bg-brand-yellow mx-auto" />
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {/* Card 1 */}
                        <motion.div variants={fadeInUp} className="group p-8 bg-[#252525] border border-gray-800 hover:border-brand-yellow transition-all duration-500 rounded-xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(234,179,8,0.1)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-brand-yellow/5 rounded-bl-full -mr-10 -mt-10 group-hover:bg-brand-yellow/20 transition-colors" />
                            <ShieldCheck className="w-12 h-12 text-brand-yellow mb-6 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-heading font-bold uppercase mb-4 text-white group-hover:text-brand-yellow transition-colors">Quality Driven</h3>
                            <p className="text-gray-400 group-hover:text-gray-200 transition-colors">
                                Material terpilih yang tahan lama, nyaman dipakai di iklim tropis site, dengan finishing detail standar distro premium.
                            </p>
                        </motion.div>

                        {/* Card 2 */}
                        <motion.div variants={fadeInUp} className="group p-8 bg-[#252525] border border-gray-800 hover:border-brand-yellow transition-all duration-500 rounded-xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(234,179,8,0.1)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-brand-yellow/5 rounded-bl-full -mr-10 -mt-10 group-hover:bg-brand-yellow/20 transition-colors" />
                            <Users className="w-12 h-12 text-brand-yellow mb-6 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-heading font-bold uppercase mb-4 text-white group-hover:text-brand-yellow transition-colors">Community Base</h3>
                            <p className="text-gray-400 group-hover:text-gray-200 transition-colors">
                                Brand yang tumbuh dari akar rumput. Desain kami divalidasi langsung oleh selera pekerja tambang.
                            </p>
                        </motion.div>

                        {/* Card 3 (Proven Market Traction) */}
                        <motion.div variants={fadeInUp} className="group p-8 bg-[#252525] border border-brand-yellow/30 hover:border-brand-yellow transition-all duration-500 rounded-xl hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(234,179,8,0.2)] relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-20 h-20 bg-brand-yellow/10 rounded-bl-full -mr-10 -mt-10 group-hover:bg-brand-yellow/30 transition-colors" />
                            <TrendingUp className="w-12 h-12 text-brand-yellow mb-6 group-hover:scale-110 transition-transform duration-300" />
                            <h3 className="text-2xl font-heading font-bold uppercase mb-4 text-white group-hover:text-brand-yellow transition-colors">Proven Market Traction</h3>
                            <p className="text-gray-400 group-hover:text-gray-200 transition-colors">
                                Produk dengan permintaan tinggi. Terbukti telah terjual lebih dari <span className="text-brand-yellow font-bold">1000+ pcs</span> kepada pekerja tambang dalam 1 tahun operasional. Kami Mengandalkan Kreatifitas dan Emotional pekerja tambang.
                            </p>
                        </motion.div>

                    </motion.div>
                </div>
            </section>

            {/* 4. Our Track Record (Social Proof & Stats) */}
            <section className="py-24 bg-[#151515] relative border-y border-gray-900">
                <div className="container mx-auto px-4 mb-12 text-center">
                    <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase text-white mb-2">
                        DIPERCAYA OLEH <span className="text-brand-yellow">KOMUNITAS SITE</span>
                    </h2>
                </div>

                {/* Marquee (Auto-Scroll) */}
                <div className="flex gap-6 overflow-hidden relative py-8 bg-black/20">
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                        className="flex gap-6 min-w-max px-4"
                    >
                        {[1, 2, 3, 4, 1, 2, 3, 4].map((num, idx) => (
                            <div key={idx} className="w-[350px] h-[250px] rounded-lg overflow-hidden relative group border border-gray-800 hover:border-brand-yellow transition-colors cursor-pointer">
                                <img src={`https://placehold.co/400x300/222/FFF?text=Community+${num}`} alt="Community" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-4 left-4">
                                    <p className="text-brand-yellow font-heading uppercase text-sm">Site Project {num}</p>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Stats Counters */}
                <div className="container mx-auto px-4 mt-20">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                        <Counter from={0} to="1000+" label="PCS TERJUAL" />
                        <Counter from={0} to="8+" label="BATCH PO SUKSES" />
                        <Counter from={0} to="100%" label="Fast Delivery" />
                        <Counter from={0} to="100%" label="SATISFACTION RATE" />
                    </div>
                </div>
            </section>

            {/* 5. Partnership CTA (Final Push) */}
            <section className="py-32 relative overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-[url('/images/hero-cp.jpg')] bg-cover bg-fixed bg-center blur-[2px]" />
                    <div className="absolute inset-0 bg-brand-yellow/90 mix-blend-multiply" /> {/* Yellow Tint */}
                    <div className="absolute inset-0 bg-black/40" />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-heading font-bold uppercase mb-4 leading-tight text-white drop-shadow-md">
                            SIAP BEKERJASAMA DENGAN<br /><span className="text-black bg-brand-yellow px-2">SCARCI</span>?
                        </h2>
                        <p className="text-xl text-gray-200 mb-10 font-bold tracking-wide">
                            KOLABORASI TANPA BATAS
                        </p>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/6282154051833"
                            target="_blank"
                            className="inline-flex items-center gap-3 bg-brand-black text-white px-10 py-5 text-xl font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(0,0,0,0.5)] border border-white/20"
                        >
                            Hubungi Kami di WHATAPPS.
                            <ArrowRight className="w-6 h-6" />
                        </motion.a>
                    </motion.div>
                </div>
            </section>

        </div>
    );
}
