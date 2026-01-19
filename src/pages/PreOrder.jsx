import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Send, Instagram, ArrowRight } from 'lucide-react';

export default function PreOrder() {
    return (
        <div className="relative h-screen w-full bg-black overflow-hidden flex items-center justify-center font-sans selection:bg-brand-red selection:text-white">

            {/* 1. Animated Background (Infinite Marquee) */}
            <div className="absolute inset-0 flex flex-col justify-center items-center opacity-20 pointer-events-none select-none overflow-hidden">
                <motion.div
                    className="whitespace-nowrap flex flex-nowrap"
                    style={{ rotate: -5, scale: 1.1 }}
                >
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 15, ease: "linear", repeat: Infinity }}
                        className="flex whitespace-nowrap"
                    >
                        {/* Repeating Text Block */}
                        {[...Array(4)].map((_, i) => (
                            <span key={i} className="text-[10rem] md:text-[15rem] leading-none font-black text-transparent stroke-text uppercase mr-12 text-white/50" style={{ WebkitTextStroke: "2px rgba(255,255,255,0.2)" }}>
                                COMING SOON — BATCH 9 LOADING — PREPARE FOR DROP —&nbsp;
                            </span>
                        ))}
                    </motion.div>
                </motion.div>
                <motion.div
                    className="whitespace-nowrap flex flex-nowrap mt-4"
                    style={{ rotate: -5, scale: 1.1 }}
                >
                    <motion.div
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                        className="flex whitespace-nowrap"
                    >
                        {[...Array(4)].map((_, i) => (
                            <span key={i} className="text-[10rem] md:text-[15rem] leading-none font-black text-white/10 uppercase mr-12">
                                LIMITED ACCESS — JOIN THE CULT — SCARCI WEAR.D —&nbsp;
                            </span>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Overlay for depth */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/80 pointer-events-none" />

            {/* 2. Main Content Card (Glassmorphism) */}
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="relative z-10 w-full max-w-lg p-1 mx-4 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]"
            >
                <div className="bg-black/80 rounded-xl p-8 md:p-12 text-center border border-white/5 relative overflow-hidden">
                    {/* Glow Effect */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-red-600/30 blur-[60px] rounded-full" />

                    <motion.div
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative z-10 flex justify-center mb-6"
                    >
                        <div className="bg-red-600/20 p-4 rounded-full border border-red-500/50">
                            <Lock className="w-8 h-8 text-red-500" />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="relative z-10 text-3xl md:text-5xl font-heading font-bold text-white uppercase mb-4 leading-tight"
                    >
                        PRE-ORDER <br /> <span className="text-red-500">BATCH 8 CLOSED</span>
                    </motion.h1>

                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="relative z-10 text-gray-400 text-lg mb-8"
                    >
                        Kuota penuh! Jangan sampai ketinggalan di Batch 9. Dapatkan akses promo lebih awal dan info terupdate langsung di komunitas kami.
                    </motion.p>

                    {/* 3. CTA Buttons */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="relative z-10 flex flex-col gap-4"
                    >
                        <a
                            href="https://t.me/scarciweardcommunity"
                            target="_blank"
                            className="group flex items-center justify-center gap-2 w-full py-4 bg-[#229ED9] hover:bg-[#1c8ec7] text-white font-bold uppercase tracking-wider rounded-lg transition-all shadow-[0_0_15px_rgba(34,158,217,0.4)] hover:shadow-[0_0_25px_rgba(34,158,217,0.6)]"
                        >
                            <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                            Join SCARCI Community
                        </a>

                        <a
                            href="https://www.instagram.com/scarciwear.d/"
                            target="_blank"
                            className="group flex items-center justify-center gap-2 w-full py-4 bg-transparent border border-white/20 hover:border-white text-white font-bold uppercase tracking-wider rounded-lg transition-all hover:bg-white/5"
                        >
                            <Instagram className="w-5 h-5" />
                            Follow @scarciwear.d
                        </a>
                    </motion.div>
                </div>
            </motion.div>

            {/* Footer Text */}
            <div className="absolute bottom-8 left-0 right-0 text-center text-gray-500 text-xs tracking-[0.2em] font-bold z-10">
                SCARCI WEAR.D — INDUSTRIAL LUXURY
            </div>
        </div>
    );
}
