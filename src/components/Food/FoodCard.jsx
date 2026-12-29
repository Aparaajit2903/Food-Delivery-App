import React from "react";
import { useApp } from "../../context/AppContext";
import { 
  Star, 
  Clock, 
  Flame, 
  Plus, 
  ShieldCheck, 
  Sparkles, 
  Check,
  Leaf
} from "lucide-react";

export default function FoodCard({ food }) {
  const { 
    isHealthMode, 
    addToCart, 
    setSelectedFoodDetail,
    cart
  } = useApp();

  const inCartItem = cart.find(item => item.foodId === food.id);
  const cartQuantity = inCartItem ? inCartItem.quantity : 0;

  return (
    <div className="group relative bg-slate-900/75 border border-white/10 hover:border-white/20 rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/70 flex flex-col justify-between">
      
      {/* Top Image Section */}
      <div className="relative h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedFoodDetail(food)}>
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-85" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          
          {/* Health NutriScore Badge or Chef Special */}
          <div className="flex items-center gap-1.5">
            {food.isHealthy ? (
              <span className="bg-emerald-500/90 backdrop-blur-md text-slate-950 font-black text-xs px-2.5 py-1 rounded-xl shadow-lg flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>NutriScore {food.nutriScore}</span>
              </span>
            ) : (
              food.isChefSpecial && (
                <span className="bg-orange-500/90 backdrop-blur-md text-white font-extrabold text-xs px-2.5 py-1 rounded-xl shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Chef Special</span>
                </span>
              )
            )}
          </div>

          {/* Calorie Pill */}
          <span className="bg-slate-950/80 backdrop-blur-md text-white text-xs font-black px-2.5 py-1 rounded-xl border border-white/10 flex items-center gap-1 shadow-lg">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>{food.calories} kcal</span>
          </span>
        </div>

        {/* Prep Time, Rating & Spice meter at bottom of image */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-white">
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-bold">{food.rating}</span>
            <span className="text-slate-400 text-[10px]">({food.reviewsCount})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg text-slate-300">
              {"🌶️".repeat(food.spiceLevel || 1)}
            </span>
            <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-lg text-slate-300">
              <Clock className="w-3 h-3 text-slate-400" />
              <span>{food.prepTime}</span>
            </div>
          </div>
        </div>

      </div>

      {/* Content Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          
          {/* Restaurant Subtitle */}
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
            {food.restaurantName}
          </span>

          {/* Dish Name */}
          <h3 
            onClick={() => setSelectedFoodDetail(food)}
            className="font-extrabold text-white text-base leading-snug hover:text-orange-400 transition-colors cursor-pointer line-clamp-1"
          >
            {food.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {food.description}
          </p>

          {/* Health & Dietary Badges */}
          <div className="flex flex-wrap items-center gap-1.5 mt-3">
            {food.healthBadges.slice(0, 3).map((badge, idx) => (
              <span
                key={idx}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border ${
                  isHealthMode
                    ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
                    : "bg-slate-800 text-slate-300 border-slate-700"
                }`}
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Detailed Macro Pills */}
          <div className="grid grid-cols-4 gap-1.5 mt-3.5 pt-3 border-t border-slate-800 text-center">
            <div className="bg-slate-950/60 rounded-lg py-1 px-1">
              <span className="text-[9px] text-slate-400 block uppercase font-bold">Protein</span>
              <span className="text-xs font-black text-red-400 font-mono">{food.macros.protein}g</span>
            </div>
            <div className="bg-slate-950/60 rounded-lg py-1 px-1">
              <span className="text-[9px] text-slate-400 block uppercase font-bold">Carbs</span>
              <span className="text-xs font-black text-amber-400 font-mono">{food.macros.carbs}g</span>
            </div>
            <div className="bg-slate-950/60 rounded-lg py-1 px-1">
              <span className="text-[9px] text-slate-400 block uppercase font-bold">Fat</span>
              <span className="text-xs font-black text-blue-400 font-mono">{food.macros.fat}g</span>
            </div>
            <div className="bg-slate-950/60 rounded-lg py-1 px-1">
              <span className="text-[9px] text-slate-400 block uppercase font-bold">Fiber</span>
              <span className="text-xs font-black text-emerald-400 font-mono">{food.macros.fiber}g</span>
            </div>
          </div>
        </div>

        {/* Bottom Price in ₹ & Add to Cart */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800">
          
          {/* Price in ₹ */}
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-white font-mono">
                ₹{food.price}
              </span>
              {food.originalPrice && (
                <span className="text-xs text-slate-500 line-through font-mono">
                  ₹{food.originalPrice}
                </span>
              )}
            </div>
          </div>

          {/* Quick Add / Customize */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedFoodDetail(food)}
              className="text-xs text-slate-400 hover:text-white px-2 py-1.5 rounded-xl hover:bg-slate-800 transition-all font-bold cursor-pointer"
            >
              Customize
            </button>

            <button
              onClick={() => addToCart(food)}
              className={`p-2.5 rounded-2xl font-black text-sm flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer hover:scale-108 active:scale-95 ${
                cartQuantity > 0
                  ? isHealthMode 
                    ? "bg-emerald-500 text-slate-950 shadow-emerald-500/30"
                    : "bg-orange-500 text-white shadow-orange-500/30"
                  : isHealthMode
                    ? "bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/30"
                    : "bg-orange-500/20 hover:bg-orange-500 text-orange-400 hover:text-white border border-orange-500/30"
              }`}
              title="Add to plate"
            >
              {cartQuantity > 0 ? (
                <div className="flex items-center gap-1 px-1">
                  <Check className="w-4 h-4" />
                  <span className="text-xs font-mono">{cartQuantity}</span>
                </div>
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
