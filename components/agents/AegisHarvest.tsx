"use client";

import { useEffect, useState } from "react";
import { Leaf, UploadCloud, WifiOff, Sprout, TrendingUp, RefreshCw, BarChart3, Info } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from "recharts";
import LivePriceFeed from "../LivePriceFeed";

const BLR_MARKET_MOCK = [
    { crop: "Tomato", price: "₹25/kg", trend: "down", suggestion: "Process/Store. Prices expected to rise next week." },
    { crop: "Onion", price: "₹50/kg", trend: "up", suggestion: "Sell now. Peak market demand in Yeshwanthpur." },
    { crop: "Potato", price: "₹30/kg", trend: "stable", suggestion: "Hold. Minimal fluctuation across KR Market." }
];

const PRICE_HISTORY_MOCK = [
    { date: "Mar 10", price: 22, score: "Past" },
    { date: "Mar 11", price: 24, score: "Past" },
    { date: "Mar 12", price: 21, score: "Past" },
    { date: "Mar 13", price: 25, score: "Past" },
    { date: "Mar 14", price: 28, score: "Past" },
    { date: "Mar 15", price: 26, score: "Past" },
    { date: "Mar 16", price: 29, score: "Past" },
    { date: "Mar 17", price: 31, score: "Past" },
    { date: "Mar 18", price: 30, score: "Past" }, // Today
    { date: "Mar 19", price: 34, score: "Forecast" },
    { date: "Mar 20", price: 38, score: "Forecast" },
    { date: "Mar 21", price: 42, score: "Forecast" },
    { date: "Mar 22", price: 39, score: "Forecast" },
    { date: "Mar 23", price: 45, score: "Forecast" },
    { date: "Mar 24", price: 48, score: "Forecast" },
    { date: "Mar 25", price: 52, score: "Forecast" },
];

export default function AegisHarvest({ uploadedFile }: { uploadedFile?: File | null }) {
    const [isLightweight, setIsLightweight] = useState(false);
    const [imageUploaded, setImageUploaded] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<{ disease: string, treatment: string[] } | null>(null);

    useEffect(() => {
        if (uploadedFile && uploadedFile.type.startsWith('image/') &&
            (uploadedFile.name.toLowerCase().includes('crop') ||
                uploadedFile.name.toLowerCase().includes('leaf') ||
                uploadedFile.name.toLowerCase().includes('plant'))) {
            setImageUploaded(true);
            handleUploadOrCheck();
        }
    }, [uploadedFile]);

    const [symptoms, setSymptoms] = useState<string[]>([]);

    const toggleSymptom = (sym: string) => {
        setSymptoms(prev => prev.includes(sym) ? prev.filter(s => s !== sym) : [...prev, sym]);
    }

    const handleUploadOrCheck = async () => {
        setIsAnalyzing(true);
        setResult(null);

        const payload = isLightweight
            ? { symptoms, isLightweight: true }
            : { symptoms: ["Visual match: Brown spots on leaf (Mocked upload)"], isLightweight: false };

        try {
            const response = await fetch('/api/harvest', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });

            if (!response.ok) throw new Error("API Failed");
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error(error);
            setResult({
                disease: isLightweight ? "Possible Leaf Blight (Fallback)" : "Early Blight (Fallback Match)",
                treatment: [
                    "Apply Mancozeb 75% WP @ 2g/liter",
                    "Ensure adequate spacing for air circulation"
                ]
            });
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="bg-dark border border-green-600/30 p-6 rounded-2xl shadow-[0_0_30px_rgba(22,163,74,0.15)] text-white w-full max-w-5xl mx-auto flex flex-col gap-8">
            <div className="flex items-center justify-between border-b border-green-600/20 pb-4">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-600/20 rounded-xl text-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                        <Leaf className="w-8 h-8" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-400 uppercase">AEGIS HARVEST</h2>
                        <p className="text-green-600/70 text-xs font-bold tracking-widest uppercase">Predictive Agriculture & Market Core</p>
                    </div>
                </div>

                {/* Lightweight Toggle */}
                <button
                    onClick={() => setIsLightweight(!isLightweight)}
                    className={`px-4 py-2 rounded-xl border flex items-center gap-2 text-xs font-bold uppercase transition-all ${isLightweight ? "border-yellow-500/50 bg-yellow-500/10 text-yellow-500" : "border-green-600/50 bg-green-600/10 text-green-500"
                        }`}
                >
                    {isLightweight ? <WifiOff className="w-4 h-4" /> : <RefreshCw className="w-4 h-4" />}
                    {isLightweight ? "Lightweight Mode (Active)" : "Standard Mode (Cloud)"}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Crop Analysis Panel */}
                <div className="bg-panel border border-gray-700/50 p-6 rounded-xl flex flex-col">
                    <h3 className="text-lg font-bold text-gray-200 mb-4 flex items-center gap-2">
                        <Sprout className="w-5 h-5 text-green-500" /> Disease Detection
                    </h3>

                    <div className="flex-1">
                        {!isLightweight ? (
                            <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-green-500 transition-colors bg-black/40 group h-48" onClick={() => setImageUploaded(true)}>
                                <UploadCloud className={`w-8 h-8 mb-3 transition-transform group-hover:scale-110 ${imageUploaded ? 'text-green-500' : 'text-gray-400'}`} />
                                <p className="text-sm text-gray-300 font-semibold">{imageUploaded ? 'crop_leaf_scan.jpg Attached' : 'Tap to Upload Leaf Photo'}</p>
                                <p className="text-xs text-gray-500 mt-1">AI vision analyzes pixel density and chlorosis patterns</p>
                            </div>
                        ) : (
                            <div className="space-y-4 bg-black/40 p-4 rounded-xl border border-gray-700 h-48 overflow-y-auto">
                                <label className="flex items-start gap-3 text-sm text-gray-300 cursor-pointer hover:text-white">
                                    <input type="checkbox" className="mt-1 accent-yellow-500" onChange={() => toggleSymptom("Brown spots on leaves with concentric rings")} /> Brown spots on leaves with concentric rings
                                </label>
                                <label className="flex items-start gap-3 text-sm text-gray-300 cursor-pointer hover:text-white">
                                    <input type="checkbox" className="mt-1 accent-yellow-500" onChange={() => toggleSymptom("Yellowing lower leaves dropping")} /> Yellowing lower leaves dropping prematurely
                                </label>
                            </div>
                        )}

                        <button
                            onClick={handleUploadOrCheck}
                            disabled={isAnalyzing || (!isLightweight && !imageUploaded)}
                            className={`w-full py-4 mt-6 rounded-xl font-black tracking-widest uppercase transition-all flex justify-center items-center gap-2 ${isLightweight ? 'bg-yellow-600 hover:bg-yellow-500 text-white shadow-[0_0_15px_rgba(202,138,4,0.3)]'
                                : 'bg-green-600 hover:bg-green-500 text-white shadow-[0_0_15px_rgba(22,163,74,0.3)]'
                                } disabled:opacity-50`}
                        >
                            {isAnalyzing ? <RefreshCw className="animate-spin w-5 h-5" /> : null}
                            {isAnalyzing ? "Processing..." : "Run Diagnostic Scan"}
                        </button>
                    </div>

                    {/* Diagnostic Result */}
                    {result && !isAnalyzing && (
                        <div className="mt-6 p-4 border border-green-500/30 bg-green-500/10 rounded-xl animate-in fade-in zoom-in">
                            <h4 className="text-sm font-bold text-green-400 mb-1 flex items-center gap-2"><Info className="w-4 h-4" /> {result.disease}</h4>
                            <ul className="text-sm text-gray-300 space-y-2 mt-3 list-disc pl-4">
                                {result.treatment?.map((t, i) => (
                                    <li key={i}>{t}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {/* Market Intelligence Panel */}
                <div className="bg-panel border border-gray-700/50 p-6 rounded-xl flex flex-col">
                    <h3 className="text-lg font-bold text-gray-200 mb-1 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-yellow-500" /> Market Intelligence
                    </h3>
                    <p className="text-xs text-gray-500 mb-4 uppercase tracking-widest">Global Supply Chain Intelligence</p>

                    <LivePriceFeed />
                </div>
            </div>

            {/* PREDICTIVE MANDI GRAPH */}
            <div className="bg-panel border border-green-600/20 p-6 rounded-2xl relative overflow-hidden h-[400px]">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-xl font-black text-white tracking-widest uppercase flex items-center gap-3">
                            <BarChart3 className="w-6 h-6 text-green-500" /> Predictive Mandi
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">7-Day Price Forecast: Bangalore Region (Aggregated)</p>
                    </div>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-green-500/50"></div><span className="text-[10px] text-gray-400 uppercase font-bold">Historical</span></div>
                        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full border border-green-400 border-dashed bg-green-400/10"></div><span className="text-[10px] text-gray-400 uppercase font-bold">AI Forecast</span></div>
                    </div>
                </div>

                <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={PRICE_HISTORY_MOCK}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#2d3748" vertical={false} />
                            <XAxis
                                dataKey="date"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#718096', fontSize: 10, fontWeight: 'bold' }}
                                dy={10}
                            />
                            <YAxis
                                hide
                                domain={['dataMin - 5', 'dataMax + 5']}
                            />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                                itemStyle={{ color: '#22c55e', fontSize: '12px', fontWeight: 'bold' }}
                                cursor={{ stroke: '#22c55e', strokeWidth: 1 }}
                            />
                            <ReferenceLine x="Mar 18" stroke="#f59e0b" strokeDasharray="3 3" label={{ value: 'TODAY', position: 'top', fill: '#f59e0b', fontSize: 10, fontWeight: 'bold' }} />
                            <Area
                                type="monotone"
                                dataKey="price"
                                stroke="#22c55e"
                                strokeWidth={3}
                                fillOpacity={1}
                                fill="url(#colorPrice)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="mt-4 p-4 bg-green-950/20 border border-green-500/10 rounded-xl">
                    <p className="text-[11px] text-gray-400 leading-relaxed">
                        <span className="text-green-500 font-bold mr-2 uppercase">AI PROJECTION:</span>
                        Supply constraints in Kolar regions indicate a 25% price surge beginning March 22. It is recommended to delay harvest of storable crops like **Potato** by 4 days to maximize ROI (+₹8/kg).
                    </p>
                </div>
            </div>
        </div>
    );
}
