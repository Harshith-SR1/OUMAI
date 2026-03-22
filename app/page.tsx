"use client";

import { useState, useEffect } from "react";
import { OUMAI_CONFIG } from "@/constants/config";
import AegisSentinel from "@/components/agents/AegisSentinel";
import AegisArchitect from "@/components/agents/AegisArchitect";
import AegisHarvest from "@/components/agents/AegisHarvest";
import AegisVitality from "@/components/agents/AegisVitality";
import Navbar from "@/components/Navbar";
import SystemActivity from "@/components/SystemActivity";
import { motion, AnimatePresence } from "framer-motion";
import {
    Shield,
    LayoutDashboard,
    Sprout,
    Activity,
    Bell,
    MapPin,
    Cloud,
    TrendingDown,
    Cpu,
    X,
    Paperclip,
    Mic,
    MoveRight,
    Search,
    ShieldAlert,
    AlertTriangle,
    Zap,
    Lock,
    Unlock
} from "lucide-react";
import {
    MultimodalInputSchema,
    preFlightCheck,
    detectEmergency,
    validateHandover
} from "@/lib/validation";
import ValidationOverlay from "@/components/ValidationOverlay";

const agents = [
    { id: 'sentinel', name: 'Aegis Sentinel', icon: Shield, color: 'from-blue-600 to-indigo-600' },
    { id: 'architect', name: 'Aegis Academy', icon: LayoutDashboard, color: 'from-cyan-600 to-blue-600' },
    { id: 'harvest', name: 'Aegis Harvest', icon: Sprout, color: 'from-emerald-600 to-green-600' },
    { id: 'vitality', name: 'Aegis Vitality', icon: Activity, color: 'from-rose-600 to-red-600' },
];

export default function Home() {
    const [activeAgent, setActiveAgent] = useState('sentinel');
    const [isRemediating, setIsRemediating] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showLogs, setShowLogs] = useState(false);
    const [logs, setLogs] = useState<{ id: number; text: string; time: string; type: 'info' | 'warn' | 'success' }[]>([
        { id: 1, text: "System Initialized: Aegis OS v2.4", time: "19:27", type: 'info' },
        { id: 2, text: "Sentinel: 4 Phishing attempts neutralized this session", time: "19:28", type: 'success' },
    ]);
    const [stressAssessment, setStressAssessment] = useState<number | null>(null);
    const [isListening, setIsListening] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [commandText, setCommandText] = useState("");
    const [isValidating, setIsValidating] = useState(false);
    const [validationError, setValidationError] = useState<string | null>(null);
    const [emergencyMode, setEmergencyMode] = useState(false);
    const [privacyMode, setPrivacyMode] = useState(false);

    const handleScamDetected = (data: any) => {
        const validation = validateHandover(data, ['score', 'threats']);
        if (!validation.valid) {
            setLogs(prev => [{ id: Date.now(), text: `INTEGRITY ERROR: ${validation.error}`, time: "GUARD", type: 'warn' }, ...prev]);
            return;
        }

        setIsRemediating(true);
        setActiveAgent('architect');
        const newLog = {
            id: Date.now(),
            text: `Sentinel: High-risk phishing (${data.score}/100) detected. Routing to Architect for remediation.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'warn' as const
        };
        setLogs(prev => [newLog, ...prev]);
    };

    const handleStressDetected = (score: number) => {
        setStressAssessment(score);
        const newLog = {
            id: Date.now(),
            text: `Vitality: Stress score ${score} detected. Architect roadmap optimized for wellness.`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: 'info' as const
        };
        setLogs(prev => [newLog, ...prev]);
    };

    const processMultimodalInput = async (type: 'voice' | 'file' | 'text', data?: any) => {
        setValidationError(null);
        setIsValidating(true);

        const sessionID = "AEGIS-SES-" + Math.random().toString(36).substring(7).toUpperCase();
        const timestamp = new Date().toISOString();

        // 1. EMERGENCY OVERRIDE (Hard-Coded Validator)
        const inputText = type === 'text' ? data : (type === 'voice' ? "Simulated voice input" : "");
        if (detectEmergency(inputText)) {
            setEmergencyMode(true);
            setActiveAgent('vitality');
            setIsValidating(false);
            setLogs(prev => [{ id: Date.now(), text: "!!! EMERGENCY OVERRIDE: CRITICAL KEYWORDS DETECTED. BYPASSING AI.", time: "CRITICAL", type: 'warn' }, ...prev]);
            return;
        }

        // 2. THE "INTENT GATE" (Injection Check)
        const gateResult = preFlightCheck(inputText);
        if (!gateResult.safe) {
            setValidationError(gateResult.reason || "Security breach detected.");
            setIsValidating(false);
            setLogs(prev => [{ id: Date.now(), text: `SECURITY ALERT: ${gateResult.reason}`, time: "ALARM", type: 'warn' }, ...prev]);
            return;
        }

        // 3. SCHEMA VALIDATION (Zod)
        try {
            MultimodalInputSchema.parse({
                text: inputText || "Multimodal Data Transfer",
                file: type === 'file' ? data : undefined,
                metadata: { timestamp, sessionID }
            });
        } catch (err: any) {
            const msg = err.errors?.[0]?.message || "Aegis Security Guardrail: Invalid Request Data";
            setValidationError(msg);
            setIsValidating(false);
            return;
        }

        // 4. PROCESSING (Simulated Neural Extraction)
        setIsProcessing(true);
        setIsValidating(false);
        setUploadedFile(type === 'file' ? data : null);

        await new Promise(r => setTimeout(r, 2200));

        if (type === 'file') {
            const fileName = data?.name.toLowerCase();
            const fileType = data?.type;

            if (fileName.endsWith('.pdf')) {
                setActiveAgent('architect');
                setLogs(prev => [{ id: Date.now(), text: `Ingestor: [PDF] ${data.name} analyzed. Intent: Resume/Syllabus.`, time: "SECURE", type: 'success' }, ...prev]);
            } else if (fileType.startsWith('image/')) {
                if (fileName.includes('crop') || fileName.includes('leaf') || fileName.includes('plant')) {
                    setActiveAgent('harvest');
                    setLogs(prev => [{ id: Date.now(), text: `Ingestor: [IMAGE] ${data.name} analyzed. Intent: Crop Diagnostic.`, time: "SECURE", type: 'success' }, ...prev]);
                } else {
                    setActiveAgent('sentinel');
                    setLogs(prev => [{ id: Date.now(), text: `Ingestor: [IMAGE] ${data.name} analyzed. Intent: ID Verification/Face Scan.`, time: "SECURE", type: 'success' }, ...prev]);
                }
            }
        } else {
            const logText = type === 'voice' ? "Ingestor: [VOICE] 'Analyze my career path' extracted. Routing to Academy." : `Ingestor: [TEXT] '${inputText}' processed.`;
            setLogs(prev => [{ id: Date.now(), text: logText, time: "SECURE", type: 'info' }, ...prev]);
            if (inputText.toLowerCase().includes('resume') || inputText.toLowerCase().includes('career')) setActiveAgent('architect');
            if (inputText.toLowerCase().includes('scam') || inputText.toLowerCase().includes('threat')) setActiveAgent('sentinel');
        }

        setIsProcessing(false);
    };

    return (
        <main className="min-h-screen bg-[#020617] text-white relative overflow-hidden pb-32 flex flex-col">
            <style>{`
                .scrollbar-hide::-webkit-scrollbar { display: none; }
                .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>

            {/* CRT & NEURAL BACKGROUND */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.05] z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1e293b_0%,transparent_80%)] opacity-30"></div>
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>
            </div>

            {/* NEURAL PROCESSING & VALIDATION OVERLAY */}
            <ValidationOverlay
                isProcessing={isProcessing}
                isValidating={isValidating}
                validationError={validationError}
                onClearError={() => setValidationError(null)}
            />

            {/* TOP OS NAVIGATION */}
            <nav className="border-b border-gray-800/50 bg-black/60 backdrop-blur-3xl sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setActiveAgent('sentinel')}>
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-500">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-black tracking-tighter leading-none">AEGIS <span className="text-indigo-400 uppercase">OS</span></span>
                            <span className="text-[8px] font-black text-gray-500 uppercase tracking-widest mt-1">Universal Resiliency Core</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setPrivacyMode(!privacyMode)}
                            className={`p-2.5 rounded-xl transition-all relative group flex items-center gap-2 border ${privacyMode ? 'bg-purple-600/20 border-purple-500/50 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'bg-gray-800/40 border-white/5 text-gray-500 hover:text-white'}`}
                        >
                            {privacyMode ? <Lock className="w-5 h-5" /> : <Unlock className="w-5 h-5" />}
                            <span className="text-[10px] font-black uppercase tracking-widest hidden md:block">{privacyMode ? 'Privacy On' : 'Privacy Off'}</span>
                        </button>
                        <button
                            onClick={() => setShowLogs(!showLogs)}
                            className={`p-2.5 rounded-xl transition-all relative group ${showLogs ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'bg-gray-800/40 text-gray-500 hover:text-white border border-white/5'}`}
                        >
                            <Bell className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617] animate-pulse"></span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* CONTEXT BAR */}
            <div className="bg-black/40 border-b border-gray-800/30 py-2.5 px-6">
                <div className="max-w-7xl mx-auto flex items-center gap-10 overflow-x-auto no-scrollbar">
                    <div className="flex items-center gap-2 whitespace-nowrap group">
                        <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-cyan-400 transition-colors">📍 Bengaluru HQ</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                        <Cloud className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">🌦 28°C Optimal</span>
                    </div>
                    <div className="flex items-center gap-2 whitespace-nowrap">
                        <TrendingDown className="w-3.5 h-3.5 text-red-500" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">📉 Nifty 50: 22,041.50 <span className="text-red-500/50">(-0.21%)</span></span>
                    </div>
                    <div className="ml-auto flex items-center gap-3">
                        <div className={`flex items-center gap-3 px-4 py-1.5 rounded-full border transition-all duration-500 ${privacyMode ? 'bg-purple-500/10 border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.2)]' : 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)]'}`}>
                            <div className={`w-2 h-2 rounded-full animate-pulse transition-all duration-500 ${privacyMode ? 'bg-purple-500 shadow-[0_0_10px_#a855f7]' : 'bg-emerald-500 shadow-[0_0_10px_#10b981]'}`}></div>
                            <span className={`text-[9px] font-black uppercase tracking-widest transition-all duration-500 ${privacyMode ? 'text-purple-400' : 'text-emerald-500'}`}>
                                {privacyMode ? 'Local-Only Mode' : 'Neural Sync Stable'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 flex overflow-hidden">
                <SystemActivity />

                <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-12 scrollbar-hide">
                    <div className="max-w-7xl mx-auto py-6">
                        <div className="flex flex-wrap gap-3 mb-12 justify-center">
                            {agents.map((agent) => {
                                const Icon = agent.icon;
                                const isActive = activeAgent === agent.id;
                                return (
                                    <button
                                        key={agent.id}
                                        onClick={() => { setActiveAgent(agent.id); setIsRemediating(false); }}
                                        className={`px-8 py-4 rounded-[2rem] border-2 transition-all duration-500 flex items-center gap-3 group relative overflow-hidden ${isActive
                                            ? 'bg-white/10 border-indigo-500 shadow-[0_20px_40px_rgba(99,102,241,0.2)] ring-1 ring-white/10'
                                            : 'bg-gray-900/40 border-gray-800 hover:border-gray-600 text-gray-500 hover:text-gray-300'
                                            }`}
                                    >
                                        {isActive && <motion.div layoutId="tab-active" className="absolute inset-0 bg-white/5 z-0" />}
                                        <Icon className={`w-5 h-5 relative z-10 transition-transform group-hover:scale-110 ${isActive ? 'text-indigo-400' : 'text-current opacity-60'}`} />
                                        <span className={`text-xs font-black uppercase tracking-[0.2em] relative z-10 ${isActive ? 'text-white' : ''}`}>{agent.name}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <motion.div
                            key={activeAgent}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                        >
                            {activeAgent === 'sentinel' && <AegisSentinel onScamDetected={(data) => handleScamDetected(data)} uploadedFile={uploadedFile} />}
                            {activeAgent === 'architect' && <AegisArchitect scamRemedy={isRemediating} clearRemedy={() => setIsRemediating(false)} stressAssessment={stressAssessment} uploadedFile={uploadedFile} />}
                            {activeAgent === 'harvest' && <AegisHarvest uploadedFile={uploadedFile} />}
                            {activeAgent === 'vitality' && <AegisVitality onStressAssessment={handleStressDetected} emergencyTrigger={emergencyMode} clearEmergency={() => setEmergencyMode(false)} />}
                        </motion.div>
                    </div>
                </div>
            </div>


            {/* GHOST SYSTEM LOGS */}
            <AnimatePresence>
                {showLogs && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/40 z-[60] backdrop-blur-md" onClick={() => setShowLogs(false)}
                        ></motion.div>
                        <motion.div
                            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-80 md:w-96 bg-black/90 backdrop-blur-3xl border-l border-white/5 z-[70] shadow-2xl flex flex-col"
                        >
                            <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
                                <h3 className="font-black text-sm uppercase tracking-[0.2em] flex items-center gap-3 text-white">
                                    <Cpu className="w-5 h-5 text-indigo-400 animate-pulse" /> System Logs
                                </h3>
                                <button onClick={() => setShowLogs(false)} className="p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-xl transition-all"><X className="w-5 h-5" /></button>
                            </div>
                            <div className="flex-1 p-6 space-y-4 overflow-y-auto custom-scrollbar">
                                {logs.map(log => (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                        key={log.id}
                                        className={`p-4 rounded-2xl border transition-all hover:bg-white/5 ${log.type === 'warn' ? 'bg-red-950/20 border-red-500/30 text-red-200' :
                                            log.type === 'success' ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-200' :
                                                'bg-gray-800/20 border-gray-700/50 text-gray-400'
                                            }`}>
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-[10px] font-black opacity-40 uppercase tracking-widest font-mono">[{log.time}]</span>
                                            <span className={`w-2 h-2 rounded-full shadow-lg ${log.type === 'warn' ? 'bg-red-500 animate-pulse' : log.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`}></span>
                                        </div>
                                        <p className="text-[11px] font-medium leading-relaxed font-mono">{log.text}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </main>
    );
}
