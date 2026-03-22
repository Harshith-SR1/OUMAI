"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Book, X, ExternalLink } from "lucide-react";
import { useState } from "react";
import sources from "@/constants/sources.json";

type SourceKey = keyof typeof sources;

export default function SourceCitation({ sourceKey }: { sourceKey: SourceKey }) {
    const [showVault, setShowVault] = useState(false);
    const source = sources[sourceKey];

    if (!source) return null;

    return (
        <div className="mt-3 relative">
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    setShowVault(true);
                }}
                className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-black uppercase tracking-widest text-gray-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all group"
            >
                <Book className="w-3 h-3 group-hover:scale-110 transition-transform" />
                <span>Source Citation: {source.title.split(' ')[0]}...</span>
            </button>

            <AnimatePresence>
                {showVault && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowVault(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] cursor-pointer"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            className="absolute bottom-full left-0 mb-4 w-72 md:w-80 bg-black/95 backdrop-blur-3xl border border-white/10 rounded-2xl p-5 z-[120] shadow-2xl"
                        >
                            <div className="flex justify-between items-start mb-4 border-b border-white/5 pb-3">
                                <div className="p-2 bg-indigo-500/10 rounded-xl">
                                    <Book className="w-5 h-5 text-indigo-400" />
                                </div>
                                <button
                                    onClick={() => setShowVault(false)}
                                    className="p-1 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-3">
                                <div>
                                    <h4 className="text-xs font-black text-white uppercase tracking-widest leading-tight">{source.title}</h4>
                                    <p className="text-[10px] text-gray-500 font-bold uppercase mt-1">{source.author} ({source.year})</p>
                                </div>

                                <div className="bg-white/5 border border-white/5 p-3 rounded-lg">
                                    <span className="text-[8px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Found in 'The Vault'</span>
                                    <p className="text-[10px] text-gray-300 leading-relaxed italic">
                                        "...{source.snippet}..."
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 pt-2 text-[9px] font-black uppercase text-indigo-500 tracking-[0.2em] opacity-40">
                                    <ExternalLink className="w-3 h-3" />
                                    <span>Verified Local Retrieval</span>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
