"use client";

import { useEffect, useState } from "react";
import {
    BrainCircuit,
    BookOpen,
    FileText,
    Target,
    Code,
    CheckCircle,
    Server,
    Layers,
    UploadCloud,
    FileSearch,
    Sparkles,
    MoveRight,
    HelpCircle,
    ShieldAlert,
    AlertTriangle,
    Activity,
    Download,
    Eye,
    PlayCircle,
    ListChecks,
    MessageSquareText,
    Zap
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PrivacyBadge from "../PrivacyBadge";
import SourceCitation from "../SourceCitation";
import books from "@/constants/books.json";

type RoadmapStep = {
    id: number;
    title: string;
    type: "skill" | "project" | "academic";
    description: string;
    status: "completed" | "current" | "pending";
};

type IntelChoice = "quiz" | "summary" | "video" | "keypoints" | null;

export default function AegisArchitect({ scamRemedy, clearRemedy, stressAssessment, uploadedFile }: { scamRemedy?: boolean, clearRemedy?: () => void, stressAssessment?: number | null, uploadedFile?: File | null }) {
    const [activeTab, setActiveTab] = useState<'roadmap' | 'vault' | 'elibrary' | 'resume'>('roadmap');

    // ROADMAP STATE
    const [currentSkills, setCurrentSkills] = useState("Python, Basic SQL, High School Math");
    const [targetGoal, setTargetGoal] = useState("B.Tech 1st Year to 4th Year Path");
    const [isAnalyzingRoadmap, setIsAnalyzingRoadmap] = useState(false);
    const [roadmap, setRoadmap] = useState<{ timeline: RoadmapStep[]; timeEstimate: string; } | null>(null);

    // VAULT / PDF INTEL STATE
    const [vaultFile, setVaultFile] = useState<File | null>(null);
    const [isProcessingVault, setIsProcessingVault] = useState(false);
    const [intelChoice, setIntelChoice] = useState<IntelChoice>(null);
    const [intelResult, setIntelResult] = useState<any>(null);

    // RESUME STATE
    const [resumeUploaded, setResumeUploaded] = useState(false);
    const [isScanning, setIsScanning] = useState(false);
    const [aegisScore, setAegisScore] = useState(0);
    const [activeTip, setActiveTip] = useState<number | null>(null);
    const [isShadowing, setIsShadowing] = useState(false);
    const marketAverage = 82;

    useEffect(() => {
        if (scamRemedy && !isAnalyzingRoadmap && !roadmap) {
            handleAutoRemedy();
        }
    }, [scamRemedy]);

    const handleAutoRemedy = () => {
        setIsAnalyzingRoadmap(true);
        setTimeout(() => {
            setRoadmap({
                timeEstimate: "Remediation: 1.5 Year Accelerated Safe Path",
                timeline: [
                    { id: 1, title: "Identity Recovery & Security Audit", type: "academic", description: "Securing compromised credentials and setting up hardware-based 2FA.", status: "completed" },
                    { id: 2, title: "Verified Skill Certification", type: "skill", description: "Attaining industry-recognized certs to replace the 'scam' offer requirements.", status: "current" },
                    { id: 3, title: "Verified Placement Channels", type: "academic", description: "Direct routing to Aegis-vetted silicon valley partners.", status: "pending" },
                ]
            });
            setIsAnalyzingRoadmap(false);
        }, 1500);
    };

    const handleRoadmapAnalysis = async () => {
        if (!currentSkills || !targetGoal) return;
        setIsAnalyzingRoadmap(true);
        setRoadmap(null);

        try {
            const response = await fetch('/api/architect', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ currentSkills, targetRole: targetGoal }),
            });
            if (!response.ok) throw new Error("API Failed");
            const data = await response.json();
            setRoadmap(data);
        } catch (error) {
            setRoadmap({
                timeEstimate: "4 Year Academic Progression",
                timeline: [
                    { id: 1, title: "1st Year: Foundational Constants", type: "academic", description: "Master core calculus, discrete math, and initial programming constructs (C/C++).", status: "completed" },
                    { id: 2, title: "2nd Year: Core Computer Science", type: "academic", description: "Data Structures, Algorithms, and Object-Oriented paradigms.", status: "current" },
                    { id: 3, title: "3rd Year: Specialization & Internships", type: "skill", description: "Focus on AI/Cloud, build major open-source contributions, secure summer internship.", status: "pending" },
                    { id: 4, title: "4th Year: Placement Readiness", type: "project", description: "Capstone project completion, extensive LeetCode grinding, and ATS resume optimization.", status: "pending" },
                ]
            });
        } finally {
            setIsAnalyzingRoadmap(false);
        }
    };

    const handleVaultImport = (file?: File) => {
        if (file) setVaultFile(file);
        else setVaultFile(new File([""], "syllabus_sem1.pdf", { type: "application/pdf" }));

        setIsProcessingVault(true);
        setTimeout(() => {
            setIsProcessingVault(false);
            setIntelChoice(null);
            setIntelResult(null);
        }, 2000);
    };

    const handleIntelSelection = (choice: IntelChoice) => {
        setIntelChoice(choice);
        setIsProcessingVault(true);

        // Mocking Intelligence Generation
        setTimeout(() => {
            setIsProcessingVault(false);
            if (choice === 'quiz') {
                setIntelResult({
                    type: 'quiz',
                    questions: [
                        { q: "What is the primary complexity of Merge Sort?", a: "O(n log n)", options: ["O(n)", "O(n²)", "O(n log n)", "O(1)"] },
                        { q: "Define 'Memory Leak' in the context of C++ pointers.", a: "Unreleased heap memory", options: ["Stack overflow", "Unreleased heap memory", "Dangling reference", "Null pointer exception"] }
                    ]
                });
            } else if (choice === 'summary') {
                setIntelResult({
                    type: 'summary',
                    text: "The uploaded syllabus focuses on foundational Data Structures, specifically emphasizing recursive algorithms and dynamic memory management. Core themes include time-space trade-offs and the importance of choosing the correct abstract data type for large-scale enterprise systems."
                });
            } else if (choice === 'keypoints') {
                setIntelResult({
                    type: 'keypoints',
                    points: [
                        "Mastery of Hash Tables is critical for 2nd-year internals.",
                        "Graph algorithms (DFS/BFS) account for 40% of the midterm weightage.",
                        "Direct correlation between Pointers mastery and Operating Systems performance next semester."
                    ]
                });
            } else if (choice === 'video') {
                setIntelResult({
                    type: 'video',
                    placeholder: "Simulated AI Video Tutor Initializing...",
                    transcript: "Hello! Based on page 14 of your PDF, let's break down 'Time Complexity' in simple terms. Think of it as the 'recipe time' for your computer..."
                });
            }
        }, 1500);
    };

    const handleResumeUpload = () => {
        setResumeUploaded(true);
        setIsScanning(true);
        setAegisScore(0);
        setTimeout(() => {
            setIsScanning(false);
            setAegisScore(74);
        }, 3000);
    };

    return (
        <div className="bg-dark border border-cyan-600/30 p-4 md:p-6 rounded-2xl shadow-[0_0_30px_rgba(6,182,212,0.15)] text-white w-full max-w-5xl mx-auto min-h-[600px] flex flex-col relative overflow-hidden">
            <div className="absolute top-6 right-6 z-20">
                <PrivacyBadge />
            </div>

            {/* HEADER & TABS */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-cyan-500/20 pb-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                        <BrainCircuit className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 uppercase">AEGIS ACADEMY</h2>
                        <p className="text-cyan-600 text-[10px] font-black tracking-[0.2em] uppercase">Universal Growth Engine</p>
                    </div>
                </div>

                <div className="flex flex-wrap p-1 bg-black/50 border border-gray-700/50 rounded-xl">
                    {[
                        { id: 'roadmap', icon: Target, label: 'Roadmap' },
                        { id: 'vault', icon: Zap, label: 'PDF Intel' },
                        { id: 'elibrary', icon: BookOpen, label: 'eLibrary' },
                        { id: 'resume', icon: FileText, label: 'Resume' },
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`px-4 py-2 text-[10px] font-black uppercase rounded-lg transition-all flex items-center gap-2 ${activeTab === tab.id ? 'bg-cyan-600/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            <tab.icon className="w-3.5 h-3.5" /> {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar">
                {/* ================= ROADMAP BUILDER ================= */}
                {activeTab === 'roadmap' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Layers className="w-3 h-3 text-cyan-500" /> Current Base / Skills</label>
                                <input
                                    type="text" value={currentSkills} onChange={(e) => setCurrentSkills(e.target.value)}
                                    placeholder="e.g. Python basics..."
                                    className="w-full bg-panel border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 flex items-center gap-2"><Target className="w-3 h-3 text-cyan-500" /> Universal Goal</label>
                                <input
                                    type="text" value={targetGoal} onChange={(e) => setTargetGoal(e.target.value)}
                                    placeholder="e.g. B.Tech Path..."
                                    className="w-full bg-panel border border-cyan-600/30 rounded-xl px-4 py-3 text-cyan-100 font-bold focus:outline-none focus:border-cyan-400 shadow-[0_0_10px_inset_rgba(6,182,212,0.1)] transition-colors text-sm"
                                />
                            </div>
                        </div>

                        <button
                            onClick={handleRoadmapAnalysis} disabled={isAnalyzingRoadmap}
                            className="w-full py-4 mb-8 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white rounded-xl font-black tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] flex justify-center items-center gap-3 active:scale-95 disabled:opacity-50"
                        >
                            {isAnalyzingRoadmap ? <Server className="animate-spin w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                            {isAnalyzingRoadmap ? "Vectoring Cognitive Path..." : "Initialize Growth Engine"}
                        </button>

                        {roadmap && !isAnalyzingRoadmap && (
                            <div className="animate-in slide-in-from-bottom duration-500 bg-black/30 p-6 rounded-2xl border border-gray-800">
                                <div className="flex items-center justify-between mb-8 border-b border-gray-800 pb-4">
                                    <h3 className="text-sm font-black text-white tracking-widest uppercase">Strategic Pathway</h3>
                                    <span className="text-[10px] text-cyan-400 font-mono font-bold bg-cyan-950 px-3 py-1 rounded-lg border border-cyan-800">{roadmap.timeEstimate}</span>
                                </div>

                                <div className="relative border-l-2 border-cyan-600/30 ml-4 md:ml-8 space-y-8 pb-4">
                                    {roadmap.timeline?.map((step) => (
                                        <div key={step.id} className="relative pl-8 group">
                                            <div className={`absolute -left-[21px] top-1 w-10 h-10 rounded-full border-4 border-[#020617] flex items-center justify-center transition-all duration-300 ${step.status === 'completed' ? 'bg-cyan-500 text-dark shadow-[0_0_15px_rgba(6,182,212,0.5)]' :
                                                step.status === 'current' ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.6)] animate-pulse' : 'bg-gray-800 text-gray-500'
                                                }`}>
                                                {step.status === 'completed' ? <CheckCircle className="w-5 h-5" /> : <Target className="w-5 h-5" />}
                                            </div>

                                            <div className={`bg-panel border p-5 rounded-xl transition-all ${step.status === 'current' ? 'border-blue-500/50 bg-blue-500/5 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'border-gray-700/50 hover:border-gray-500'}`}>
                                                <div className="flex flex-wrap items-center gap-3 mb-2">
                                                    <span className="text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-md bg-black/40 text-gray-400 border border-white/5">
                                                        {step.type}
                                                    </span>
                                                    <h4 className={`text-lg font-black tracking-tight ${step.status === 'current' ? 'text-white' : 'text-gray-300'}`}>{step.title}</h4>
                                                </div>
                                                <p className="text-gray-400 text-xs leading-relaxed font-medium">{step.description}</p>
                                                <SourceCitation sourceKey="architect_roadmap" />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ================= PDF INTELLIGENCE (VAULT) ================= */}
                {activeTab === 'vault' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300 h-full flex flex-col">
                        {!vaultFile && !isProcessingVault ? (
                            <div
                                onClick={() => handleVaultImport()}
                                className="border-2 border-dashed border-indigo-500/30 bg-indigo-500/5 rounded-2xl p-16 flex flex-col items-center justify-center text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-500/10 transition-all group"
                            >
                                <div className="p-4 bg-indigo-500/20 rounded-full mb-4 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                                    <UploadCloud className="w-12 h-12 text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wider">Import Syllabus PDF</h3>
                                <p className="text-indigo-300/60 font-medium text-sm">Drag or click to initialize AI Intelligence over your documents</p>
                            </div>
                        ) : isProcessingVault ? (
                            <div className="flex-1 flex flex-col items-center justify-center p-20 text-center animate-pulse">
                                <Zap className="w-16 h-16 text-cyan-400 mb-6" />
                                <h3 className="text-xl font-black text-white uppercase tracking-[0.3em]">Processing Neural Vector</h3>
                                <p className="text-xs text-gray-500 mt-2 uppercase tracking-widest font-black">Scanning document intent and context...</p>
                            </div>
                        ) : (
                            <div className="space-y-8 animate-in slide-in-from-bottom duration-500">
                                <div className="bg-panel border border-indigo-500/30 p-6 rounded-2xl flex items-center justify-between shadow-xl">
                                    <div className="flex items-center gap-4">
                                        <FileText className="w-8 h-8 text-indigo-400" />
                                        <div>
                                            <h4 className="font-black text-white text-lg leading-none mb-1">{vaultFile?.name || "syllabus_sem1.pdf"}</h4>
                                            <span className="text-[10px] font-black uppercase text-indigo-400/60 tracking-widest">Document Ingested Successfully</span>
                                        </div>
                                    </div>
                                    <button onClick={() => setVaultFile(null)} className="text-[10px] font-bold text-gray-500 hover:text-white uppercase transition-colors">Clear</button>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {[
                                        { id: 'quiz', icon: ListChecks, label: 'Generate Quiz', color: 'bg-emerald-500/10 border-emerald-500/40 text-emerald-400' },
                                        { id: 'summary', icon: Sparkles, label: 'Summarize', color: 'bg-cyan-500/10 border-cyan-500/40 text-cyan-400' },
                                        { id: 'video', icon: PlayCircle, label: 'Video Tutor', color: 'bg-rose-500/10 border-rose-500/40 text-rose-400' },
                                        { id: 'keypoints', icon: MessageSquareText, label: 'Keypoints', color: 'bg-amber-500/10 border-amber-500/40 text-amber-400' },
                                    ].map(opt => (
                                        <button
                                            key={opt.id}
                                            onClick={() => handleIntelSelection(opt.id as any)}
                                            className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-4 group active:scale-95 ${intelChoice === opt.id ? opt.color + ' ring-2 ring-white/10' : 'bg-gray-800/20 border-white/5 text-gray-500 hover:border-indigo-500/50 hover:text-white'}`}
                                        >
                                            <opt.icon className={`w-8 h-8 ${intelChoice === opt.id ? '' : 'group-hover:scale-110 group-hover:text-indigo-400 transition-all'}`} />
                                            <span className="text-[9px] font-black uppercase tracking-[0.2em]">{opt.label}</span>
                                        </button>
                                    ))}
                                </div>

                                <AnimatePresence mode="wait">
                                    {intelResult && (
                                        <motion.div
                                            key={intelChoice}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            className="bg-black/30 border border-gray-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                                <Zap className="w-32 h-32" />
                                            </div>

                                            {intelResult.type === 'quiz' && (
                                                <div className="space-y-6">
                                                    <h3 className="text-xl font-black uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                                                        <ListChecks className="w-5 h-5" /> Practice Quiz
                                                    </h3>
                                                    {intelResult.questions.map((q: any, i: number) => (
                                                        <div key={i} className="bg-panel border border-white/5 p-4 rounded-xl">
                                                            <p className="text-sm font-bold text-gray-200 mb-4">{i + 1}. {q.q}</p>
                                                            <div className="grid grid-cols-2 gap-2">
                                                                {q.options.map((opt: string, oi: number) => (
                                                                    <button key={oi} className="text-[10px] p-2 bg-black/40 border border-gray-800 rounded-lg text-left hover:border-emerald-500 transition-colors">{opt}</button>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}

                                            {intelResult.type === 'summary' && (
                                                <div className="space-y-4">
                                                    <h3 className="text-xl font-black uppercase tracking-wider text-cyan-400 flex items-center gap-2">
                                                        <Sparkles className="w-5 h-5" /> Intelligence Summary
                                                    </h3>
                                                    <p className="text-gray-300 leading-relaxed text-sm font-medium">{intelResult.text}</p>
                                                </div>
                                            )}

                                            {intelResult.type === 'keypoints' && (
                                                <div className="space-y-4">
                                                    <h3 className="text-xl font-black uppercase tracking-wider text-amber-400 flex items-center gap-2">
                                                        <MessageSquareText className="w-5 h-5" /> Strategic Keypoints
                                                    </h3>
                                                    <ul className="space-y-3">
                                                        {intelResult.points.map((p: string, i: number) => (
                                                            <li key={i} className="flex gap-3 text-sm text-gray-200">
                                                                <span className="text-amber-500 font-bold">•</span>
                                                                {p}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {intelResult.type === 'video' && (
                                                <div className="space-y-6">
                                                    <h3 className="text-xl font-black uppercase tracking-wider text-rose-400 flex items-center gap-2">
                                                        <PlayCircle className="w-5 h-5" /> AI Video Explanation
                                                    </h3>
                                                    <div className="w-full aspect-video bg-gray-900 rounded-xl border border-white/5 flex flex-col items-center justify-center relative group">
                                                        <div className="p-4 bg-rose-500/20 rounded-full animate-pulse">
                                                            <PlayCircle className="w-12 h-12 text-rose-500" />
                                                        </div>
                                                        <span className="text-[10px] font-black uppercase text-gray-600 mt-4 tracking-widest">{intelResult.placeholder}</span>
                                                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black to-transparent">
                                                            <div className="h-1 w-full bg-gray-800 rounded-full">
                                                                <div className="h-full w-1/3 bg-rose-500 rounded-full"></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="p-4 bg-black/40 border border-white/5 rounded-xl">
                                                        <p className="text-[11px] text-rose-200 italic opacity-80 leading-relaxed">"{intelResult.transcript}"</p>
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                )}

                {/* ================= ELIBRARY ================= */}
                {activeTab === 'elibrary' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-black text-white tracking-widest uppercase flex items-center gap-3">
                                    <BookOpen className="w-6 h-6 text-cyan-500" /> eLibrary Core
                                </h3>
                                <p className="text-[10px] text-gray-500 mt-1 uppercase font-bold tracking-[0.1em]">Centralized Knowledge Base for {targetGoal}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {books.map((book: any, idx: number) => {
                                const isRelevant = book.tags.some((t: string) => targetGoal.toLowerCase().includes(t.toLowerCase()) || (targetGoal.toLowerCase().includes("b.tech") && t.includes("B.Tech")));
                                return (
                                    <div key={idx} className={`relative group p-4 border rounded-2xl transition-all duration-500 ${isRelevant ? 'border-cyan-500/50 bg-cyan-950/10 shadow-[0_0_20px_rgba(6,182,212,0.1)]' : 'border-gray-800 bg-panel hover:border-gray-600'}`}>
                                        {/* THE BOOK VISUAL */}
                                        <div className={`w-full aspect-[4/3] rounded-xl bg-gradient-to-br ${book.color} mb-4 relative overflow-hidden flex flex-col items-center justify-center p-6 text-center shadow-lg group-hover:scale-[1.02] transition-transform`}>
                                            <BookOpen className="w-10 h-10 text-white/40 mb-3" />
                                            <h4 className="text-base font-black leading-tight mb-2 drop-shadow-md">{book.title}</h4>
                                            <p className="text-[9px] opacity-70 font-bold uppercase tracking-widest">{book.author}</p>

                                            {isRelevant && (
                                                <div className="absolute top-2 right-2 p-1.5 bg-cyan-500 rounded-lg shadow-lg">
                                                    <Sparkles className="w-3 h-3 text-white" />
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between gap-3">
                                            <button className="flex-1 py-2.5 bg-black/40 border border-white/5 hover:border-cyan-500/50 text-[10px] font-black uppercase text-gray-400 hover:text-white rounded-xl transition-all flex items-center justify-center gap-2">
                                                <Eye className="w-3.5 h-3.5" /> View
                                            </button>
                                            <button className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-[10px] font-black uppercase text-white rounded-xl transition-all shadow-lg flex items-center justify-center gap-2">
                                                <Download className="w-3.5 h-3.5" /> HTML/PDF
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* ================= RESUME AUDITOR ================= */}
                {activeTab === 'resume' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300">
                        {!resumeUploaded ? (
                            <div
                                onClick={handleResumeUpload}
                                className="mt-10 border-2 border-dashed border-purple-500/50 rounded-2xl p-16 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-purple-900/10 hover:border-purple-400 transition-all group shadow-[0_0_30px_rgba(168,85,247,0.1)]"
                            >
                                <div className="p-4 bg-purple-500/20 rounded-full mb-4 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                                    <FileSearch className="w-12 h-12 text-purple-400" />
                                </div>
                                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-wider">Neural Resume Scan</h3>
                                <p className="text-purple-300/60 font-medium text-sm">Upload CV to detect market discrepancies and ATS blockers</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10">
                                {/* Left Col: Document Visualizer */}
                                <div className="col-span-1 border border-gray-700 bg-black/50 rounded-xl p-4 relative overflow-hidden h-[500px] flex justify-center shadow-2xl">
                                    <div className="w-3/4 bg-white/5 border border-white/10 rounded pt-8 px-4 relative opacity-50 shadow-2xl overflow-hidden">
                                        <div className="w-1/2 h-2 bg-gray-500 mb-4 mx-auto rounded"></div>
                                        <div className="w-full h-1 bg-gray-700 mb-2 rounded"></div>
                                        <div className="w-[90%] h-1 bg-gray-700 mb-6 rounded"></div>

                                        <div className="w-1/3 h-1.5 bg-gray-500 mb-3 rounded"></div>
                                        <div className="w-full h-1 bg-gray-700 mb-2 rounded"></div>
                                        <div className="w-full h-1 bg-gray-700 mb-2 rounded"></div>
                                        <div className="w-[80%] h-1 bg-gray-700 mb-6 rounded"></div>

                                        <div className="w-1/4 h-1.5 bg-gray-500 mb-3 rounded"></div>
                                        <div className="w-full h-1 bg-gray-700 mb-2 rounded"></div>
                                        <div className="w-[70%] h-1 bg-gray-700 mb-2 rounded"></div>
                                    </div>

                                    {isScanning && (
                                        <div className="absolute top-0 left-0 w-full h-[2px] bg-purple-500 shadow-[0_0_15px_#a855f7] animate-scan z-10"></div>
                                    )}

                                    <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent z-0"></div>
                                </div>

                                {/* Right Col: Dashboard */}
                                <div className="col-span-2 space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-panel border border-gray-700 p-8 rounded-xl flex flex-col items-center justify-center relative overflow-hidden h-64 shadow-xl">
                                            <div className="relative w-40 h-40">
                                                <svg className="w-full h-full transform -rotate-90">
                                                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-900 border" />
                                                    <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="8" fill="transparent"
                                                        strokeDasharray={440} strokeDashoffset={440 - (440 * aegisScore) / 100}
                                                        className="text-purple-500 transition-all duration-1000 ease-out" />
                                                </svg>
                                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                    <span className="text-4xl font-black text-white">{aegisScore}</span>
                                                    <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Aegis Score</span>
                                                </div>
                                            </div>

                                            {isShadowing && aegisScore > 0 && (
                                                <div className="absolute bottom-2 w-full px-4 text-center animate-in fade-in slide-in-from-bottom-2">
                                                    <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden flex">
                                                        <div className="h-full bg-purple-500" style={{ width: `${(aegisScore / marketAverage) * 100}%` }}></div>
                                                        <div className="h-full bg-indigo-900" style={{ width: `${((marketAverage - aegisScore) / marketAverage) * 100}%` }}></div>
                                                    </div>
                                                    <span className="text-[8px] font-black text-gray-600 mt-2 block uppercase">Comparing to Market Benchmark ({marketAverage})</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="space-y-4">
                                            <div className={`p-4 rounded-xl border transition-all ${isShadowing ? 'bg-purple-600/20 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.3)]' : 'bg-panel border-gray-700'}`}>
                                                <div className="flex items-center justify-between mb-2">
                                                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                                        <Layers className={`w-3.5 h-3.5 ${isShadowing ? 'animate-pulse text-purple-400' : 'text-gray-500'}`} /> Market Shadowing
                                                    </h4>
                                                    <button onClick={() => setIsShadowing(!isShadowing)} className={`w-10 h-5 rounded-full relative transition-colors ${isShadowing ? 'bg-purple-600' : 'bg-gray-700'}`}>
                                                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${isShadowing ? 'left-6' : 'left-1'}`}></div>
                                                    </button>
                                                </div>
                                                <p className="text-[9px] text-gray-400 leading-relaxed font-bold uppercase tracking-wider">Real-time comparison against Top 10% Hires</p>
                                            </div>

                                            {isShadowing && (
                                                <div className="bg-red-950/20 border border-red-500/30 p-4 rounded-xl flex gap-3 animate-in zoom-in slide-in-from-top-4">
                                                    <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                                                    <p className="text-[9px] text-gray-300 font-medium">You are **{(marketAverage - aegisScore).toFixed(0)} points below** the hire threshold. Missing: "Cloud Deployment" metrics.</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest">AI Audit Recommendations</h4>
                                        <div
                                            onClick={() => setActiveTip(activeTip === 1 ? null : 1)}
                                            className={`p-5 rounded-xl border cursor-pointer transition-all ${activeTip === 1 ? 'bg-indigo-950/30 border-indigo-500 shadow-xl' : 'bg-black/30 border-gray-800 hover:border-gray-600'}`}
                                        >
                                            <div className="flex justify-between items-center mb-1">
                                                <h5 className="font-black text-white text-sm uppercase tracking-tight">Quantifiable Metrics Missing</h5>
                                                <span className="text-[8px] font-black bg-amber-500/20 text-amber-500 px-2 py-0.5 rounded uppercase border border-amber-500/30">Priority A</span>
                                            </div>
                                            <p className="text-[11px] text-gray-400 leading-relaxed">System scan reveals lack of numeric success indicators in career bullets.</p>

                                            {activeTip === 1 && (
                                                <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4 animate-in fade-in">
                                                    <div className="bg-red-950/20 p-3 rounded-lg border border-red-900/40">
                                                        <span className="text-[8px] font-black text-red-400 uppercase mb-2 block">Current</span>
                                                        <p className="text-[10px] text-gray-500 italic">"Improved app speed."</p>
                                                    </div>
                                                    <div className="bg-emerald-950/20 p-3 rounded-lg border border-emerald-900/40">
                                                        <span className="text-[8px] font-black text-emerald-400 uppercase mb-2 block">Recommended</span>
                                                        <p className="text-[10px] text-gray-300">"Reduced latency by 45%."</p>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
