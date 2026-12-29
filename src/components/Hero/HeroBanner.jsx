import React from "react";
import { useApp } from "../../context/AppContext";
import { 
  Sparkles, 
  Bot, 
  Flame, 
  Percent, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Gift
} from "lucide-react";

export default function HeroBanner() {
  const { 
    isHealthMode, 
    setIsAIAssistantOpen, 
    setIsRewardsOpen,
    applyCouponCode,
    selectedCity
  } = useApp();

  const handleQuickPrompt = (prompt) => {
    setIsAIAssistantOpen(true);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mb-8 mt-4 border border-white/10 shadow-2xl transition-all duration-500">
      
      {/* Dynamic Background Gradient */}
      <div className={`absolute inset-0 transition-all duration-700 ${
        isHealthMode
          ? "bg-gradient-to-br from-emerald-950 via-[#071F1B] to-slate-950"
          : "bg-gradient-to-br from-orange-950/70 via-slate-950 to-amber-950/60"
      }`} />
      
      <div className={`absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-30 transition-all duration-700 ${
        isHealthMode ? "bg-emerald-400" : "bg-orange-500"
      }`} />
      <div className={`absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-3xl opacity-20 transition-all duration-700 ${
        isHealthMode ? "bg-teal-400" : "bg-amber-500"
      }`} />

      {/* Content Container */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
        
        {/* Left Copy & Actions */}
        <div className="max-w-2xl text-left">
          
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-slate-200 mb-4">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Serving across {selectedCity.name}</span>
            <span className="bg-orange-500/30 text-amber-300 border border-orange-500/40 px-1.5 py-0.5 rounded text-[10px] uppercase font-black">
              100% Desi
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.1] font-['Outfit']">
            {isHealthMode ? (
              <>
                Pure Ayurveda. <br />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                  High-Protein Desi
                </span> Nutrition.
              </>
            ) : (
              <>
                Craving Indian? <br />
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-rose-400 bg-clip-text text-transparent">
                  AI Orders & Delivers
                </span> In {selectedCity.name}.
              </>
            )}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl font-normal leading-relaxed">
            {isHealthMode
              ? "Discover authentic Ayurvedic sprouted bowls, stone-ground Sattu shakes, Ragi dosas, and Satvik meals with live macro gauges and pure A2 Desi Ghee."
              : "Chat with Chef Desi AI to discover regional biryanis, tandoori grills, dosas, and street chaats delivered fresh from top local kitchens."}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 mt-6">
            
            {/* Ask AI Agent */}
            <button
              onClick={() => setIsAIAssistantOpen(true)}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-sm shadow-xl shadow-purple-600/30 hover:scale-105 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <Bot className="w-5 h-5 text-purple-200" />
              <span>Talk to Chef Desi AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Claim Coupon */}
            <button
              onClick={() => setIsRewardsOpen(true)}
              className={`px-5 py-3 rounded-2xl font-extrabold text-sm border backdrop-blur-md shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer hover:scale-105 ${
                isHealthMode
                  ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/30"
                  : "bg-orange-500/20 border-orange-500/40 text-orange-300 hover:bg-orange-500/30"
              }`}
            >
              <Gift className="w-4 h-4" />
              <span>Scratch & Win Flat ₹100 OFF</span>
            </button>

          </div>

          {/* Quick AI Prompt Pills */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-400">Ask Desi AI:</span>
            {[
              "💪 High protein Indian dinner under 500 kcal",
              "🥗 Sprouted Moong Khichdi",
              "🥥 Ragi Dosa & Sambar",
              "🍚 Royal Dum Biryani"
            ].map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickPrompt(p)}
                className="text-xs px-3 py-1 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-600 text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                {p}
              </button>
            ))}
          </div>

        </div>

        {/* Right Promo Spotlight Card */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="relative p-5 rounded-3xl bg-slate-900/80 border border-white/10 backdrop-blur-xl shadow-2xl overflow-hidden group hover:border-orange-500/30 transition-all duration-500">
            
            {/* Top Tag */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  {isHealthMode ? "Ayurvedic Spotlight" : "Chef's Royal Special"}
                </span>
              </div>
              <span className="text-xs font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                ⭐ 4.9 Rating
              </span>
            </div>

            {/* Featured Dish Preview Image */}
            <div className="relative h-44 rounded-2xl overflow-hidden mb-4">
              <img
                src={isHealthMode 
                  ? "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80" 
                  : "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
                }
                alt="Featured Indian Dish"
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              
              <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-md border border-white/10 px-2.5 py-1 rounded-xl flex items-center gap-1.5 text-xs text-white font-bold">
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                <span>15-20 Min Express</span>
              </div>
            </div>

            {/* Title & Macros */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-extrabold text-white text-base">
                  {isHealthMode ? "Sprouted Moong & Quinoa Khichdi" : "Hyderabadi Shahi Dum Biryani"}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isHealthMode ? "Vedic Vitality • 380 kcal" : "Nawab's Royal House • 740 kcal"}
                </p>
              </div>
              <span className="font-black text-lg text-emerald-400 font-mono">
                {isHealthMode ? "₹249" : "₹360"}
              </span>
            </div>

            {/* Promo Coupon Button */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Use code <span className="font-mono text-amber-300 font-bold">DESI50</span></span>
              <button
                onClick={() => {
                  applyCouponCode("DESI50");
                  setIsRewardsOpen(true);
                }}
                className="text-orange-400 hover:text-orange-300 font-bold hover:underline cursor-pointer"
              >
                Apply 50% OFF &rarr;
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
