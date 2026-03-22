"use client";

import { useState } from "react";
import { Bot, User, ArrowRightLeft, ShieldAlert, BrainCircuit, CheckCircle2 } from "lucide-react";

type LogEntry = {
    id: number;
    role: "user" | "sentinel" | "architect";
    text: string;
};

export default function DemoWorkflow() {
    const [demoTriggered, setDemoTriggered] = useState(false);
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [toastMessage, setToastMessage] = useState<string | null>(null);

    const triggerDemo = () => {
        setDemoTriggered(true);
        setLogs([{ id: 1, role: "user", text: "I want to be an Agri-Tech developer but keep getting suspicious job emails." }]);

        // Sequence 1: Aegis Sentinel activates immediately
        setTimeout(() => {
            setLogs(prev => [...prev, { id: 2, role: "sentinel", text: "ANALYSIS: 'Suspicious job emails' detected. Heuristic scan confirms phishing patterns targeted at tech jobs globally. Threat neutralized. I will block these domains." }]);

            // Sequence 2: Toast Handover
            setTimeout(() => {
                setToastMessage("Cross-Agent Handover: Sentinel → Architect");

                // Sequence 3: Aegis Architect responds
                setTimeout(() => {
                    setToastMessage(null);
                    setLogs(prev => [...prev, { id: 3, role: "architect", text: "Received Sentinel report. While your inbox is securing, let's map out your Agri-Tech Developer roadmap. Current required skills: IoT Node architecture, Python Data Parsing for Edge AI, and AWS IoT Core. Generating your custom learning vector now." }]);
                }, 3000);

            }, 2500);

        }, 2000);
    };

    return (
        <div className="bg-dark border border-gray-700 p-8 rounded-2xl shadow-xl w-full max-w-4xl mx-auto relative overflow-hidden">

            {/* Handover Toast (Absolute positioning floating above) */}
            {toastMessage && (
                <div className="absolute top-4 right-4 z-50 animate-in slide-in-from-top fade-in duration-300">
                    <div className="bg-blue-900 border border-blue-500 p-3 rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.5)] flex items-center gap-3">
                        <ArrowRightLeft className="w-5 h-5 text-blue-300 animate-pulse" />
                        <span className="text-sm font-bold text-blue-100 tracking-wider">{toastMessage}</span>
                    </div>
                </div>
            )}

            <div className="text-center mb-8">
                <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-100 to-gray-500 tracking-widest uppercase mb-2">
                    Cross-Agent Workflow
                </h2>
                <p className="text-gray-400">Watch OUMAI orchestrate seamless handovers between specialized Aegis intelligence cores.</p>
            </div>

            {!demoTriggered ? (
                <div className="bg-panel border border-dashed border-gray-600 rounded-xl p-10 text-center flex flex-col items-center justify-center hover:border-blue-500 transition-colors cursor-pointer" onClick={triggerDemo}>
                    <Bot className="w-12 h-12 text-gray-400 mb-4" />
                    <p className="text-lg font-bold text-gray-200 mb-2">PROMPT:</p>
                    <div className="bg-black/50 text-blue-300 font-mono text-sm p-4 rounded-lg w-full max-w-lg mb-6 shadow-inner tracking-tight">
                        "I want to be an Agri-Tech developer but keep getting suspicious job emails."
                    </div>
                    <button className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-black tracking-widest uppercase rounded-xl transition-all shadow-[0_0_15px_rgba(37,99,235,0.5)] flex items-center gap-2">
                        Execute Demo <CheckCircle2 className="w-5 h-5" />
                    </button>
                </div>
            ) : (
                <div className="flex flex-col gap-6">
                    {logs.map((log) => (
                        <div key={log.id} className={`flex ${log.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-4 fade-in duration-500`}>
                            <div className={`max-w-[85%] rounded-2xl p-5 border shadow-lg ${log.role === 'user'
                                    ? 'bg-gray-800 border-gray-600 text-gray-100 rounded-br-none'
                                    : log.role === 'sentinel'
                                        ? 'bg-indigo-950/30 border-indigo-500/50 text-indigo-100 rounded-bl-none shadow-[0_0_20px_rgba(79,70,229,0.1)]'
                                        : 'bg-emerald-950/30 border-emerald-500/50 text-emerald-100 rounded-bl-none shadow-[0_0_20px_rgba(16,185,129,0.1)]'
                                }`}>
                                <div className="flex items-center gap-2 mb-2 font-bold uppercase tracking-widest text-[10px]">
                                    {log.role === 'user' && <><User className="w-4 h-4 text-gray-400" /> User Input</>}
                                    {log.role === 'sentinel' && <><ShieldAlert className="w-4 h-4 text-indigo-400" /> Aegis Sentinel [Secure Core]</>}
                                    {log.role === 'architect' && <><BrainCircuit className="w-4 h-4 text-emerald-400" /> Aegis Architect [Career Engine]</>}
                                </div>
                                <p className="leading-relaxed text-sm md:text-base">{log.text}</p>
                            </div>
                        </div>
                    ))}

                    {logs.length === 3 && (
                        <div className="text-center mt-8 animate-in fade-in duration-1000">
                            <button onClick={() => { setDemoTriggered(false); setLogs([]); }} className="px-6 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-full text-xs font-bold uppercase tracking-widest border border-gray-600 transition-colors">
                                Reset Demo
                            </button>
                        </div>
                    )}
                </div>
            )}

        </div>
    );
}
