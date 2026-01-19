import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils'; // I will create this utility

export default function Button({
    children,
    variant = 'primary',
    className,
    icon: Icon,
    ...props
}) {
    const baseStyles = "inline-flex items-center justify-center px-8 py-3 font-heading font-medium tracking-wide uppercase transition-all duration-300 clip-path-slant";

    const variants = {
        primary: "bg-brand-yellow text-brand-black hover:bg-black hover:text-white",
        outline: "border-2 border-brand-black text-brand-black hover:bg-black hover:text-white",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`${baseStyles} ${variants[variant]} ${className || ''}`}
            {...props}
        >
            {Icon && <Icon className="w-5 h-5 mr-2" />}
            {children}
        </motion.button>
    );
}
