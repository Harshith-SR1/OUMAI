"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Shield, ShieldAlert, Activity, X } from "lucide-react";

interface ValidationOverlayProps {
    isValidating: boolean;
    validationError: string | null;
    isProcessing: boolean;
    onClearError: () => void;
}

export default function ValidationOverlay({
    isValidating,
    validationError,
    isProcessing,
    onClearError
}: ValidationOverlayProps) {
    return (
        <>
            {/* NEURAL PROCESSING OVERLAY */}
            <AnimatePresence>
                {isProcessing && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-[20px] border-white/5"
                    >
                        <div className="text-center">
                            <div className="relative w-40 h-40 mx-auto mb-8">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-t-4 border-b-4 border-cyan-500 rounded-full opacity-40 shadow-[0_0_30px_#06b6d4]"
                                ></motion.div>
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-4 border-r-2 border-l-2 border-indigo-500 rounded-full opacity-60 shadow-[0_0_20px_#4f46e5]"
                                ></motion.div>
                                <Activity className="absolute inset-0 m-auto w-12 h-12 text-cyan-400 animate-pulse" />
                            </div>
                            <h2 className="text-3xl font-black tracking-[0.5em] uppercase text-cyan-400 drop-shadow-[0_0_15px_#22d3ee] mb-4">Neural Extraction</h2>
                            <div className="flex items-center justify-center gap-2">
                                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                            </div>
                            <p className="text-[10px] font-mono text-gray-500 mt-6 uppercase tracking-[0.3em]">Cross-referencing multimodal data matrices...</p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* INTEGRITY CHECK / ERROR FEEDBACK */}
            <div className="absolute inset-0 flex items-center px-6 pointer-events-none z-10">
                <AnimatePresence mode="wait">
                    {isValidating && (
                        <motion.div
                            key="validating"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex items-center bg-black/60 backdrop-blur-sm p-4 rounded-full border border-cyan-500/30 w-full animate-pulse"
                        >
                            <Shield className="w-4 h-4 text-cyan-500 mr-2" />
                            <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Integrity Check in Progress...</span>
                        </motion.div>
                    )}

                    {validationError && (
                        <motion.div
                            key="error"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center text-red-400 gap-2 bg-black/60 backdrop-blur-sm p-4 rounded-full border border-red-500/30 w-full pointer-events-auto"
                        >
                            <ShieldAlert className="w-4 h-4 shrink-0" />
                            <span className="text-[10px] font-black uppercase tracking-wider line-clamp-1">Aegis Security Guardrail: {validationError}</span>
                            <button
                                onClick={onClearError}
                                className="ml-auto p-1 text-gray-500 hover:text-white hover:bg-white/10 rounded-full transition-all"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </>
    );
}
