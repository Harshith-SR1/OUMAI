"use client";

import { useEffect, useState } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer } from "recharts";

const CROP_DATA = [
    {
        crop: "Tomato",
        price: "₹25/kg",
        trend: "down",
        history: [
            { v: 32 }, { v: 28 }, { v: 30 }, { v: 24 }, { v: 26 }, { v: 22 }, { v: 25 }
        ]
    },
    {
        crop: "Onion",
        price: "₹50/kg",
        trend: "up",
        history: [
            { v: 42 }, { v: 45 }, { v: 48 }, { v: 46 }, { v: 49 }, { v: 52 }, { v: 50 }
        ]
    },
    {
        crop: "Potato",
        price: "₹30/kg",
        trend: "stable",
        history: [
            { v: 30 }, { v: 31 }, { v: 29 }, { v: 30 }, { v: 30 }, { v: 31 }, { v: 30 }
        ]
    }
];

export default function LivePriceFeed() {
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-IN', {
            hour12: false,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    };

    return (
        <div className="space-y-4 flex-1">
            <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">Real-Time Market Data</span>
                <span className="text-[10px] text-yellow-500 font-mono font-bold">LST UPDATED: {formatTime(currentTime)}</span>
            </div>

            {CROP_DATA.map((item, idx) => (
                <div key={idx} className="bg-black/30 border border-white/5 p-4 rounded-xl flex items-center gap-4 hover:border-white/20 transition-all group">
                    {/* INDICATOR */}
                    <div className="relative flex items-center justify-center">
                        <div className={`w-2 h-2 rounded-full ${item.trend === 'up' ? 'bg-green-500 animate-pulse' : item.trend === 'down' ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'}`}></div>
                        <div className={`absolute w-4 h-4 rounded-full blur-[2px] opacity-20 ${item.trend === 'up' ? 'bg-green-500' : item.trend === 'down' ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                    </div>

                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <h4 className="font-bold text-gray-200 text-sm uppercase tracking-wider">{item.crop}</h4>
                            {item.trend === 'up' ? <TrendingUp className="w-3 h-3 text-green-500" /> : item.trend === 'down' ? <TrendingDown className="w-3 h-3 text-red-500" /> : <Minus className="w-3 h-3 text-yellow-500" />}
                        </div>
                        <p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mt-0.5">Bangalore Mandi</p>
                    </div>

                    {/* SPARKLINE */}
                    <div className="w-20 h-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={item.history}>
                                <Area
                                    type="monotone"
                                    dataKey="v"
                                    stroke={item.trend === 'up' ? '#22c55e' : item.trend === 'down' ? '#ef4444' : '#eab308'}
                                    fill={item.trend === 'up' ? '#22c55e' : item.trend === 'down' ? '#ef4444' : '#eab308'}
                                    fillOpacity={0.1}
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="text-right pl-2 border-l border-white/5">
                        <span className="block text-lg font-black text-white leading-none">{item.price}</span>
                        <span className={`text-[8px] font-black uppercase tracking-widest ${item.trend === 'up' ? 'text-green-500/80' : item.trend === 'down' ? 'text-red-500/80' : 'text-yellow-500/80'}`}>
                            {item.trend === 'up' ? '+4.2%' : item.trend === 'down' ? '-1.8%' : 'STABLE'}
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}
