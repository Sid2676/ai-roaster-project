import { motion } from "framer-motion";
import { Skull, Sparkles, ExternalLink, RefreshCw } from "lucide-react";

interface ResultCardProps {
  screenshotUrl: string;
  roastRating: number;
  brutalRoast: string;
  actionableAdvice: string[];
  url: string;
  onReset: () => void;
}

export default function ResultCard({
  screenshotUrl,
  roastRating,
  brutalRoast,
  actionableAdvice,
  url,
  onReset
}: ResultCardProps) {
  // Determine color based on rating (lower is worse, meaning hotter roast)
  const isTerrible = roastRating <= 4;
  const isMediocre = roastRating > 4 && roastRating <= 7;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto mt-12 mb-20"
    >
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Screenshot & Score */}
        <div className="w-full lg:w-5/12 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass rounded-3xl p-4 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-700 bg-slate-800 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={screenshotUrl} 
                alt={`Screenshot of ${url}`} 
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
            
            <div className="mt-6 flex items-center justify-between px-2">
              <a 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-400 hover:text-slate-200 transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                <span className="text-sm truncate max-w-[200px]">{url}</span>
              </a>
              
              <div className="flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-700">
                <span className="text-slate-400 text-sm font-medium">Score:</span>
                <span className={`text-xl font-bold ${
                  isTerrible ? 'text-red-500 text-glow-red' : 
                  isMediocre ? 'text-yellow-500' : 
                  'text-green-500'
                }`}>
                  {roastRating}/10
                </span>
              </div>
            </div>
          </motion.div>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            onClick={onReset}
            className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl border border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white transition-all group"
          >
            <RefreshCw className="h-5 w-5 group-hover:rotate-180 transition-transform duration-500" />
            Roast Another Victim
          </motion.button>
        </div>

        {/* Right Column: The Roast & Advice */}
        <div className="w-full lg:w-7/12 flex flex-col gap-6">
          {/* The Roast */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-3xl p-8 relative overflow-hidden border-red-900/30"
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-600 rounded-full blur-[100px] opacity-20"></div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-red-500/10 rounded-xl">
                <Skull className="h-6 w-6 text-red-500" />
              </div>
              <h2 className="text-2xl font-bold text-white">The Brutal Roast</h2>
            </div>
            
            <div className="prose prose-invert max-w-none">
              {brutalRoast.split('\n').map((paragraph, idx) => (
                paragraph.trim() && (
                  <p key={idx} className="text-slate-300 text-lg leading-relaxed mb-4">
                    {paragraph}
                  </p>
                )
              ))}
            </div>
          </motion.div>

          {/* Constructive Advice */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-3xl p-8 relative overflow-hidden border-cyan-900/30"
          >
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-600 rounded-full blur-[100px] opacity-10"></div>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-cyan-500/10 rounded-xl">
                <Sparkles className="h-6 w-6 text-cyan-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Actionable Advice</h2>
            </div>
            
            <ul className="space-y-4">
              {actionableAdvice.map((advice, idx) => (
                <li key={idx} className="flex gap-4 p-4 rounded-2xl bg-slate-900/50 border border-slate-800">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300 pt-1">{advice}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
