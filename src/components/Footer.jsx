import React from 'react';
import { Instagram, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-brand-dark py-12 border-t border-brand-grey">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">

                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-heading font-bold text-white mb-2">
                            SCARCI<span className="text-brand-yellow">.</span>
                        </h2>
                        <p className="text-gray-500 text-sm">Mining Streetwear • Est. 2025</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="#" className="flex items-center text-gray-400 hover:text-brand-yellow transition-colors gap-2">
                            <Instagram className="w-5 h-5" />
                            <span className="text-sm font-medium">@scarciwear.d</span>
                        </a>
                        <a href="#" className="flex items-center text-gray-400 hover:text-brand-yellow transition-colors gap-2">
                            <Phone className="w-5 h-5" />
                            <span className="text-sm font-medium">0821-5405-1833</span>
                        </a>
                    </div>

                </div>

                <div className="mt-12 pt-8 border-t border-brand-grey/50 text-center text-gray-600 text-xs uppercase tracking-widest">
                    &copy; 2025 SCARCI. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}
