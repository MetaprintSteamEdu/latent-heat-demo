import React from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Flame, Snowflake, RotateCcw, Play, Pause } from "lucide-react";

interface LabControlsProps {
  heatPower: number;
  setHeatPower: (v: number) => void;
  isRunning: boolean;
  setIsRunning: (v: boolean) => void;
  onReset: () => void;
}

export function LabControls({ heatPower, setHeatPower, isRunning, setIsRunning, onReset }: LabControlsProps) {
  return (
    <div className="space-y-6 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Flame className={`w-5 h-5 ${heatPower > 0 ? 'text-orange-500 animate-pulse' : heatPower < 0 ? 'text-blue-500' : 'text-slate-400'}`} />
          Lab Controls
        </h2>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="icon" 
            onClick={() => setIsRunning(!isRunning)}
            className="rounded-full w-10 h-10"
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </Button>
          <Button 
            variant="outline" 
            size="icon" 
            onClick={onReset}
            className="rounded-full w-10 h-10"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
          <span className="flex items-center gap-1"><Snowflake className="w-3 h-3" /> Cooling</span>
          <span>Heating <Flame className="w-3 h-3 inline" /></span>
        </div>
        
        <Slider
          value={[heatPower]}
          onValueChange={(val) => setHeatPower(val[0])}
          min={-10}
          max={10}
          step={0.1}
          className="py-4"
        />
        
        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-slate-500">Power Output:</span>
            <span className={`text-xl font-mono font-bold ${heatPower > 0 ? 'text-orange-500' : heatPower < 0 ? 'text-blue-500' : 'text-slate-400'}`}>
              {heatPower > 0 ? '+' : ''}{heatPower.toFixed(1)} kW
            </span>
          </div>
          <p className="text-[10px] text-slate-400 mt-2 italic">
            Tip: High power speeds up the experiment, but low power lets you observe the plateaus better.
          </p>
        </div>
      </div>
    </div>
  );
}