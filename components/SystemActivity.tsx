"use client";

import { useEffect, useState, useRef } from "react";
import { Terminal, Cpu, Database, ShieldCheck, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const MOCK_ACTIONS = [
    { text: "Sentinel intercepted 1 malicious script", icon: <ShieldCheck className="w-3 h-3 text-red-500" /> },
    { text: "Architect syncing with LinkedIn API", icon: <Cpu className="w-3 h-3 text-blue-500" /> },
    { text: "Vitality monitoring PHQ-2 metrics", icon: <Zap className="w-3 h-3 text-purple-500" /> },
    { text: "Harvest updated Kolar Mandi prices", icon: <Database className="w-3 h-3 text-green-500" /> },
    { text: "Neural Link: Biometric sync stable", icon: <Zap className="w-3 h-3 text-cyan-500" /> },
    { text: "System Audit: No anomalies detected", icon: <ShieldCheck className="w-3 h-3 text-emerald-500" /> },
    { text: "Architect: CV parsing completed", icon: <Cpu className="w-3 h-3 text-indigo-500" /> }
];

export default function SystemActivity() {
    const [logs, setLogs] = useState<{ id: number, time: string, text: string, icon: any }[]>([]);
    const logContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initial logs
        const initial = MOCK_ACTIONS.slice(0, 3).map((a, i) => ({
            id: Date.now() + i,
            time: new Date().toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit' }),
            ...a
        }));
        setLogs(initial);

        const interval = setInterval(() => {
            const randomAction = MOCK_ACTIONS[Math.floor(Math.random() * MOCK_ACTIONS.length)];
            const newLog = {
                id: Date.now(),
                time: new Date().toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit' }),
                ...randomAction
            };
            setLogs(prev => [...prev.slice(-15), newLog]);
        }, 5000 + Math.random() * 10000); // 5-15 seconds

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="w-64 border-r border-white/5 bg-black/40 backdrop-blur-3xl flex flex-col h-full hidden lg:flex">
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-500" />
                    <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">System Activity</h3>
                </div>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/20"></div>
                </div>
            </div>

            <div
                ref={logContainerRef}
                className="flex-1 overflow-y-auto p-4 space-y-3 font-mono text-[10px] scrollbar-hide"
            >
                <AnimatePresence mode="popLayout">
                    {logs.map((log) => (
                        <motion.div
                            key={log.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-start gap-3 border-l border-white/5 pl-2 py-1 hover:bg-white/5 transition-colors group"
                        >
                            <span className="text-gray-600 font-bold shrink-0">{log.time}</span>
                            <div className="flex-1 flex gap-2">
                                <span className="mt-0.5 opacity-50 group-hover:opacity-100 transition-opacity">{log.icon}</span>
                                <span className="text-gray-400 group-hover:text-emerald-400 transition-colors leading-normal">{log.text}</span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <div className="p-4 border-t border-white/5">
                <div className="flex items-center justify-between opacity-50">
                    <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500">Node: AG-01</span>
                    <span className="text-[9px] font-black uppercase tracking-widest text-gray-500">Autonomous Active</span>
                </div>
            </div>
        </div>
    );
}
