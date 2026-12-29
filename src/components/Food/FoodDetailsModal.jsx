import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  X, 
  Flame, 
  ShieldCheck, 
  Star, 
  AlertCircle, 
  Plus, 
  Minus, 
  Check, 
  Leaf,
  Sparkles
} from "lucide-react";

export default function FoodDetailsModal() {
  const { 
    selectedFoodDetail, 
    setSelectedFoodDetail, 
    addToCart, 
    isHealthMode 
  } = useApp();

  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [specialNotes, setSpecialNotes] = useState("");

  if (!selectedFoodDetail) return null;

  const food = selectedFoodDetail;

  const handleToggleAddon = (addon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const addonsTotal = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const addonsCalories = selectedAddons.reduce((sum, a) => sum + (a.calories || 0), 0);
  const addonsProtein = selectedAddons.reduce((sum, a) => sum + (a.protein || 0), 0);

  const totalPrice = (food.price + addonsTotal) * quantity;
  const totalCalories = (food.calories + addonsCalories) * quantity;
  const totalProtein = (food.macros.protein + addonsProtein) * quantity;

  const handleAdd = () => {
    addToCart(food, selectedAddons, specialNotes, quantity);
    setSelectedFoodDetail(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedFoodDetail(null)}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md text-white hover:bg-black flex items-center justify-center border border-white/10 transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-60 shrink-0">
          <img
            src={food.image}
            alt={food.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-orange-400 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-md border border-white/10">
                {food.restaurantName}
              </span>
              <h2 className="text-2xl font-black text-white mt-1.5">{food.name}</h2>
            </div>
            <div className="text-right">
              <span className="text-2xl font-black text-white font-mono block">
                ₹{food.price}
              </span>
              <div className="flex items-center gap-1 text-xs text-amber-400 font-bold bg-black/50 px-2 py-0.5 rounded-md mt-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span>{food.rating} ({food.reviewsCount} reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Description */}
          <p className="text-sm text-slate-300 leading-relaxed">
            {food.description}
          </p>

          {/* Macro Breakdown Card */}
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-extrabold uppercase text-slate-300 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" /> Complete Desi Macro & Nutrition Facts
              </span>
              <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                NutriScore {food.nutriScore}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Calories</span>
                <span className="text-base font-black text-white font-mono">{totalCalories}</span>
                <span className="text-[9px] text-slate-500 block">kcal</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Protein</span>
                <span className="text-base font-black text-red-400 font-mono">{totalProtein}g</span>
                <span className="text-[9px] text-slate-500 block">Sattu & Paneer</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Carbs</span>
                <span className="text-base font-black text-amber-400 font-mono">{food.macros.carbs * quantity}g</span>
                <span className="text-[9px] text-slate-500 block">Millet & Grains</span>
              </div>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Dietary Fiber</span>
                <span className="text-base font-black text-emerald-400 font-mono">{food.macros.fiber * quantity}g</span>
                <span className="text-[9px] text-slate-500 block">Gut & Digestion</span>
              </div>
            </div>
          </div>

          {/* Fresh Ingredients & Allergens */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800">
              <span className="font-extrabold text-slate-300 block mb-2 flex items-center gap-1.5">
                <Leaf className="w-3.5 h-3.5 text-emerald-400" /> Traditional Ingredients:
              </span>
              <ul className="space-y-1 text-slate-400">
                {food.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800">
              <span className="font-extrabold text-slate-300 block mb-2 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-amber-400" /> Allergens & Notes:
              </span>
              <p className="text-slate-400">
                Allergens: <span className="text-slate-200 font-semibold">{food.allergens.join(", ") || "None"}</span>
              </p>
              <p className="text-slate-400 mt-2">
                Spice Level: <span className="text-slate-200 font-semibold">{"🌶️".repeat(food.spiceLevel || 1)} ({food.spiceLevel === 1 ? "Mild" : food.spiceLevel === 2 ? "Medium Spicy" : "Desi Hot"})</span>
              </p>
            </div>
          </div>

          {/* Customizable Add-ons in ₹ */}
          {food.addons && food.addons.length > 0 && (
            <div>
              <h4 className="text-xs font-extrabold uppercase text-slate-300 tracking-wider mb-3">
                ✨ Customize Your Desi Plate
              </h4>
              <div className="space-y-2">
                {food.addons.map((addon) => {
                  const isChecked = selectedAddons.some(a => a.id === addon.id);
                  return (
                    <label
                      key={addon.id}
                      onClick={() => handleToggleAddon(addon)}
                      className={`flex items-center justify-between p-3 rounded-2xl border transition-all cursor-pointer ${
                        isChecked
                          ? "bg-orange-500/10 border-orange-500/50 text-white"
                          : "bg-slate-950/40 border-slate-800 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-5 h-5 rounded-lg border flex items-center justify-center ${
                          isChecked ? "bg-orange-500 border-orange-400 text-white" : "border-slate-700"
                        }`}>
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <div>
                          <span className="text-xs font-bold block">{addon.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            +{addon.calories} kcal • +{addon.protein}g protein
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-black font-mono text-orange-400">
                        +₹{addon.price}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Cooking Notes */}
          <div>
            <label className="text-xs font-extrabold uppercase text-slate-300 tracking-wider block mb-2">
              📝 Special Kitchen Instructions
            </label>
            <input
              type="text"
              placeholder="e.g. Less spicy, pack mint chutney separately, no onion in salad..."
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

        </div>

        {/* Modal Footer in ₹ */}
        <div className="p-4 sm:p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
          
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 px-3 py-2 rounded-2xl">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono font-black text-white text-base w-4 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Add to Plate Button */}
          <button
            onClick={handleAdd}
            className={`flex-1 py-3.5 px-6 rounded-2xl font-black text-sm text-white shadow-xl transition-all hover:scale-102 flex items-center justify-between cursor-pointer ${
              isHealthMode
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 shadow-emerald-500/20 text-slate-950"
                : "bg-gradient-to-r from-orange-500 to-rose-500 shadow-orange-500/30"
            }`}
          >
            <span>Add to Plate</span>
            <span className="font-mono text-base">₹{totalPrice}</span>
          </button>

        </div>

      </div>
    </div>
  );
}
