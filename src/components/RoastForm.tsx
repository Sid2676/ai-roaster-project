"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Loader2, Link as LinkIcon } from "lucide-react";

interface RoastFormProps {
  onSubmit: (url: string) => void;
  isLoading: boolean;
}

const loadingMessages = [
  "Sharpening the pitchforks...",
  "Analyzing your terrible font choices...",
  "Judging your color palette...",
  "Looking for the UX...",
  "Still looking for the UX...",
  "Oof, this is going to be brutal...",
];

export default function RoastForm({ onSubmit, isLoading }: RoastFormProps) {
  const [url, setUrl] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim() && !isLoading) {
      onSubmit(url.trim());
      setMessageIndex(0);
    }
  };

  // Handle loading messages
  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 2500);
      return () => clearInterval(interval);
    }
  }, [isLoading]);

  return (
    <div className="w-full max-w-2xl mx-auto mt-12">
      <AnimatePresence mode="wait">
        {!isLoading ? (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative flex flex-col sm:flex-row items-center gap-4"
            onSubmit={handleSubmit}
          >
            <div className="relative w-full">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <LinkIcon className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="url"
                required
                placeholder="https://your-terrible-website.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-slate-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all text-lg placeholder:text-slate-500 text-slate-100 shadow-inner glass"
              />
            </div>
            
            <button
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] group whitespace-nowrap"
            >
              <Flame className="h-5 w-5 group-hover:animate-bounce" />
              Roast My Site
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-red-500 rounded-full blur-xl opacity-20 animate-pulse"></div>
              <Loader2 className="h-16 w-16 text-red-500 animate-spin relative z-10" />
            </div>
            
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-6 text-xl font-medium text-slate-300 text-center text-glow-red h-8"
            >
              {loadingMessages[messageIndex]}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
