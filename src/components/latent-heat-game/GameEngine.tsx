import React, { useState, useEffect, useRef } from "react";
import { SubstanceVisualizer } from "./SubstanceVisualizer";
import { DataGraph } from "./DataGraph";
import { LabControls } from "./LabControls";
import { motion, AnimatePresence } from "framer-motion";
import { Info, HelpCircle } from "lucide-react";

// Constants for Water
const MELTING_POINT = 0;
const BOILING_POINT = 100;
const LATENT_FUSION_CAPACITY = 100; // Energy units to melt
const LATENT_VAPOR_CAPACITY = 250;  // Energy units to boil
const HEAT_CAPACITY_RATIO = 2.5;   // Temperature rise per unit energy

export function GameEngine() {
  const [temperature, setTemperature] = useState(-20);
  const [heatPower, setHeatPower] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [energyBuffer, setEnergyBuffer] = useState(0);
  const [totalEnergy, setTotalEnergy] = useState(0);
  const [dataPoints, setDataPoints] = useState<{time: number, temp: number}[]>([]);
  const [time, setTime] = useState(0);
  const [showExplanation, setShowExplanation] = useState(true);

  const requestRef = useRef<number>(null);
  const lastTimeRef = useRef<number>(null);

  const resetGame = () => {
    setTemperature(-20);
    setHeatPower(0);
    setEnergyBuffer(0);
    setTotalEnergy(0);
    setDataPoints([]);
    setTime(0);
    setIsRunning(false);
  };

  const getPhase = () => {
    if (temperature < MELTING_POINT) return "solid";
    if (temperature === MELTING_POINT && energyBuffer < LATENT_FUSION_CAPACITY) return "melting";
    if (temperature < BOILING_POINT) return "liquid";
    if (temperature === BOILING_POINT && energyBuffer < LATENT_VAPOR_CAPACITY) return "boiling";
    return "gas";
  };

  const phase = getPhase();

  useEffect(() => {
    const tick = () => {
      if (!isRunning) return;

      const deltaEnergy = heatPower * 0.5; // Scaling factor
      
      setTemperature(prevTemp => {
        let newTemp = prevTemp;
        let newBuffer = energyBuffer;

        // 1. Heating Solid
        if (newTemp < MELTING_POINT) {
          newTemp += deltaEnergy / HEAT_CAPACITY_RATIO;
          if (newTemp >= MELTING_POINT) {
            newTemp = MELTING_POINT;
            newBuffer = 0;
          }
        } 
        // 2. Melting (Latent Heat of Fusion)
        else if (newTemp === MELTING_POINT && phase === "melting") {
          newBuffer += deltaEnergy;
          if (newBuffer >= LATENT_FUSION_CAPACITY) {
            newTemp += 0.1; // Exit plateau
            newBuffer = 0;
          } else if (newBuffer < 0) {
            newTemp -= 0.1; // Go back to solid
            newBuffer = 0;
          }
        }
        // 3. Heating Liquid
        else if (newTemp > MELTING_POINT && newTemp < BOILING_POINT) {
          newTemp += deltaEnergy / HEAT_CAPACITY_RATIO;
          if (newTemp >= BOILING_POINT) {
            newTemp = BOILING_POINT;
            newBuffer = 0;
          } else if (newTemp <= MELTING_POINT) {
            newTemp = MELTING_POINT;
            newBuffer = LATENT_FUSION_CAPACITY;
          }
        }
        // 4. Boiling (Latent Heat of Vaporization)
        else if (newTemp === BOILING_POINT && phase === "boiling") {
          newBuffer += deltaEnergy;
          if (newBuffer >= LATENT_VAPOR_CAPACITY) {
            newTemp += 0.1; // Exit plateau
            newBuffer = 0;
          } else if (newBuffer < 0) {
            newTemp -= 0.1; // Go back to liquid
            newBuffer = 0;
          }
        }
        // 5. Heating Gas
        else {
          newTemp += deltaEnergy / HEAT_CAPACITY_RATIO;
          if (newTemp <= BOILING_POINT) {
            newTemp = BOILING_POINT;
            newBuffer = LATENT_VAPOR_CAPACITY;
          }
        }

        setEnergyBuffer(newBuffer);
        setTotalEnergy(prev => prev + Math.abs(deltaEnergy));
        return Math.min(125, Math.max(-25, newTemp));
      });

      setTime(prev => prev + 1);
      setDataPoints(prev => [...prev, { time: time, temp: temperature }]);
    };

    const interval = setInterval(tick, 100);
    return () => clearInterval(interval);
  }, [isRunning, heatPower, temperature, energyBuffer, time, phase]);

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Simulation */}
      <div className="lg:col-span-7 space-y-6">
        <SubstanceVisualizer phase={phase} temperature={temperature} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Temperature</span>
            <span className="text-3xl font-mono font-black tabular-nums tracking-tighter">
              {temperature.toFixed(1)}<span className="text-sm text-slate-400 ml-1">°C</span>
            </span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Energy</span>
            <span className="text-3xl font-mono font-black tabular-nums tracking-tighter">
              {Math.floor(totalEnergy)}<span className="text-sm text-slate-400 ml-1">kJ</span>
            </span>
          </div>
          
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Phase Progress</span>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-950 rounded-full mt-2 border border-slate-200 dark:border-slate-800 overflow-hidden">
              <motion.div 
                className={`h-full ${phase === 'melting' ? 'bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]' : phase === 'boiling' ? 'bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.5)]' : 'bg-slate-300 opacity-20'}`}
                animate={{ width: phase === 'melting' ? `${(energyBuffer / LATENT_FUSION_CAPACITY) * 100}%` : phase === 'boiling' ? `${(energyBuffer / LATENT_VAPOR_CAPACITY) * 100}%` : '0%' }}
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
              />
            </div>
            <span className="text-[9px] font-bold text-slate-500 mt-2 uppercase">
              {phase === 'melting' || phase === 'boiling' ? 'Breaking Bonds' : 'Increasing Velocity'}
            </span>
          </div>
        </div>

        <DataGraph data={dataPoints} />
      </div>

      {/* Right Column: Controls & Info */}
      <div className="lg:col-span-5 space-y-6 sticky top-8">
        <LabControls 
          heatPower={heatPower} 
          setHeatPower={setHeatPower} 
          isRunning={isRunning} 
          setIsRunning={setIsRunning}
          onReset={resetGame}
        />

        <div className="bg-primary/5 border border-primary/20 p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-primary">Lab Observation</h3>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={phase}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-sm leading-relaxed text-slate-600 dark:text-slate-400"
            >
              {phase === 'solid' && "The ice is heating up. The energy you add is increasing the kinetic energy of the molecules, causing the temperature to rise."}
              {phase === 'melting' && "Notice the plateau! Even though you are adding heat, the temperature stays at 0°C. This energy (Latent Heat of Fusion) is breaking the bonds holding the ice crystals together."}
              {phase === 'liquid' && "All the ice has melted. Now, the heat energy makes the water molecules move faster, increasing the temperature again."}
              {phase === 'boiling' && "The second plateau! At 100°C, the energy (Latent Heat of Vaporization) is being used to overcome atmospheric pressure and turn water into steam."}
              {phase === 'gas' && "The water is now steam. Further heating will increase the temperature of the gaseous molecules."}
            </motion.div>
          </AnimatePresence>
        </div>

        <button 
          onClick={() => setShowExplanation(!showExplanation)}
          className="w-full flex items-center justify-between p-4 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4" />
            What is Latent Heat?
          </div>
          <motion.span animate={{ rotate: showExplanation ? 180 : 0 }}>▼</motion.span>
        </button>

        <AnimatePresence>
          {showExplanation && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 text-xs space-y-3 text-slate-500">
                <p><strong>Latent Heat</strong> is the energy released or absorbed by a body during a process that occurs without a change in temperature.</p>
                <p>In this lab, you can see this clearly on the graph as horizontal lines (plateaus) at 0°C and 100°C.</p>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Fusion:</strong> Melting Solid to Liquid</li>
                  <li><strong>Vaporization:</strong> Boiling Liquid to Gas</li>
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}