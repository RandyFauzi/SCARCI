import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { MapPin, MessageCircle, Mail, Send, Loader2, CheckCircle2 } from 'lucide-react';

export default function Contact() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [result, setResult] = useState("");

    const onSubmit = async (data) => {
        setIsSubmitting(true);
        setResult("");

        // Add Web3Forms Access Key
        const formData = {
            ...data,
            access_key: "ee25dab8-59a6-4c55-b055-ddd1fbca52b3"
        };

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify(formData),
            });

            const json = await response.json();

            if (json.success) {
                setIsSuccess(true);
                setResult(json.message);
            } else {
                setResult(json.message || "Something went wrong!");
            }
        } catch (error) {
            console.error(error);
            setResult("Failed to send message. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-[#f8f9fa] overflow-hidden flex items-center justify-center font-sans selection:bg-brand-yellow selection:text-black py-20 px-4">

            {/* 1. Subtle 3D Background Effect (Clean Tech Grid) */}
            <div className="absolute inset-0 perspective-[1000px] overflow-hidden pointer-events-none">
                <motion.div
                    initial={{ rotateX: 60, opacity: 0 }}
                    animate={{ opacity: 0.4 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-x-[-20%] top-[-20%] h-[150%] w-[150%] origin-center"
                    style={{ transformStyle: 'preserve-3d' }}
                >
                    <motion.div
                        animate={{ rotateZ: 360 }}
                        transition={{ repeat: Infinity, duration: 120, ease: "linear" }}
                        className="w-full h-full"
                        style={{
                            backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)',
                            backgroundSize: '40px 40px',
                            transform: 'rotateX(60deg)',
                        }}
                    />
                </motion.div>
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-gray-200 rounded-full"
                        style={{
                            width: Math.random() * 100 + 20,
                            height: Math.random() * 100 + 20,
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: 0.3
                        }}
                        animate={{
                            y: [0, -50, 0],
                            x: [0, 20, 0],
                        }}
                        transition={{
                            duration: Math.random() * 10 + 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            {/* 2. Main Container (Glass Card) */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-6xl bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row"
            >
                {/* Left Column (Info) */}
                <div className="md:w-5/12 p-8 md:p-12 flex flex-col justify-between bg-white/50 relative">
                    <div>
                        <div className="w-12 h-1 bg-brand-yellow mb-8" />
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-4">GET IN TOUCH</h2>
                        <p className="text-gray-600 mb-10 leading-relaxed font-light">
                            Hubungi kami untuk kerjasama Koperasi, Pre-Order Batch, atau pertanyaan umum seputar SCARCI.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                                    <MapPin className="w-6 h-6 text-brand-yellow" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">Office</h4>
                                    <p className="text-gray-500 text-sm">Banjarmasin, Kalimantan Selatan, Indonesia.</p>
                                </div>
                            </div>
                            <a href="https://wa.me/6282154051833" target="_blank" className="flex items-start gap-4 group cursor-pointer">
                                <div className="p-3 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                                    <MessageCircle className="w-6 h-6 text-brand-yellow" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">WhatsApp</h4>
                                    <p className="text-gray-500 text-sm group-hover:text-brand-yellow transition-colors">+62 821-5405-1833 (Official)</p>
                                </div>
                            </a>
                            <div className="flex items-start gap-4 group">
                                <div className="p-3 bg-white rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                                    <Mail className="w-6 h-6 text-brand-yellow" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 uppercase text-sm mb-1">Email</h4>
                                    <p className="text-gray-500 text-sm">hdmvisualstudio@gmail.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column (Form or Success) */}
                <div className="md:w-7/12 p-8 md:p-12 bg-white relative">
                    <AnimatePresence mode='wait'>
                        {!isSuccess ? (
                            <motion.form
                                key="form"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                onSubmit={handleSubmit(onSubmit)}
                                className="space-y-6"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Your Name <span className="text-red-500">*</span></label>
                                        <input
                                            {...register("name", { required: true })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow outline-none transition-all rounded-lg text-gray-900"
                                            placeholder="John Doe"
                                        />
                                        {errors.name && <span className="text-red-500 text-xs">Name is required</span>}
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Your Email <span className="text-red-500">*</span></label>
                                        <input
                                            {...register("email", { required: true })}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow outline-none transition-all rounded-lg text-gray-900"
                                            placeholder="john@example.com"
                                        />
                                        {errors.email && <span className="text-red-500 text-xs">Email is required</span>}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Message <span className="text-red-500">*</span></label>
                                    <textarea
                                        {...register("message", { required: true })}
                                        rows="5"
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow outline-none transition-all rounded-lg text-gray-900 resize-none"
                                        placeholder="Tulis pesan Anda untuk SCARCI..."
                                    ></textarea>
                                    {errors.message && <span className="text-red-500 text-xs">Message is required</span>}
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={isSubmitting}
                                    type="submit"
                                    className="w-full bg-brand-yellow text-black font-bold uppercase py-4 rounded-lg tracking-widest hover:bg-[#E5C200] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5" />
                                            Kirim Pesan
                                        </>
                                    )}
                                </motion.button>
                                {result && !isSuccess && <p className="text-red-500 text-sm text-center mt-2">{result}</p>}
                            </motion.form>
                        ) : (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center p-8"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                    className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6"
                                >
                                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                                </motion.div>
                                <h3 className="text-3xl font-heading font-bold text-gray-900 mb-4">Pesan Terkirim!</h3>
                                <p className="text-gray-600 mb-8 max-w-sm">
                                    Terima kasih telah menghubungi SCARCI. Tim kami akan segera membalas via Email atau WhatsApp.
                                </p>
                                <button
                                    onClick={() => { setIsSuccess(false); setResult(""); }}
                                    className="text-sm font-bold text-gray-400 hover:text-brand-yellow uppercase tracking-widest transition-colors"
                                >
                                    Kirim Pesan Lain
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}
