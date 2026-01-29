import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cloud, Droplets, Snowflake } from "lucide-react";

interface SubstanceVisualizerProps {
  phase: "solid" | "melting" | "liquid" | "boiling" | "gas";
  temperature: number;
}

export function SubstanceVisualizer({ phase, temperature }: SubstanceVisualizerProps) {
  // Vibration amplitude based on proximity to phase change
  const vibrationFactor = temperature < 0 ? (temperature + 20) / 20 : temperature < 100 ? (temperature / 100) : (temperature - 100) / 25;

  return (
    <div className="relative w-full h-64 bg-slate-100 dark:bg-slate-900 rounded-xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 flex items-center justify-center">
      {/* Background Atmosphere */}
      <div 
        className="absolute inset-0 transition-colors duration-1000"
        style={{ 
          backgroundColor: temperature > 100 
            ? "rgba(239, 68, 68, 0.1)" 
            : temperature < 0 
            ? "rgba(59, 130, 246, 0.1)" 
            : "transparent" 
        }}
      />

      {/* Visual Representation */}
      <AnimatePresence mode="wait">
        {phase === "solid" && (
          <motion.div
            key="solid"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="grid grid-cols-3 gap-2">
              {[...Array(9)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    x: [0, vibrationFactor * 5 * (Math.random() - 0.5), 0],
                    y: [0, vibrationFactor * 5 * (Math.random() - 0.5), 0],
                    rotate: [0, vibrationFactor * 10 * (Math.random() - 0.5), 0]
                  }}
                  transition={{ repeat: Infinity, duration: 0.1 }}
                  className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg shadow-sm border border-blue-200/50 dark:border-blue-700/50 flex items-center justify-center backdrop-blur-sm"
                >
                  <Snowflake className="w-5 h-5 text-blue-400 dark:text-blue-300 opacity-60" />
                </motion.div>
              ))}
            </div>
            <span className="mt-6 text-[10px] font-black text-blue-500 dark:text-blue-400 uppercase tracking-[0.2em] bg-blue-500/10 px-3 py-1 rounded-full">Solid Crystalline Structure</span>
          </motion.div>
        )}

        {phase === "melting" && (
          <motion.div
            key="melting"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-32 h-32 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 0.9, 1], rotate: [0, 2, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-24 h-24 bg-blue-200 dark:bg-blue-600 rounded-lg blur-sm opacity-50 absolute"
              />
              <Droplets className="w-16 h-16 text-blue-400 animate-pulse" />
            </div>
            <span className="mt-4 text-sm font-bold text-blue-500 dark:text-blue-300 uppercase tracking-widest">Melting...</span>
          </motion.div>
        )}

        {phase === "liquid" && (
          <motion.div
            key="liquid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center w-full"
          >
            <div className="w-48 h-24 bg-blue-500/20 rounded-full relative overflow-hidden flex items-end justify-center">
              <motion.div
                animate={{ 
                  y: [0, -5, 0],
                  scaleX: [1, 1.05, 1]
                }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-full h-12 bg-blue-500 dark:bg-blue-600"
              />
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: -60, opacity: [0, 1, 0] }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 1 + Math.random(), 
                    delay: Math.random() * 2 
                  }}
                  className="absolute bottom-0 w-2 h-2 bg-blue-300 rounded-full"
                  style={{ left: `${20 + i * 15}%` }}
                />
              ))}
            </div>
            <span className="mt-4 text-sm font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Water (Liquid)</span>
          </motion.div>
        )}

        {phase === "boiling" && (
          <motion.div
            key="boiling"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-32 h-32 flex items-center justify-center">
              <motion.div
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.5, 0, 0.5]
                }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="absolute w-20 h-20 border-4 border-blue-400 rounded-full"
              />
              <Cloud className="w-16 h-16 text-slate-400 dark:text-slate-500" />
            </div>
            <span className="mt-4 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Boiling...</span>
          </motion.div>
        )}

        {phase === "gas" && (
          <motion.div
            key="gas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center w-full"
          >
            <div className="flex gap-4">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [-10, -30, -10],
                    x: [0, Math.sin(i) * 10, 0],
                    opacity: [0.2, 0.8, 0.2]
                  }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }}
                >
                  <Cloud className="w-12 h-12 text-slate-300 dark:text-slate-600" />
                </motion.div>
              ))}
            </div>
            <span className="mt-4 text-sm font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest">Steam (Gas)</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Thermometer Overlay */}
      <div className="absolute right-4 top-4 bottom-4 w-6 bg-slate-200 dark:bg-slate-800 rounded-full border border-slate-300 dark:border-slate-700 overflow-hidden flex flex-col-reverse">
        <motion.div 
          className="w-full bg-red-500 transition-all duration-300"
          animate={{ height: `${Math.min(100, Math.max(0, (temperature + 20) / 1.5))}%` }}
        />
        <div className="absolute inset-0 flex flex-col justify-between items-center py-2 text-[8px] font-mono text-slate-500 pointer-events-none">
          <span>120</span>
          <span>100</span>
          <span>80</span>
          <span>60</span>
          <span>40</span>
          <span>20</span>
          <span>0</span>
          <span>-20</span>
        </div>
      </div>
    </div>
  );
}