import React from "react";
import { useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import HealthModeDashboard from "./components/Health/HealthModeDashboard";
import HeroBanner from "./components/Hero/HeroBanner";
import CategoryFilter from "./components/Filters/CategoryFilter";
import FoodCard from "./components/Food/FoodCard";
import FoodDetailsModal from "./components/Food/FoodDetailsModal";
import AIAssistantModal from "./components/AI/AIAssistantModal";
import RewardsModal from "./components/Rewards/RewardsModal";
import CartDrawer from "./components/Cart/CartDrawer";
import CheckoutModal from "./components/Orders/CheckoutModal";
import PaymentGatewayModal from "./components/Payment/PaymentGatewayModal";
import LiveTrackingModal from "./components/Orders/LiveTrackingModal";
import LocationModal from "./components/Location/LocationModal";
import AuthModal from "./components/Auth/AuthModal";
import { 
  Bot, 
  Sparkles, 
  ShieldCheck, 
  Heart, 
  Flame, 
  Award, 
  Truck, 
  Leaf, 
  CheckCircle2,
  Navigation
} from "lucide-react";

export default function App() {
  const {
    filteredFoods,
    isHealthMode,
    setIsAIAssistantOpen,
    activeOrder,
    setIsTrackingOpen,
    selectedCity,
    selectedLocality,
    currentUser
  } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F19] text-slate-100 selection:bg-orange-500 selection:text-white transition-colors duration-500">
      
      {/* Auth Gate - Sign In / Sign Up Modal (always rendered, visibility controlled internally) */}
      <AuthModal />

      {/* Location Selection Modal */}
      <LocationModal />

      {/* Only show main app content when user is authenticated */}
      {currentUser ? (
        <>
          {/* Top Navbar with Location Switcher */}
          <Navbar />

          {/* Main Container */}
          <main className="flex-1 pb-24">
            
            {/* Dynamic Ayurvedic & Health Mode Dashboard */}
            <HealthModeDashboard />

            {/* Hero Showcase Banner */}
            <HeroBanner />

            {/* Category Filter & Sorting Bar */}
            <CategoryFilter />

            {/* Food Items Catalog Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Section Heading */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm ${
                    isHealthMode ? "bg-emerald-500/20 text-emerald-400" : "bg-orange-500/20 text-orange-400"
                  }`}>
                    {isHealthMode ? "🥗" : "🍛"}
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                      {isHealthMode ? "Verified Ayurvedic & High-Protein Indian Dishes" : `Authentic Indian Flavors in ${selectedCity.name}`}
                    </h2>
                    <p className="text-xs text-slate-400">
                      {isHealthMode 
                        ? "Filtered by low glycemic millets, pure A2 Desi Ghee & whole sprouted lentils" 
                        : `Delivering hot & fresh from top kitchens near ${selectedLocality}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Grid of Indian Dishes */}
              {filteredFoods.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center bg-slate-900/40 rounded-3xl border border-white/5 p-8">
                  <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-4 text-2xl">
                    🍛
                  </div>
                  <h3 className="text-lg font-bold text-white">No Indian dishes matched your criteria</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                    Try adjusting your calorie or dietary filter, or ask Chef Desi AI to recommend a custom dish!
                  </p>
                  <button
                    onClick={() => setIsAIAssistantOpen(true)}
                    className="mt-4 px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg transition-all cursor-pointer"
                  >
                    Ask Chef Desi AI &rarr;
                  </button>
                </div>
              )}

            </section>

          </main>

          {/* Floating Action Trigger for AI Concierge & Active Tracker */}
          <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
            
            {/* Active Order Live GPS Tracker Pill */}
            {activeOrder && (
              <button
                onClick={() => setIsTrackingOpen(true)}
                className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-black text-xs shadow-2xl shadow-emerald-500/40 hover:scale-105 transition-all cursor-pointer animate-bounce"
              >
                <Navigation className="w-4 h-4 animate-spin" />
                <span>Tracking {activeOrder.orderId}</span>
              </button>
            )}

            {/* Floating Chef Desi AI Button */}
            <button
              onClick={() => setIsAIAssistantOpen(true)}
              id="floating-ai-button"
              className="group relative flex items-center gap-3 px-5 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-black text-sm shadow-2xl shadow-purple-600/40 hover:shadow-purple-600/60 hover:scale-108 transition-all duration-300 cursor-pointer border border-purple-400/40"
            >
              <div className="relative">
                <Bot className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <span>Chef Desi AI</span>
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-[11px] font-mono">⚡ 2.0</span>
            </button>
          </div>

          {/* Modals & Slide-over Drawers */}
          <FoodDetailsModal />
          <AIAssistantModal />
          <RewardsModal />
          <CartDrawer />
          <CheckoutModal />
          <PaymentGatewayModal />
          <LiveTrackingModal />

          {/* Footer */}
          <footer className="bg-slate-950 border-t border-slate-900 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-400">
            <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                <span className="text-xl font-black text-white">
                  Smart<span className={isHealthMode ? "text-emerald-400" : "text-orange-500"}>Plate</span> Desi
                </span>
                <span className="text-slate-600 hidden sm:inline">|</span>
                <span>Indian Food Delivery & Ayurvedic Nutrition Engine</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <span className="flex items-center gap-1.5 text-emerald-400 whitespace-nowrap">
                  <ShieldCheck className="w-4 h-4" /> 100% FSSAI Certified Hygiene
                </span>
                <span className="flex items-center gap-1.5 text-amber-400 whitespace-nowrap">
                  <Award className="w-4 h-4" /> Instant UPI & Banking Gateway
                </span>
                <span className="flex items-center gap-1.5 text-blue-400 whitespace-nowrap">
                  <Truck className="w-4 h-4" /> Real-Time Street GPS in {selectedCity.name}
                </span>
              </div>
            </div>
          </footer>
        </>
      ) : (
        /* Unauthenticated landing - just show a dark background behind the auth modal */
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center opacity-20">
            <span className="text-6xl">🍛</span>
          </div>
        </div>
      )}

    </div>
  );
}
