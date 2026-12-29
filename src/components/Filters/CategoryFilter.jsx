import React from "react";
import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/foodData";
import { ArrowUpDown, Flame, Sparkles } from "lucide-react";

export default function CategoryFilter() {
  const {
    isHealthMode,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    filteredFoods
  } = useApp();

  // In health mode, hide purely junk categories or flag them
  const availableCategories = isHealthMode
    ? CATEGORIES.filter(c => c.id !== "pizza" && c.id !== "mexican")
    : CATEGORIES;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
      
      {/* Category Pills & Sorting Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Horizontal Category Carousel */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
          {availableCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-300 shadow-md cursor-pointer border ${
                  isActive
                    ? isHealthMode
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-400 shadow-emerald-500/20 scale-105"
                      : "bg-gradient-to-r from-orange-500 to-rose-500 text-white border-orange-400 shadow-orange-500/20 scale-105"
                    : "bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white"
                }`}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right Sort Dropdown & Results Counter */}
        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
          <span className="text-xs font-semibold text-slate-400">
            <span className="text-white font-extrabold">{filteredFoods.length}</span> items found
          </span>

          <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-2 rounded-2xl text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-slate-200 font-bold focus:outline-none cursor-pointer"
            >
              <option value="popular" className="bg-slate-900 text-white">Most Popular</option>
              <option value="rating" className="bg-slate-900 text-white">Highest Rated (★ 4.8+)</option>
              <option value="protein-desc" className="bg-slate-900 text-white">Highest Protein (g)</option>
              <option value="calories-asc" className="bg-slate-900 text-white">Lowest Calories (kcal)</option>
              <option value="price-asc" className="bg-slate-900 text-white">Price: Low to High</option>
              <option value="price-desc" className="bg-slate-900 text-white">Price: High to Low</option>
            </select>
          </div>
        </div>

      </div>

    </div>
  );
}
