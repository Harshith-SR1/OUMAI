"use client";

import { useState, useEffect } from "react";
import { HeartPulse, ActivitySquare, AlertOctagon, PhoneCall, Stethoscope, ChevronRight, Brain, ShieldAlert, Pill, Sparkles, AlertTriangle } from "lucide-react";
import PrivacyBadge from "../PrivacyBadge";
import SourceCitation from "../SourceCitation";

type Message = { role: "user" | "vitality"; text: string; confidence?: number };

const EMERGENCY_KEYWORDS = ["chest pain", "difficulty breathing", "heart attack", "stroke", "severe bleeding", "unconscious"];

// Standard OTC Mock Database
const OTC_DATABASE: Record<string, string> = {
    "headache": "Paracetamol (500mg) - Take post meals.",
    "fever": "Ibuprofen (400mg) - Reduces inflammation and fever.",
    "cough": "Dextromethorphan syrup - Suppresses dry cough.",
    "allergies": "Cetirizine (10mg) - Non-drowsy antihistamine.",
    "stomach ache": "Antacid Liquid - Neutralizes stomach acid."
};

const WELLNESS_QUESTIONS = [
    "Over the last 2 weeks, how often have you felt down, depressed, or hopeless?",
    "How often have you had little interest or pleasure in doing things?",
    "Feeling nervous, anxious, or constantly on edge?",
    "Not being able to stop or control worrying?",
    "Trouble relaxing or resting your mind to fall asleep?"
];

export default function AegisVitality({
    onStressAssessment,
    emergencyTrigger = false,
    clearEmergency
}: {
    onStressAssessment?: (score: number) => void;
    emergencyTrigger?: boolean;
    clearEmergency?: () => void;
}) {
    const [activeTab, setActiveTab] = useState<'triage' | 'wellness'>('triage');

    // TRIAGE STATE
    const [inputVal, setInputVal] = useState("");
    const [chatLog, setChatLog] = useState<Message[]>([
        { role: "vitality", text: "Aegis Vitality online. Please describe your symptoms or state how you are feeling today.", confidence: 99 }
    ]);
    const [isEmergency, setIsEmergency] = useState(false);
    const [isTyping, setIsTyping] = useState(false);
    const [activeOTC, setActiveOTC] = useState<{ symptom: string, med: string }[]>([]);

    // WELLNESS QUIZ STATE
    const [quizStep, setQuizStep] = useState(-1);
    const [quizAnswers, setQuizAnswers] = useState<number[]>([]);

    // REAL-TIME BIOMETRICS
    const [heartRate, setHeartRate] = useState(72);
    const [oxygen, setOxygen] = useState(98);

    useEffect(() => {
        const interval = setInterval(() => {
            setHeartRate(prev => {
                const base = isEmergency ? 110 : 72;
                const jitter = Math.floor(Math.random() * 5) - 2;
                return Math.max(60, Math.min(180, prev + jitter + (isEmergency ? 1 : 0)));
            });
            setOxygen(prev => Math.max(92, Math.min(100, prev + (Math.random() > 0.8 ? (Math.random() > 0.5 ? 1 : -1) : 0))));
        }, 2000);
        return () => clearInterval(interval);
    }, [isEmergency]);

    useEffect(() => {
        if (emergencyTrigger) {
            setIsEmergency(true);
            setActiveTab('triage');
            setChatLog(prev => [
                ...prev,
                { role: "vitality", text: "SYSTEM OVERRIDE: High-risk medical keywords detected. Aegis Vitality is now in Emergency Lockdown mode.", confidence: 100 }
            ]);
        }
    }, [emergencyTrigger]);

    useEffect(() => {
        if (quizStep === WELLNESS_QUESTIONS.length && onStressAssessment) {
            const total = quizAnswers.reduce((a, b) => a + b, 0);
            const percentage = Math.round((total / 15) * 100);
            onStressAssessment(percentage);
        }
    }, [quizStep, quizAnswers, onStressAssessment]);


    const parseSymptomsForOTC = (text: string) => {
        const lowerText = text.toLowerCase();
        const newOTC: { symptom: string, med: string }[] = [];
        Object.keys(OTC_DATABASE).forEach(symptom => {
            if (lowerText.includes(symptom) && !activeOTC.find(o => o.symptom === symptom)) {
                newOTC.push({ symptom, med: OTC_DATABASE[symptom] });
            }
        });
        if (newOTC.length > 0) {
            setActiveOTC(prev => [...prev, ...newOTC]);
        }
    };

    const processTriage = async (newHistory: Message[]) => {
        const lastMsg = newHistory[newHistory.length - 1].text.toLowerCase();
        const isCritical = EMERGENCY_KEYWORDS.some(kw => lastMsg.includes(kw));

        // Parse for sidebar immediately
        parseSymptomsForOTC(lastMsg);

        if (isCritical) {
            setIsEmergency(true);
            setChatLog(prev => [...prev, { role: "vitality", text: "CRITICAL SYMPTOMS DETECTED. Stopping triage matrix. Immediate medical attention required.", confidence: 100 }]);
            return;
        }

        setIsTyping(true);
        try {
            const response = await fetch('/api/vitality', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ messageHistory: newHistory }),
            });

            if (!response.ok) throw new Error("API Failed");
            const data = await response.json();

            // Simulate dynamic confidence scoring. Lower confidence if input is vague.
            const simulatedConfidence = lastMsg.length < 10 ? Math.floor(Math.random() * (75 - 45 + 1) + 45) : Math.floor(Math.random() * (98 - 85 + 1) + 85);

            if (data.isCritical) {
                setIsEmergency(true);
                setChatLog(prev => [...prev, { role: "vitality", text: data.response, confidence: 100 }]);
            } else {
                setChatLog(prev => [...prev, { role: "vitality", text: data.response, confidence: simulatedConfidence }]);
            }
        } catch (error) {
            console.error(error);

            // NEW: LOCAL FALLBACK LOGIC
            // Instead of just saying "unstable", check if we detected a symptom locally first
            const detectedOTC = Object.keys(OTC_DATABASE).find(s => lastMsg.includes(s));
            let fallbackText = "My connection to the diagnostic backend is unstable. I cannot accurately assess your condition.";
            let confidence = 42;

            if (detectedOTC) {
                fallbackText = `Backend connectivity is limited, but my local heuristic engine has detected potential symptoms related to '${detectedOTC}'. I've updated your Smart Med-List with appropriate over-the-counter relief. Please describe any other symptoms.`;
                confidence = 65; // Slightly higher confidence since we have a match
            }

            setChatLog(prev => [...prev, { role: "vitality", text: fallbackText, confidence: confidence }]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleSend = () => {
        if (!inputVal) return;
        const msg = inputVal;
        const updatedHistory: Message[] = [...chatLog, { role: "user", text: msg }];
        setChatLog(updatedHistory);
        setInputVal("");
        processTriage(updatedHistory);
    };

    // WELLNESS LOGIC
    const handleQuizAnswer = (score: number) => {
        const newAnswers = [...quizAnswers, score];
        setQuizAnswers(newAnswers);
        setQuizStep(quizStep + 1);
    };

    const calculateWellness = () => {
        const total = quizAnswers.reduce((a, b) => a + b, 0);
        // Score out of 15 (5 questions * 3 max)
        const percentage = Math.round((total / 15) * 100);

        let profile = { type: "", color: "", tips: [] as string[] };
        if (percentage < 30) {
            profile = {
                type: "Optimal Baseline", color: "text-emerald-400",
                tips: ["Maintain 8 hours sleep cycle", "Continue 30m daily sunlight exposure", "Hydrate consistently"]
            };
        } else if (percentage < 60) {
            profile = {
                type: "Elevated Cortisol / Moderate Stress", color: "text-amber-400",
                tips: ["Digital Detox for 2 hours before bed", "Practice Box Breathing (4-4-4-4) mid-day", "Schedule one 'Zero-Work' block today"]
            };
        } else {
            profile = {
                type: "Clinical Burnout Risk", color: "text-rose-500",
                tips: ["Immediate priority shift needed", "Consider scheduling formal therapy session", "Delegate tasks and enforce hard 6 PM work stop"]
            };
        }

        return { total, percentage, profile };
    };

    return (
        <div className={`transition-all duration-700 ease-in-out border p-4 md:p-6 rounded-2xl text-white w-full max-w-6xl mx-auto min-h-[600px] flex flex-col ${isEmergency ? 'bg-red-950 border-red-500 shadow-[0_0_50px_rgba(239,68,68,0.4)] animate-in zoom-in-95' : 'bg-dark border-rose-500/30 shadow-[0_0_40px_rgba(225,29,72,0.15)]'
            }`}>
            <div className="absolute top-6 right-6 z-20">
                <PrivacyBadge />
            </div>

            {/* HEADER */}
            <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b pb-4 ${isEmergency ? 'border-red-500/50' : 'border-rose-500/20'}`}>
                <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${isEmergency ? 'bg-red-600 animate-pulse text-white' : 'bg-rose-500/20 text-rose-500'}`}>
                        {isEmergency ? <AlertOctagon className="w-8 h-8" /> : <HeartPulse className="w-8 h-8" />}
                    </div>
                    <div>
                        <h2 className={`text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r ${isEmergency ? 'from-white to-red-200' : 'from-rose-500 to-pink-400'}`}>
                            AEGIS VITALITY
                        </h2>
                        <p className={`text-sm tracking-widest uppercase font-bold ${isEmergency ? 'text-red-300' : 'text-rose-600'}`}>
                            {isEmergency ? 'EMERGENCY OVERRIDE ENGAGED' : 'Holistic Diagnostic & Triage Core'}
                        </p>
                    </div>
                </div>

                {/* INTERNAL TABS */}
                {!isEmergency && (
                    <div className="flex p-1 bg-black/50 border border-gray-700/50 rounded-xl">
                        <button onClick={() => setActiveTab('triage')} className={`px-4 py-2 text-sm font-bold uppercase rounded-lg transition-all ${activeTab === 'triage' ? 'bg-rose-600/20 text-rose-400 border border-rose-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
                            <Stethoscope className="w-4 h-4 inline mr-2 mb-0.5" /> Triage Chat
                        </button>
                        <button onClick={() => setActiveTab('wellness')} className={`px-4 py-2 text-sm font-bold uppercase rounded-lg transition-all ${activeTab === 'wellness' ? 'bg-violet-600/20 text-violet-400 border border-violet-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
                            <Brain className="w-4 h-4 inline mr-2 mb-0.5" /> Mental Wellness
                        </button>
                    </div>
                )}
            </div>

            <div className="flex-1">
                {/* ================= DIAGNOSTIC TRIAGE TAB ================= */}
                {activeTab === 'triage' && (
                    <div className="flex flex-col lg:flex-row gap-6 h-full">
                        {/* Main Chat Area */}
                        <div className={`flex-1 rounded-xl border flex flex-col h-[500px] ${isEmergency ? 'bg-red-900/50 border-red-500/50 shadow-[0_0_20px_inset_rgba(239,68,68,0.2)]' : 'bg-panel border-gray-700/50'
                            }`}>
                            <div className="flex-1 p-4 overflow-y-auto space-y-4">
                                {chatLog.map((chat, idx) => (
                                    <div key={idx} className={`flex flex-col ${chat.role === 'user' ? 'items-end' : 'items-start'}`}>
                                        <div className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed ${chat.role === 'user' ? 'bg-gray-800 text-white border border-gray-700' :
                                            isEmergency ? 'bg-red-600/20 border border-red-500/50 text-red-100 font-bold' :
                                                'bg-rose-500/10 border border-rose-500/30 text-rose-50'
                                            }`}>
                                            <div className="flex items-center justify-between mb-1 opacity-70 border-b border-gray-600/30 pb-1 gap-4">
                                                <div className="flex items-center gap-2">
                                                    {chat.role === 'vitality' ? <Stethoscope className="w-3 h-3" /> : <ActivitySquare className="w-3 h-3" />}
                                                    <span className="text-[10px] uppercase font-bold tracking-wider">{chat.role === 'user' ? 'You' : 'Vitality AI'}</span>
                                                </div>

                                                {/* CONFIDENCE SCORE BADGE */}
                                                {chat.role === 'vitality' && chat.confidence !== undefined && (
                                                    <div className={`flex items-center gap-1 text-[10px] font-black tracking-widest px-1.5 py-0.5 rounded ${chat.confidence > 80 ? 'bg-emerald-500/20 text-emerald-400' :
                                                        chat.confidence > 50 ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-500'
                                                        }`}>
                                                        CONFIDENCE: {chat.confidence}% {chat.confidence < 60 && <AlertTriangle className="w-3 h-3 inline" />}
                                                    </div>
                                                )}
                                            </div>
                                            <p>{chat.text}</p>
                                            {chat.role === 'vitality' && !isEmergency && (
                                                <SourceCitation sourceKey="vitality_triage" />
                                            )}
                                        </div>

                                        {/* LOW CONFIDENCE FALLBACK (EMERGENCY 108 TRIGGER) */}
                                        {chat.role === 'vitality' && chat.confidence !== undefined && chat.confidence < 60 && !isEmergency && (
                                            <div className="mt-2 ml-4 animate-in slide-in-from-top-2 p-3 bg-red-950/40 border border-red-500/40 rounded-lg max-w-[80%] flex items-center gap-3">
                                                <div className="p-2 bg-red-600/20 text-red-500 rounded-full"><PhoneCall className="w-4 h-4" /></div>
                                                <div>
                                                    <p className="text-xs text-red-200 font-bold">Uncertain Pattern Detected.</p>
                                                    <p className="text-[10px] text-red-300">If you feel severely unwell, do not rely on AI triage. Contact Bangalore Emergency (108) immediately.</p>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))}

                                {isTyping && (
                                    <div className="flex justify-start">
                                        <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl px-4 py-3 text-sm text-rose-100 italic animate-pulse">
                                            Processing clinical matrices...
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className={`p-4 border-t flex gap-3 ${isEmergency ? 'border-red-500/50 bg-red-950 p-6' : 'border-gray-700/50'}`}>
                                <input
                                    type="text" value={inputVal} onChange={(e) => setInputVal(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} disabled={isEmergency || isTyping}
                                    placeholder={isEmergency ? "CRITICAL LOCKDOWN ENGAGED" : "Describe symptoms (e.g., headache, chest pain...)"}
                                    className={`flex-1 rounded-xl px-4 py-3 focus:outline-none transition-colors ${isEmergency ? 'bg-red-950 border-red-500 text-red-500 cursor-not-allowed placeholder-red-700' : 'bg-black/50 border border-gray-700 text-white focus:border-rose-500'
                                        }`}
                                />
                                {!isEmergency && (
                                    <button onClick={handleSend} disabled={isTyping} className="px-5 py-3 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded-xl flex justify-center items-center shadow-[0_0_15px_rgba(225,29,72,0.4)]">
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Smart Right Sidebar */}
                        <div className={`w-full lg:w-80 flex flex-col p-5 rounded-xl border ${isEmergency ? 'bg-red-600 border-red-400' : 'bg-panel border-gray-700/50'}`}>
                            {isEmergency ? (
                                <div className="text-center space-y-4 animate-pulse mt-10">
                                    <AlertOctagon className="w-20 h-20 text-white mx-auto drop-shadow-md" />
                                    <h3 className="text-xl font-black text-white uppercase tracking-widest leading-tight">Emergency Protocol</h3>
                                    <p className="text-xs text-red-100 font-bold">Detected severe medical keywords. Do not wait for AI triage.</p>
                                    <button className="w-full py-4 mt-4 bg-white text-red-700 rounded-xl font-black text-lg tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.5)] flex flex-col items-center justify-center gap-1">
                                        <PhoneCall className="w-6 h-6 mb-1" /> CALL 108
                                        <span className="text-[10px] text-red-500 tracking-normal block mt-1">Bangalore Emergency Dispatch</span>
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-sm font-black text-white uppercase tracking-widest border-b border-gray-700 pb-3 mb-4 flex items-center gap-2"><ActivitySquare className="w-4 h-4 text-rose-500" /> Life Monitor</h3>

                                    <div className="grid grid-cols-2 gap-3 mb-6">
                                        <div className="bg-black/40 border border-rose-500/20 p-3 rounded-lg text-center">
                                            <span className="text-[8px] uppercase font-bold text-gray-500 block mb-1">Heart Rate</span>
                                            <div className="flex items-center justify-center gap-1">
                                                <HeartPulse className={`w-4 h-4 ${isEmergency ? 'text-red-500 animate-ping' : 'text-rose-500'}`} />
                                                <span className={`text-xl font-black ${isEmergency ? 'text-red-500' : 'text-white'}`}>{heartRate}</span>
                                                <span className="text-[8px] text-gray-500">BPM</span>
                                            </div>
                                        </div>
                                        <div className="bg-black/40 border border-cyan-500/20 p-3 rounded-lg text-center">
                                            <span className="text-[8px] uppercase font-bold text-gray-500 block mb-1">SpO2 Level</span>
                                            <div className="flex items-center justify-center gap-1">
                                                <ActivitySquare className="w-4 h-4 text-cyan-500" />
                                                <span className="text-xl font-black text-white">{oxygen}%</span>
                                            </div>
                                        </div>
                                    </div>

                                    <h3 className="text-sm font-black text-white uppercase tracking-widest border-b border-gray-700 pb-3 mb-4 flex items-center gap-2"><Pill className="w-4 h-4 text-emerald-400" /> Smart Med-List</h3>
                                    {activeOTC.length === 0 ? (
                                        <div className="flex-1 flex flex-col items-center justify-center opacity-50 space-y-3 text-center">
                                            <ShieldAlert className="w-12 h-12 text-gray-500" />
                                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">No OTC matches yet</p>
                                            <p className="text-[10px] text-gray-600">Aegis Vitality will parse your chat to suggest standard over-the-counter relief.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-4 overflow-y-auto">
                                            {activeOTC.map((otc, i) => (
                                                <div key={i} className="bg-black/40 border border-emerald-500/20 p-3 rounded-lg animate-in slide-in-from-right duration-500">
                                                    <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-widest block mb-1">Detected: {otc.symptom}</span>
                                                    <h4 className="text-sm font-bold text-white mb-1">{otc.med.split(' - ')[0]}</h4>
                                                    <p className="text-xs text-gray-400">{otc.med.split(' - ')[1]}</p>
                                                </div>
                                            ))}
                                            <div className="mt-auto pt-4 text-center">
                                                <p className="text-[10px] text-amber-500 font-bold uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 p-2 rounded">Dr Disclaimer: Consult a physician before ingesting new medications.</p>
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    </div>
                )}

                {/* ================= MENTAL WELLNESS TAB ================= */}
                {activeTab === 'wellness' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300 h-full flex flex-col items-center justify-center bg-panel border border-violet-500/20 rounded-xl p-8 max-w-3xl mx-auto">

                        {quizStep === -1 ? (
                            <div className="text-center space-y-6">
                                <div className="w-20 h-20 bg-violet-600/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-violet-500/40">
                                    <Brain className="w-10 h-10 text-violet-400" />
                                </div>
                                <h2 className="text-3xl font-black text-white">Mental Pulse Check</h2>
                                <p className="text-gray-400 text-sm max-w-md mx-auto leading-relaxed">
                                    A rapid 5-question clinical screening based on standard PHQ-2 and GAD-2 matrices to evaluate your baseline cortisol and stress levels.
                                </p>
                                <button onClick={() => setQuizStep(0)} className="px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-bold tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all">
                                    Begin Diagnostic
                                </button>
                            </div>
                        ) : quizStep < WELLNESS_QUESTIONS.length ? (
                            <div className="w-full animate-in slide-in-from-right duration-300">
                                <div className="flex justify-between items-center mb-8">
                                    <span className="text-xs font-black tracking-widest uppercase text-violet-400 bg-violet-900/40 px-3 py-1 rounded">Question {quizStep + 1} of {WELLNESS_QUESTIONS.length}</span>
                                    <div className="flex gap-1">
                                        {WELLNESS_QUESTIONS.map((_, i) => (
                                            <div key={i} className={`w-8 h-1.5 rounded-full ${i <= quizStep ? 'bg-violet-500' : 'bg-gray-800'}`}></div>
                                        ))}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-10 text-center leading-tight">
                                    "{WELLNESS_QUESTIONS[quizStep]}"
                                </h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <button onClick={() => handleQuizAnswer(0)} className="bg-black/50 border border-gray-700 hover:border-violet-500 hover:bg-violet-900/20 text-white p-4 rounded-xl uppercase tracking-wider font-bold text-sm transition-all focus:ring-2 focus:ring-violet-500">Not at all</button>
                                    <button onClick={() => handleQuizAnswer(1)} className="bg-black/50 border border-gray-700 hover:border-violet-500 hover:bg-violet-900/20 text-white p-4 rounded-xl uppercase tracking-wider font-bold text-sm transition-all focus:ring-2 focus:ring-violet-500">Several days</button>
                                    <button onClick={() => handleQuizAnswer(2)} className="bg-black/50 border border-gray-700 hover:border-violet-500 hover:bg-violet-900/20 text-white p-4 rounded-xl uppercase tracking-wider font-bold text-sm transition-all focus:ring-2 focus:ring-violet-500">More than half the days</button>
                                    <button onClick={() => handleQuizAnswer(3)} className="bg-black/50 border border-gray-700 hover:border-violet-500 hover:bg-violet-900/20 text-white p-4 rounded-xl uppercase tracking-wider font-bold text-sm transition-all focus:ring-2 focus:ring-violet-500">Nearly every day</button>
                                </div>
                            </div>
                        ) : (
                            (() => {
                                const result = calculateWellness();
                                return (
                                    <div className="w-full text-center space-y-6 animate-in slide-in-from-bottom duration-500">
                                        <h3 className="text-xs font-black tracking-widest uppercase text-gray-500 mb-2">Screening Complete</h3>

                                        <div className="flex flex-col items-center justify-center mb-6">
                                            <div className="relative w-32 h-32 flex flex-col items-center justify-center border-4 border-gray-800 rounded-full mb-4">
                                                <span className={`text-4xl font-black ${result.profile.color}`}>{result.percentage}%</span>
                                                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Burnout Index</span>
                                            </div>
                                            <h2 className={`text-2xl font-black uppercase tracking-wider ${result.profile.color}`}>
                                                {result.profile.type}
                                            </h2>
                                        </div>

                                        <div className="bg-black/50 border border-gray-700/50 p-6 rounded-xl text-left">
                                            <h4 className="flex items-center gap-2 text-sm font-bold text-white uppercase tracking-widest mb-4 border-b border-gray-800 pb-3">
                                                <Sparkles className="w-4 h-4 text-violet-400" /> AI Protocol Suggestions
                                            </h4>
                                            <ul className="space-y-3">
                                                {result.profile.tips.map((tip, i) => (
                                                    <li key={i} className="flex gap-3 items-start p-3 bg-violet-900/10 border border-violet-500/10 rounded-lg">
                                                        <span className="text-violet-500 font-bold">0{i + 1}.</span>
                                                        <span className="text-gray-300 text-sm leading-relaxed">{tip}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <button onClick={() => { setQuizStep(-1); setQuizAnswers([]); }} className="mt-4 text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest">
                                            Retake Diagnostic
                                        </button>
                                    </div>
                                );
                            })()
                        )}

                    </div>
                )}
            </div>
        </div>
    );
}
