import React from "react";
import { useApp } from "../../context/AppContext";
import { 
  Flame, 
  Dumbbell, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  Leaf,
  CheckCircle2
} from "lucide-react";

export default function HealthModeDashboard() {
  const {
    isHealthMode,
    cartCalories,
    cartProtein,
    userCalorieBudget,
    setUserCalorieBudget,
    dietFilter,
    setDietFilter,
    maxCalorieFilter,
    setMaxCalorieFilter
  } = useApp();

  if (!isHealthMode) return null;

  const calorieRemaining = Math.max(0, userCalorieBudget - cartCalories);
  const caloriePercent = Math.min(100, Math.round((cartCalories / userCalorieBudget) * 100));

  const DIETARY_FILTERS = [
    { id: "all", label: "All Ayurvedic", icon: "🥗" },
    { id: "highprotein", label: "Desi Protein (Sattu & Paneer)", icon: "🍗" },
    { id: "ayurvedic", label: "Millet & Sprouted Khichdi", icon: "🌾" },
    { id: "satvik", label: "100% Satvik (No Onion/Garlic)", icon: "🌿" },
    { id: "glutenfree", label: "Gluten-Free Desi Clean", icon: "🥑" }
  ];

  return (
    <div className="w-full bg-gradient-to-r from-emerald-950/90 via-teal-950/80 to-emerald-900/90 border-y border-emerald-500/30 backdrop-blur-xl py-6 px-4 sm:px-6 lg:px-8 mb-8 transition-all duration-500 shadow-2xl shadow-emerald-950/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title with Glowing Badge */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-emerald-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2">
                  🥗 Ayurvedic Nutrition & Desi Macro Engine
                </h2>
                <span className="bg-emerald-500 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase">
                  A2 Desi Certified
                </span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-300/80">
                Crafted with super millets (Ragi, Foxtail), stone-ground Sattu, sprouted lentils & pure A2 Desi Cow Ghee.
              </p>
            </div>
          </div>

          {/* Daily Calorie Target Adjustment */}
          <div className="flex items-center gap-3 bg-slate-900/80 border border-emerald-500/30 px-4 py-2 rounded-2xl">
            <Flame className="w-4 h-4 text-emerald-400" />
            <div className="text-xs">
              <span className="text-slate-400 block font-medium">Daily Calorie Target</span>
              <span className="font-extrabold text-white text-sm">{userCalorieBudget} kcal</span>
            </div>
            <select
              value={userCalorieBudget}
              onChange={(e) => setUserCalorieBudget(Number(e.target.value))}
              className="bg-emerald-950/80 text-emerald-300 text-xs font-bold rounded-lg px-2 py-1 border border-emerald-600/40 focus:outline-none cursor-pointer"
            >
              <option value={1500}>1,500 kcal (Deficit)</option>
              <option value={1800}>1,800 kcal (Lean)</option>
              <option value={2000}>2,000 kcal (Standard)</option>
              <option value={2500}>2,500 kcal (Muscle Gain)</option>
              <option value={3000}>3,000 kcal (Athlete)</option>
            </select>
          </div>
        </div>

        {/* Live Macro Gauge & Calorie Breakdown Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-6">
          
          {/* Calorie Meter Card */}
          <div className="bg-slate-900/70 border border-emerald-500/20 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-300 font-bold mb-2">
              <span className="flex items-center gap-1.5 text-emerald-300">
                <Flame className="w-4 h-4 text-emerald-400" /> Order Calorie Impact
              </span>
              <span className="font-mono text-white">{cartCalories} / {userCalorieBudget} kcal</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  caloriePercent > 90 ? "bg-amber-500" : "bg-gradient-to-r from-emerald-500 to-teal-400"
                }`}
                style={{ width: `${caloriePercent}%` }}
              />
            </div>
            <div className="flex justify-between items-center mt-2 text-[11px] text-slate-400">
              <span>{caloriePercent}% of daily budget</span>
              <span className="text-emerald-400 font-bold">{calorieRemaining} kcal remaining</span>
            </div>
          </div>

          {/* Desi Protein Power Card */}
          <div className="bg-slate-900/70 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400 shrink-0">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <span className="text-slate-400 text-xs font-medium block">Total Plate Protein</span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-black text-white font-mono">{cartProtein}g</span>
                <span className="text-xs text-emerald-400 font-bold">
                  {cartProtein >= 30 ? "🔥 High Protein" : "Clean Protein"}
                </span>
              </div>
              <span className="text-[10px] text-slate-400">Sattu, Paneer & Lentil protein</span>
            </div>
          </div>

          {/* Ayurvedic Purity / NutriScore Badge */}
          <div className="bg-slate-900/70 border border-emerald-500/20 rounded-2xl p-4 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 font-black text-lg">
              🌿
            </div>
            <div>
              <span className="text-slate-400 text-xs font-medium block">Satvik & Dosha Balance</span>
              <span className="text-sm font-black text-white block">Tri-Dosha Harmonizing</span>
              <span className="text-[10px] text-emerald-300">0% Palm oil • 0% Refined sugars</span>
            </div>
          </div>

          {/* Max Meal Calorie Filter */}
          <div className="bg-slate-900/70 border border-emerald-500/20 rounded-2xl p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-slate-300 font-bold">
              <span>Max Meal Calories</span>
              <span className="text-emerald-400 font-mono font-black">{maxCalorieFilter} kcal</span>
            </div>
            <input
              type="range"
              min={250}
              max={800}
              step={25}
              value={maxCalorieFilter}
              onChange={(e) => setMaxCalorieFilter(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 my-2"
            />
            <span className="text-[10px] text-slate-400">Filtering dishes under {maxCalorieFilter} kcal</span>
          </div>

        </div>

        {/* Dietary Goal Quick Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Goals:
          </span>
          {DIETARY_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setDietFilter(f.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-1.5 cursor-pointer border ${
                dietFilter === f.id
                  ? "bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/30"
                  : "bg-slate-900/80 text-slate-300 border-emerald-500/20 hover:border-emerald-500/50 hover:text-white"
              }`}
            >
              <span>{f.icon}</span>
              <span>{f.label}</span>
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
