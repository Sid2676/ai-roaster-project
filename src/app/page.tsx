"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, TerminalSquare } from "lucide-react";
import RoastForm from "@/components/RoastForm";
import ResultCard from "@/components/ResultCard";

interface RoastResult {
  screenshotUrl: string;
  roastRating: number;
  brutalRoast: string;
  actionableAdvice: string[];
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RoastResult | null>(null);
  const [targetUrl, setTargetUrl] = useState("");

  const handleRoast = async (url: string) => {
    setIsLoading(true);
    setTargetUrl(url);
    
    try {
      const res = await fetch("/api/roast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to roast the website");
      }
      
      setResult(data);
    } catch (error) {
      console.error(error);
      alert(error instanceof Error ? error.message : "Something went terribly wrong.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-hidden flex flex-col items-center pt-24 px-4 pb-24">
      {/* Background gradients */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-red-900/20 via-slate-950 to-transparent pointer-events-none -z-10"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-600 rounded-full blur-[150px] opacity-20 -z-10"></div>
      <div className="absolute top-40 -left-40 w-96 h-96 bg-cyan-600 rounded-full blur-[150px] opacity-10 -z-10"></div>

      {/* Header / Nav Area */}
      <nav className="absolute top-0 inset-x-0 p-6 flex justify-between items-center z-10">
        <div className="flex items-center gap-2">
          <TerminalSquare className="h-6 w-6 text-red-500" />
          <span className="font-bold text-xl tracking-tight text-white">AI Website Roaster</span>
        </div>
        <a 
          href="https://github.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
        >
          View Source
        </a>
      </nav>

      <div className="w-full max-w-4xl mx-auto flex flex-col items-center mt-8">
        {!result ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center space-y-6 max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/30 bg-red-500/10 text-red-400 text-sm font-medium mb-4">
                <Sparkles className="h-4 w-4" />
                <span>Brutally honest UI/UX feedback powered by AI</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 leading-tight pb-2">
                Your Website <br /> Probably Sucks.
              </h1>
              
              <p className="text-xl text-slate-400 leading-relaxed max-w-2xl mx-auto">
                Enter your URL below and our merciless AI will roast your design choices, 
                judge your typography, and give you actual advice on how to fix it.
              </p>
            </motion.div>

            <RoastForm onSubmit={handleRoast} isLoading={isLoading} />
            
            {!isLoading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-20 text-slate-500 text-sm flex gap-4 items-center"
              >
                <span>Trusted by brave founders</span>
                <div className="h-1 w-1 bg-slate-700 rounded-full"></div>
                <span>Feared by bad designers</span>
              </motion.div>
            )}
          </>
        ) : (
          <ResultCard 
            screenshotUrl={result.screenshotUrl}
            roastRating={result.roastRating}
            brutalRoast={result.brutalRoast}
            actionableAdvice={result.actionableAdvice}
            url={targetUrl}
            onReset={() => setResult(null)}
          />
        )}
      </div>
    </main>
  );
}
