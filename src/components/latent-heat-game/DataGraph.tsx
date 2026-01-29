import React from "react";
import { motion } from "framer-motion";

interface DataPoint {
  time: number;
  temp: number;
}

interface DataGraphProps {
  data: DataPoint[];
}

export function DataGraph({ data }: DataGraphProps) {
  const maxPoints = 100;
  const displayData = data.slice(-maxPoints);
  
  const width = 400;
  const height = 200;
  const padding = 30;

  const xScale = (t: number) => {
    if (data.length === 0) return padding;
    const minT = displayData[0].time;
    const maxT = displayData[displayData.length - 1].time;
    const range = maxT - minT || 1;
    return padding + ((t - minT) / range) * (width - 2 * padding);
  };

  const yScale = (temp: number) => {
    // Map -20 to 120 range
    const minTemp = -20;
    const maxTemp = 120;
    const range = maxTemp - minTemp;
    return height - padding - ((temp - minTemp) / range) * (height - 2 * padding);
  };

  const points = displayData.map(d => `${xScale(d.time)},${yScale(d.temp)}`).join(" ");

  return (
    <div className="w-full bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-xs font-bold uppercase tracking-tighter text-slate-500">Heating Curve</h3>
        <span className="text-[10px] font-mono text-slate-400">Temp (°C) vs Time</span>
      </div>
      
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        {/* Grid lines */}
        <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="currentColor" className="text-blue-500/20" strokeDasharray="4" />
        <line x1={padding} y1={yScale(100)} x2={width - padding} y2={yScale(100)} stroke="currentColor" className="text-red-500/20" strokeDasharray="4" />
        
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="currentColor" className="text-slate-300 dark:text-slate-700" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="currentColor" className="text-slate-300 dark:text-slate-700" />

        {/* Labels */}
        <text x={padding - 5} y={yScale(0)} className="text-[10px] fill-blue-500 font-mono" textAnchor="end" dominantBaseline="middle">0°</text>
        <text x={padding - 5} y={yScale(100)} className="text-[10px] fill-red-500 font-mono" textAnchor="end" dominantBaseline="middle">100°</text>

        {/* Data Path */}
        {data.length > 1 && (
          <polyline
            points={points}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            strokeLinejoin="round"
            className="transition-all duration-300"
          />
        )}

        {/* Current Point */}
        {displayData.length > 0 && (
          <motion.circle
            cx={xScale(displayData[displayData.length - 1].time)}
            cy={yScale(displayData[displayData.length - 1].temp)}
            r="4"
            className="fill-primary"
            initial={false}
          />
        )}
      </svg>
      
      <div className="mt-2 flex gap-4 text-[10px] font-mono text-slate-400">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-blue-500/20" /> Melting Pt
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-red-500/20" /> Boiling Pt
        </div>
      </div>
    </div>
  );
}