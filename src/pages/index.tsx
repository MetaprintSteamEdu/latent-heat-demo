import React from "react";
import { SEO } from "@/components/SEO";
import { GameEngine } from "@/components/latent-heat-game/GameEngine";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { Beaker, BookOpen, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background selection:bg-primary selection:text-primary-foreground">
      <SEO 
        title="Latent Heat Lab | Interactive Physics Game" 
        description="Learn about phase transitions, latent heat of fusion, and vaporization through an interactive simulation." 
      />
      
      {/* Header */}
      <header className="border-b border-border/50 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
              <Beaker className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase leading-none">Latent Heat</h1>
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Interactive Lab v1.0</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-muted-foreground mr-6">
              <a href="#" className="hover:text-primary transition-colors">Curriculum</a>
              <a href="#" className="hover:text-primary transition-colors">Formulas</a>
              <a href="#" className="hover:text-primary transition-colors">Quiz</a>
            </div>
            <ThemeSwitch />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            <GraduationCap className="w-3 h-3" /> Virtual Science Lab
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black tracking-tighter mb-4"
          >
            Explore the <span className="text-primary underline decoration-primary/20 underline-offset-8">Invisible Heat</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground leading-relaxed"
          >
            Heat isn't always about changing temperature. Use the controls below to heat the ice and discover how energy breaks molecular bonds during phase changes.
          </motion.p>
        </div>

        {/* Game Implementation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <GameEngine />
        </motion.div>

        {/* Footer Info */}
        <footer className="mt-24 pt-12 border-t border-border/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2 font-bold text-primary">
                <BookOpen className="w-5 h-5" />
                Learning Objectives
              </div>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Identify the plateau periods on a heating curve</li>
                <li>• Distinguish between sensible and latent heat</li>
                <li>• Observe particle behavior during phase transitions</li>
              </ul>
            </div>
            
            <div className="bg-muted/30 p-6 rounded-2xl md:col-span-2 flex flex-col md:flex-row gap-6 items-center">
              <div className="text-center md:text-left">
                <h4 className="font-bold mb-2">Ready for a challenge?</h4>
                <p className="text-sm text-muted-foreground">Once you've mastered the heating curve, try the cooling experiment by setting the power to negative values!</p>
              </div>
              <button className="whitespace-nowrap px-8 py-3 bg-foreground text-background font-black uppercase tracking-widest text-[10px] rounded-full hover:scale-105 transition-transform">
                Take the Quiz
              </button>
            </div>
          </div>
          
          <div className="mt-12 py-8 text-center border-t border-border/20 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
            &copy; {new Date().getFullYear()} Latent Heat Lab. Designed for Excellence in Education.
          </div>
        </footer>
      </main>
    </div>
  );
}