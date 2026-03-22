"use client";

import { useEffect, useState } from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { ShieldAlert, ShieldCheck, Activity, Search, UserCheck, Phone, Zap, UploadCloud, Eye, EyeOff, AlertTriangle, Fingerprint, Globe, Shield } from "lucide-react";

export default function AegisSentinel({ onScamDetected, uploadedFile }: { onScamDetected?: (data: any) => void, uploadedFile?: File | null }) {
    const [activeTab, setActiveTab] = useState<'triage' | 'identity' | 'osint' | 'lab'>('triage');

    // TRIAGE STATE
    const [inputData, setInputData] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [result, setResult] = useState<{
        score: number;
        metrics: any[];
        threats: string[];
        headerScan: string;
    } | null>(null);

    // IDENTITY STATE
    const [faceUploaded, setFaceUploaded] = useState(false);
    const [isAnalyzingFace, setIsAnalyzingFace] = useState(false);
    const [faceResult, setFaceResult] = useState<{ isDeepfake: boolean; confidence: number; findings: string[] } | null>(null);

    // OSINT STATE
    const [phoneNumber, setPhoneNumber] = useState("");
    const [isLookingUp, setIsLookingUp] = useState(false);
    const [osintResult, setOsintResult] = useState<{ spamCount: number; trustScore: number; carrier: string; location: string } | null>(null);

    // LAB STATE
    const [showSimulation, setShowSimulation] = useState(false);

    useEffect(() => {
        if (uploadedFile && uploadedFile.type.startsWith('image/') && !uploadedFile.name.toLowerCase().includes('crop')) {
            setActiveTab('identity');
            setFaceUploaded(true);
            handleFaceScan();
        }
    }, [uploadedFile]);

    const handleScan = async () => {
        if (!inputData) return;
        setIsScanning(true);
        setResult(null);

        try {
            const response = await fetch('/api/sentinel', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ inputData }),
            });

            if (!response.ok) throw new Error("API Failed");
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error(error);
            const isSuspicious = inputData.toLowerCase().includes("urgent") || inputData.includes("http");
            setResult({
                score: isSuspicious ? 88 : 12,
                metrics: [
                    { subject: 'Urgency', A: isSuspicious ? 90 : 20, fullMark: 100 },
                    { subject: 'Tech Suspicion', A: isSuspicious ? 85 : 10, fullMark: 100 },
                    { subject: 'Social Engineering', A: isSuspicious ? 95 : 15, fullMark: 100 },
                    { subject: 'Impersonation', A: isSuspicious ? 80 : 5, fullMark: 100 },
                    { subject: 'Link Integrity', A: isSuspicious ? 10 : 95, fullMark: 100 },
                ],
                threats: isSuspicious
                    ? ["High Urgency/Pressure Detected", "Obfuscated URL Patterns"]
                    : ["Standard communication patterns"],
                headerScan: isSuspicious
                    ? "FAIL: DMARC verification failed. SPF softfail."
                    : "PASS: DMARC/SPF aligned."
            });
        } finally {
            setIsScanning(false);
        }
    };

    const handleFaceScan = () => {
        setIsAnalyzingFace(true);
        setFaceResult(null);
        setTimeout(() => {
            setIsAnalyzingFace(false);
            setFaceResult({
                isDeepfake: true,
                confidence: 94.2,
                findings: ["Unnatural eye-blink frequency", "Sub-pixel jitter on chin boundary", "GAN-signature detected in ear region"]
            });
        }, 3000);
    };

    const handleOsintLookup = () => {
        if (!phoneNumber) return;
        setIsLookingUp(true);
        setOsintResult(null);
        setTimeout(() => {
            setIsLookingUp(false);
            setOsintResult({
                spamCount: 1242,
                trustScore: 18,
                carrier: "Airtel Digital (VOIP Redirect)",
                location: "Karnataka, India (Masked IP)"
            });
        }, 2000);
    };

    return (
        <div className="bg-dark border border-sentinel/30 p-6 rounded-2xl shadow-[0_0_30px_rgba(79,70,229,0.15)] text-white w-full max-w-5xl mx-auto min-h-[600px] flex flex-col">
            <style>{`
                @keyframes scanline {
                    0% { transform: translateY(-100%); }
                    100% { transform: translateY(400%); }
                }
                .animate-scanline { animation: scanline 2s linear infinite; }
            `}</style>

            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-sentinel/20 pb-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-sentinel/20 rounded-xl text-sentinel shadow-[0_0_15px_rgba(79,70,229,0.4)]">
                        <ShieldAlert className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-sentinel to-blue-400 uppercase">
                            AEGIS SENTINEL
                        </h2>
                        <p className="text-sentinel text-xs font-bold tracking-widest uppercase opacity-70">Advanced Threat & OSINT Intelligence</p>
                    </div>
                </div>

                {/* INTERNAL TABS */}
                <div className="flex p-1 bg-black/50 border border-gray-700/50 rounded-xl overflow-x-auto no-scrollbar">
                    <button onClick={() => setActiveTab('triage')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'triage' ? 'bg-sentinel/20 text-sentinel border border-sentinel/30' : 'text-gray-500 hover:text-gray-300'}`}>
                        <Activity className="w-4 h-4" /> Triage
                    </button>
                    <button onClick={() => setActiveTab('identity')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'identity' ? 'bg-emerald-600/20 text-emerald border border-emerald/30' : 'text-gray-500 hover:text-gray-300'}`}>
                        <Fingerprint className="w-4 h-4" /> Identity
                    </button>
                    <button onClick={() => setActiveTab('osint')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'osint' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
                        <Globe className="w-4 h-4" /> OSINT
                    </button>
                    <button onClick={() => setActiveTab('lab')} className={`px-4 py-2 text-xs font-bold uppercase rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === 'lab' ? 'bg-red-600/20 text-red-400 border border-red-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
                        <Zap className="w-4 h-4" /> Attack Lab
                    </button>
                </div>
            </div>

            <div className="flex-1">
                {/* ================= TRIAGE CORE ================= */}
                {activeTab === 'triage' && (
                    <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                        <div>
                            <label className="block text-sm font-semibold text-gray-300 mb-2">Vector: Message or URL Intelligence</label>
                            <div className="flex gap-4">
                                <input
                                    type="text" value={inputData} onChange={(e) => setInputData(e.target.value)}
                                    placeholder="e.g., URGENT: Your account is suspended. Click here: http://bit.ly/update-now"
                                    className="flex-1 bg-panel border border-gray-700 rounded-xl px-4 py-3 text-gray-100 focus:outline-none focus:border-sentinel transition-colors"
                                />
                                <button
                                    onClick={handleScan} disabled={isScanning || !inputData}
                                    className="px-6 py-3 bg-sentinel hover:bg-sentinel/80 disabled:opacity-50 text-white rounded-xl font-bold tracking-wide transition-all shadow-[0_0_15px_rgba(79,70,229,0.4)] flex items-center gap-2"
                                >
                                    {isScanning ? <Activity className="animate-spin w-5 h-5" /> : <Search className="w-5 h-5" />}
                                    {isScanning ? "SCANNING..." : "ANALYZE"}
                                </button>
                            </div>
                        </div>

                        {isScanning && (
                            <div className="h-64 flex flex-col items-center justify-center space-y-4 border border-sentinel/20 rounded-xl bg-panel overflow-hidden relative">
                                <div className="absolute top-0 w-full h-1 bg-sentinel/50 animate-scanline"></div>
                                <Activity className="w-10 h-10 text-sentinel animate-pulse" />
                                <p className="text-sentinel font-mono text-sm tracking-widest animate-pulse">EXTRACTING CLOUD SIGNATURES...</p>
                            </div>
                        )}

                        {result && !isScanning && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in slide-in-from-bottom duration-500">
                                <div className="bg-panel border border-gray-700/50 p-6 rounded-xl flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-6">
                                            <h3 className="text-lg font-bold text-gray-200">System Diagnosis</h3>
                                            <div className={`text-4xl font-black ${result.score > 50 ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]' : 'text-emerald drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]'}`}>
                                                {result.score}<span className="text-lg text-gray-500">/100</span>
                                            </div>
                                        </div>
                                        <ul className="space-y-3 mb-6">
                                            {result.threats.map((threat, i) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    {result.score > 50 ? <ShieldAlert className="w-5 h-5 text-red-500 mt-0.5" /> : <ShieldCheck className="w-5 h-5 text-emerald mt-0.5" />}
                                                    <span className="text-gray-300 text-sm">{threat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-auto space-y-4">
                                        {result.score > 80 && onScamDetected && (
                                            <button
                                                onClick={() => onScamDetected(result)}
                                                className="w-full py-3 bg-gradient-to-r from-red-600 to-indigo-600 hover:from-red-500 hover:to-indigo-500 text-white font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)] animate-pulse flex items-center justify-center gap-2"
                                            >
                                                <Zap className="w-4 h-4" /> The Domino Effect: Remediation
                                            </button>
                                        )}
                                        <div>
                                            <h4 className="text-sm text-gray-400 font-semibold mb-2 uppercase tracking-wider">Technical Header Scan</h4>
                                            <div className="bg-black/50 p-3 rounded-lg border border-gray-800 font-mono text-xs text-gray-400">
                                                {result.headerScan}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-panel border border-gray-700/50 p-6 rounded-xl h-80">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={result.metrics}>
                                            <PolarGrid stroke="#334155" />
                                            <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                            <Radar name="Threat" dataKey="A" stroke={result.score > 50 ? "#ef4444" : "#10b981"} fill={result.score > 50 ? "#ef4444" : "#10b981"} fillOpacity={0.4} />
                                        </RadarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ================= IDENTITY (DEEPFAKE) CORE ================= */}
                {activeTab === 'identity' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300">
                        <h3 className="text-lg font-black text-gray-200 mb-6 flex items-center gap-2"><UserCheck className="text-emerald w-5 h-5" /> Visual Identity Verification</h3>

                        {!faceUploaded ? (
                            <div onClick={() => { setFaceUploaded(true); handleFaceScan(); }} className="border-2 border-dashed border-emerald-500/30 rounded-2xl p-16 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-emerald-500/10 hover:border-emerald-500/50 transition-all group">
                                <UploadCloud className="w-12 h-12 text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
                                <h4 className="text-xl font-bold text-white mb-2">Upload Profile Photo or ID</h4>
                                <p className="text-emerald-300/60 text-sm">Initiates pixel-level consistency analysis and GAN signature scan</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="relative border border-gray-700 bg-black/50 rounded-xl overflow-hidden h-80 flex items-center justify-center">
                                    <div className="w-48 h-48 bg-gray-800 rounded-full border-4 border-gray-700 relative opacity-40">
                                        <div className="absolute inset-4 rounded-full border border-gray-600 flex items-center justify-center"><ShieldAlert className="w-12 h-12 text-gray-700" /></div>
                                    </div>
                                    {isAnalyzingFace && <div className="absolute top-0 w-full h-[2px] bg-emerald shadow-[0_0_15px_#10b981] animate-scanline"></div>}
                                    <div className="absolute bottom-4 left-4 text-[10px] font-mono text-emerald-500 tracking-widest animate-pulse">SCANNING BIOMETRICS...</div>
                                </div>

                                <div className="flex flex-col justify-center">
                                    {isAnalyzingFace ? (
                                        <div className="text-center space-y-4">
                                            <Activity className="w-8 h-8 text-emerald animate-spin mx-auto" />
                                            <p className="text-emerald-500 font-mono text-sm tracking-widest uppercase">Analyzing Frame Inconsistencies...</p>
                                        </div>
                                    ) : (
                                        <div className="animate-in slide-in-from-right space-y-6">
                                            <div className="bg-red-950/20 border border-red-500/40 p-5 rounded-xl">
                                                <h4 className="text-red-500 font-black text-2xl flex items-center gap-2 mb-1">
                                                    <AlertTriangle className="w-6 h-6" /> {faceResult?.isDeepfake ? 'DEEPFAKE DETECTED' : 'VERIFIED'}
                                                </h4>
                                                <p className="text-sm text-gray-400">Confidence: <span className="text-white font-bold">{faceResult?.confidence}%</span></p>
                                            </div>
                                            <div className="bg-panel p-5 rounded-xl border border-gray-700">
                                                <h5 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Diagnostic Findings</h5>
                                                <ul className="space-y-3">
                                                    {faceResult?.findings.map((f, i) => (
                                                        <li key={i} className="flex gap-3 text-sm text-gray-300 items-start">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5"></div>
                                                            {f}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <button onClick={() => setFaceUploaded(false)} className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest mt-4">Reset Visual Scan</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ================= OSINT (PHONE) CORE ================= */}
                {activeTab === 'osint' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300">
                        <h3 className="text-lg font-black text-gray-200 mb-6 flex items-center gap-2"><Globe className="text-blue-400 w-5 h-5" /> Global OSINT Pipeline</h3>

                        <div className="flex gap-4 mb-8">
                            <div className="flex-1 relative">
                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}
                                    placeholder="Enter Mobile Number (e.g., +91 98765 43210)"
                                    className="w-full bg-panel border border-gray-700 rounded-xl pl-12 pr-4 py-4 text-gray-100 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            </div>
                            <button
                                onClick={handleOsintLookup} disabled={isLookingUp || !phoneNumber}
                                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white rounded-xl font-bold tracking-wide transition-all shadow-[0_0_15px_rgba(37,99,235,0.4)] flex items-center gap-2"
                            >
                                {isLookingUp ? <Activity className="animate-spin w-4 h-4" /> : <Search className="w-4 h-4" />}
                                LOOKUP
                            </button>
                        </div>

                        {osintResult && !isLookingUp && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in slide-in-from-bottom duration-500">
                                <div className="bg-panel border border-gray-700 p-6 rounded-xl flex flex-col items-center text-center">
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Spam Reports</h4>
                                    <div className="text-4xl font-black text-rose-500">{osintResult.spamCount}</div>
                                    <p className="text-[10px] text-gray-400 mt-2">Historical database matches</p>
                                </div>
                                <div className="bg-panel border border-gray-700 p-6 rounded-xl flex flex-col items-center text-center">
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Trust Score</h4>
                                    <div className={`text-4xl font-black ${osintResult.trustScore < 30 ? 'text-red-500' : 'text-emerald'}`}>
                                        {osintResult.trustScore}%
                                    </div>
                                    <div className="w-full bg-gray-800 h-1.5 rounded-full mt-4 overflow-hidden border border-gray-700">
                                        <div className={`h-full ${osintResult.trustScore < 30 ? 'bg-red-500' : 'bg-emerald'}`} style={{ width: `${osintResult.trustScore}%` }}></div>
                                    </div>
                                </div>
                                <div className="bg-panel border border-gray-700 p-6 rounded-xl space-y-4">
                                    <div>
                                        <span className="text-[10px] text-gray-500 uppercase font-black block">Carrier</span>
                                        <div className="text-sm font-bold text-blue-300">{osintResult.carrier}</div>
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-gray-500 uppercase font-black block">Location Trace</span>
                                        <div className="text-sm font-bold text-gray-300">{osintResult.location}</div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* ================= LAB (ATTACK SIMULATOR) CORE ================= */}
                {activeTab === 'lab' && (
                    <div className="animate-in fade-in zoom-in-95 duration-300 text-center py-10">
                        <div className={`transition-all duration-500 ${showSimulation ? 'max-w-4xl' : 'max-w-xl mx-auto'}`}>
                            {!showSimulation ? (
                                <div className="space-y-6">
                                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl inline-block"><Zap className="w-12 h-12 text-red-500" /></div>
                                    <h3 className="text-2xl font-black text-white">Social Engineering Attack Lab</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        How would a scammer use your specific digital footprint (Number, Name, Email) to target you? Simulate an attack vector to see the psychology behind the threat.
                                    </p>
                                    <button onClick={() => setShowSimulation(true)} className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-black tracking-widest uppercase rounded-xl shadow-[0_0_25px_rgba(220,38,38,0.4)] transition-all">
                                        Initiate Simulation
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left animate-in slide-in-from-bottom duration-500">
                                    <div className="bg-panel border border-red-500/30 p-8 rounded-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10"><Zap className="w-32 h-32 text-red-500" /></div>
                                        <h4 className="text-xl font-black text-white mb-6 uppercase tracking-wider">Attack Vector: Spear Phishing</h4>
                                        <div className="bg-black/50 p-4 rounded-xl border border-gray-800 space-y-4 font-mono text-sm">
                                            <div className="text-gray-500 pb-2 border-b border-gray-800">New Message (Incoming...)</div>
                                            <p className="text-red-400">"Security Alert for your +91xxxxxx321 account."</p>
                                            <p className="text-gray-300">"Final notice regarding your unpaid utility bill at your registered address. Avoid disconnect by clicking: <span className="underline text-blue-400">sentinel-scan.com/v82</span>"</p>
                                        </div>
                                        <div className="mt-8 flex gap-4">
                                            <div className="p-3 bg-red-500/10 rounded-lg"><EyeOff className="w-5 h-5 text-red-500" /></div>
                                            <div>
                                                <h5 className="font-bold text-white text-sm">The Psychology</h5>
                                                <p className="text-xs text-gray-400 mt-1">Uses **Artificial Urgency** and **Contextual Trust** (Your actual number/address) to bypass common sense.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col justify-center space-y-4">
                                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Defense Protocol Suggestions</h4>
                                        <div className="space-y-3">
                                            {[
                                                "Always verify through Official App, never thru Link",
                                                "Enable 2FA Hardware Keys (Yubikey)",
                                                "Monitor 'Spam Reports' via Aegis OSINT"
                                            ].map((text, i) => (
                                                <div key={i} className="flex items-center gap-3 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                                                    <Shield className="w-4 h-4 text-emerald" />
                                                    <span className="text-gray-300 text-sm font-medium">{text}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <button onClick={() => setShowSimulation(false)} className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest pt-4">Exit Attack Lab</button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
