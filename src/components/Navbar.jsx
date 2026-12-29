import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { 
  Sparkles, 
  ShoppingBag, 
  Heart, 
  Award, 
  Search, 
  MapPin, 
  Flame, 
  Bot, 
  ChevronDown,
  User,
  LogOut,
  ShieldCheck
} from "lucide-react";

export default function Navbar() {
  const {
    isHealthMode,
    toggleHealthMode,
    cart,
    cartTotal,
    userPoints,
    streakDays,
    searchQuery,
    setSearchQuery,
    selectedCity,
    selectedLocality,
    currentUser,
    setIsAuthModalOpen,
    logout,
    setIsLocationModalOpen,
    setIsCartOpen,
    setIsRewardsOpen,
    setIsAIAssistantOpen
  } = useApp();

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#0B0F19]/90 border-b border-white/10 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row 1: Fixed Top Bar (Logo, Search, Cart) */}
        <div className="h-16 flex items-center gap-3">

          {/* Logo */}
          <div
            className="flex items-center cursor-pointer group shrink-0"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img
              src="/logo.png.png"
              alt="SmartPlate"
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </div>

          {/* Search Bar (Visible on All) */}
          <div className="flex-1 relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder={isHealthMode ? "Search Ayurveda..." : "Search Biryani..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500/50 transition-all"
            />
          </div>

          {/* Cart Button (Fixed) */}
          <button
            onClick={() => setIsCartOpen(true)}
            className={`relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-bold transition-all duration-300 shadow-lg cursor-pointer shrink-0 ${
              totalCartItems > 0
                ? isHealthMode
                  ? "bg-gradient-to-r from-teal-500 to-emerald-600 text-slate-950"
                  : "bg-gradient-to-r from-orange-500 to-rose-500 text-white"
                : "bg-slate-900/60 border border-slate-800 text-slate-400"
            }`}
          >
            <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white text-slate-950 text-[9px] font-black flex items-center justify-center shadow-md">
                {totalCartItems}
              </span>
            )}
          </button>
        </div>

        {/* Row 2: Scrolling Sub-bar (Location & Other Features) */}
        <div className="h-14 flex items-center gap-2 overflow-x-auto scrollbar-none scroll-smooth pb-2">
          
          {/* Location Picker */}
          <button
            onClick={() => setIsLocationModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-orange-500/30 text-left transition-all cursor-pointer shadow-sm group shrink-0 min-w-0"
          >
            <MapPin className="w-3 h-3 text-orange-400" />
            <div className="max-w-[100px] xs:max-w-[140px] truncate">
              <span className="font-bold text-slate-100 text-[10px] sm:text-xs truncate block">{selectedLocality}</span>
            </div>
            <ChevronDown className="w-2.5 h-2.5 text-slate-500" />
          </button>

          {/* HEALTH MODE */}
          <button
            onClick={toggleHealthMode}
            className={`relative flex items-center gap-2 px-3 py-1.5 rounded-xl transition-all duration-300 border shadow-sm cursor-pointer shrink-0 ${
              isHealthMode
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                : "bg-slate-900/40 text-slate-400 border-slate-800"
            }`}
          >
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              {isHealthMode ? "Ayurveda On 🥗" : "Health Mode"}
            </span>
          </button>

          {/* AI BUTTON */}
          <button
            onClick={() => setIsAIAssistantOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-600/10 border border-purple-500/20 text-purple-400 font-bold text-[10px] sm:text-xs shadow-sm hover:scale-105 transition-all cursor-pointer shrink-0"
          >
            <Bot className="w-3.5 h-3.5" />
            <span>Desi AI</span>
          </button>

          {/* REWARDS */}
          <button
            onClick={() => setIsRewardsOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] sm:text-xs font-bold transition-all hover:scale-105 cursor-pointer shrink-0"
          >
            <Award className="w-3.5 h-3.5" />
            <span>{userPoints} Pts</span>
          </button>

          {/* PROFILE */}
          {currentUser ? (
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 px-2 py-1 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-orange-500/30 transition-all cursor-pointer shrink-0"
            >
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-6 h-6 rounded-lg object-cover border border-orange-500/40"
              />
              <span className="text-[10px] sm:text-xs font-bold text-slate-200">{currentUser.name.split(" ")[0]}</span>
            </button>
          ) : (
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 font-bold text-[10px] sm:text-xs transition-all cursor-pointer shrink-0"
            >
              <User className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          {/* Profile Dropdown (Positioned absolutely) */}
          {isProfileOpen && currentUser && (
            <div
              className="fixed right-4 top-32 w-64 p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-3 z-50 animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-2xl object-cover border border-orange-500"
                />
                <div className="truncate">
                  <h4 className="font-extrabold text-white text-xs truncate">{currentUser.name}</h4>
                  <span className="text-[10px] text-slate-400 block truncate">{currentUser.phone}</span>
                </div>
              </div>
              <button
                onClick={() => { logout(); setIsProfileOpen(false); }}
                className="w-full py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs flex items-center justify-center gap-2 border border-rose-500/30 transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </header>
  );
}
