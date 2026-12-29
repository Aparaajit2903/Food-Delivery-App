import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  MapPin, 
  Zap, 
  ShieldCheck, 
  X, 
  Clock, 
  Sparkles, 
  ArrowRight,
  CreditCard,
  Lock
} from "lucide-react";

export default function CheckoutModal() {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    setIsPaymentModalOpen,
    cartTotal,
    userAddress,
    setUserAddress,
    isHealthMode,
    selectedCity,
    selectedLocality
  } = useApp();

  const [deliverySpeed, setDeliverySpeed] = useState("priority");
  const [deliveryNotes, setDeliveryNotes] = useState("Call upon arrival, leave with security if unavailable");

  if (!isCheckoutOpen) return null;

  const handleProceedToPayment = () => {
    setIsCheckoutOpen(false);
    setIsPaymentModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-black text-white text-lg">Confirm Address & Speed</h3>
              <p className="text-xs text-slate-400">Superfast dispatch across {selectedLocality}, {selectedCity.name}</p>
            </div>
          </div>

          <button
            onClick={() => setIsCheckoutOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Delivery Address */}
          <div>
            <label className="text-xs font-extrabold uppercase text-slate-300 tracking-wider block mb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-orange-400" /> Delivery Address ({selectedLocality}, {selectedCity.name})
            </label>
            <input
              type="text"
              value={userAddress}
              onChange={(e) => setUserAddress(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-orange-500 font-medium"
            />
          </div>

          {/* Delivery Speed Options */}
          <div>
            <label className="text-xs font-extrabold uppercase text-slate-300 tracking-wider block mb-2">
              ⚡ Delivery Speed
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div
                onClick={() => setDeliverySpeed("priority")}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  deliverySpeed === "priority"
                    ? "bg-orange-500/10 border-orange-500 text-white shadow-lg"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-xs text-orange-400 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5" /> Priority Direct
                  </span>
                  <span className="text-xs font-bold font-mono">15-20 min</span>
                </div>
                <span className="text-[11px] text-slate-300 block">Dedicated Ather EV partner, insulated bag</span>
              </div>

              <div
                onClick={() => setDeliverySpeed("standard")}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                  deliverySpeed === "standard"
                    ? "bg-emerald-500/10 border-emerald-500 text-white shadow-lg"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-black text-xs text-emerald-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Eco Standard
                  </span>
                  <span className="text-xs font-bold font-mono">25-30 min</span>
                </div>
                <span className="text-[11px] text-slate-300 block">Batch eco delivery across {selectedCity.name}</span>
              </div>
            </div>
          </div>

          {/* Payment Method Notice */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xl">
                ⚡
              </div>
              <div>
                <span className="text-xs font-black text-white block">Instant UPI & Bank Gateway</span>
                <span className="text-[10px] text-slate-400">Google Pay, PhonePe, Paytm, QR Code & NetBanking</span>
              </div>
            </div>
            <Lock className="w-4 h-4 text-emerald-400" />
          </div>

          {/* Delivery Notes */}
          <div>
            <label className="text-xs font-extrabold uppercase text-slate-300 tracking-wider block mb-1">
              📦 Drop-off Instructions
            </label>
            <input
              type="text"
              value={deliveryNotes}
              onChange={(e) => setDeliveryNotes(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

        </div>

        {/* Proceed to Payment Footer */}
        <div className="p-5 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
          <div>
            <span className="text-xs text-slate-400 block">Total Payable</span>
            <span className="text-xl font-black text-white font-mono">₹{cartTotal.toFixed(0)}</span>
          </div>

          <button
            onClick={handleProceedToPayment}
            className={`flex-1 py-4 px-6 rounded-2xl font-black text-sm text-slate-950 shadow-xl hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 shadow-emerald-500/30`}
          >
            <span>Proceed to UPI / Bank Pay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
