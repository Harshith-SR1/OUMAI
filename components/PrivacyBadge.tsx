"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { useState } from "react";

export default function PrivacyBadge() {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div className="relative">
            <motion.div
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md cursor-help group transition-all hover:bg-white/10 hover:border-indigo-500/50"
            >
                <div className="relative">
                    <Shield className="w-3 h-3 text-indigo-400 group-hover:text-cyan-400 transition-colors" />
                    <div className="absolute inset-0 bg-indigo-500 rounded-full blur-[4px] opacity-30 group-hover:opacity-60 transition-opacity"></div>
                </div>
                <span className="text-[9px] font-black uppercase tracking-wider text-gray-400 group-hover:text-white transition-colors">Privacy Secured</span>
            </motion.div>

            {/* TOOLTIP */}
            {isHovered && (
                <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full right-0 mt-2 w-64 p-3 bg-black/90 backdrop-blur-2xl border border-white/10 rounded-xl z-[100] shadow-2xl pointer-events-none"
                >
                    <div className="flex gap-2 items-start">
                        <div className="p-1.5 bg-indigo-500/10 rounded-lg">
                            <Shield className="w-4 h-4 text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Edge-Inference Active</p>
                            <p className="text-[10px] font-medium leading-relaxed text-gray-400">
                                Data processed locally via <span className="text-white font-bold">WebGPU</span>. Zero-Cloud storage for personal metrics.
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
