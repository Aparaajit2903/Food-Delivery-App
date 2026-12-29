import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  Sparkles, 
  Smartphone, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  Gift, 
  ShieldCheck, 
  Heart,
  Leaf
} from "lucide-react";
import confetti from "canvas-confetti";

export default function AuthModal() {
  const {
    isAuthModalOpen,
    setIsAuthModalOpen,
    login,
    signup,
    currentUser,
    setIsLocationModalOpen
  } = useApp();

  const [authMode, setAuthMode] = useState("signin"); // 'signin' | 'signup'
  const [authMethod, setAuthMethod] = useState("phone"); // 'phone' | 'google' | 'email'
  
  // Form fields
  const [phone, setPhone] = useState("98450 12890");
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState("");
  const [name, setName] = useState("Arjun Sharma");
  const [email, setEmail] = useState("arjun.sharma@gmail.com");
  const [dietaryPreference, setDietaryPreference] = useState("all"); // 'veg' | 'nonveg' | 'ayurvedic' | 'all'
  const [isLoading, setIsLoading] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setOtpSent(true);
      setOtpInput("1234"); // Auto-fill sample OTP for convenience
    }, 600);
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const user = {
        id: "usr-" + Date.now(),
        name: name || "Desi Foodie",
        phone: "+91 " + phone,
        email: email || "user@smartplate.in",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
        dietary: dietaryPreference,
        memberSince: "August 2026"
      };

      if (authMode === "signup") {
        signup(user);
      } else {
        login(user);
      }

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}

      // Close auth modal and immediately open location modal!
      setIsAuthModalOpen(false);
      setIsLocationModalOpen(true);
    }, 800);
  };

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const googleUser = {
        id: "g-usr-8894",
        name: "Arjun Sharma",
        phone: "+91 98450 12890",
        email: "arjun.sharma@gmail.com",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
        dietary: "all",
        memberSince: "August 2026"
      };
      login(googleUser);

      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}

      setIsAuthModalOpen(false);
      setIsLocationModalOpen(true);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg animate-fadeIn">
      <div 
        className="relative w-full max-w-lg bg-slate-900 border border-orange-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-orange-950/50 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header Banner */}
        <div className="relative p-6 sm:p-7 bg-gradient-to-br from-orange-950/90 via-slate-900 to-amber-950/80 border-b border-orange-500/20 text-center overflow-hidden">
          <div className="absolute -top-12 -right-12 w-40 h-40 bg-orange-500/20 rounded-full blur-2xl" />
          <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-amber-500/20 rounded-full blur-2xl" />
          
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-orange-500 via-rose-500 to-amber-500 text-white flex items-center justify-center text-2xl mx-auto mb-3 shadow-xl shadow-orange-500/30">
              🍛
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Welcome to Smart<span className="text-orange-400">Plate</span> Desi
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xs mx-auto">
              Sign in to unlock 16+ Indian restaurants, Ayurvedic macro tracking & ₹100 Welcome Bonus!
            </p>

            {/* Welcome Perk Pill */}
            <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
              <Gift className="w-3.5 h-3.5 text-emerald-400" />
              <span>Instant +200 SmartPoints on Sign Up</span>
            </div>
          </div>

          {/* Close button if user wants to browse */}
          {currentUser && (
            <button
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Tab Switcher (Sign In vs Sign Up) */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800">
            <button
              onClick={() => { setAuthMode("signin"); setOtpSent(false); }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                authMode === "signin"
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setAuthMode("signup"); setOtpSent(false); }}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                authMode === "signup"
                  ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Create Account
            </button>
          </div>

          {/* 1-Click Google Sign In */}
          <button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-3 transition-all shadow-md cursor-pointer hover:scale-102"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="h-[1px] bg-slate-800 flex-1" />
            <span className="text-[11px] font-bold text-slate-500 uppercase">Or with mobile number</span>
            <div className="h-[1px] bg-slate-800 flex-1" />
          </div>

          {/* Phone Number + OTP Form */}
          {!otpSent ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              {authMode === "signup" && (
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Full Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. Arjun Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Indian Mobile Number</label>
                <div className="flex gap-2">
                  <span className="px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm font-bold text-slate-300 flex items-center">
                    🇮🇳 +91
                  </span>
                  <input
                    type="tel"
                    placeholder="Enter 10-digit number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white font-mono placeholder-slate-600 focus:outline-none focus:border-orange-500"
                    required
                  />
                </div>
              </div>

              {authMode === "signup" && (
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Dietary Preference</label>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    {[
                      { id: "all", label: "All Desi", icon: "✨" },
                      { id: "veg", label: "Pure Veg", icon: "🌱" },
                      { id: "ayurvedic", label: "Ayurveda", icon: "🥗" }
                    ].map((d) => (
                      <button
                        type="button"
                        key={d.id}
                        onClick={() => setDietaryPreference(d.id)}
                        className={`p-2 rounded-xl border transition-all cursor-pointer ${
                          dietaryPreference === d.id
                            ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold"
                            : "bg-slate-950 border-slate-800 text-slate-400"
                        }`}
                      >
                        <span className="block text-sm mb-0.5">{d.icon}</span>
                        <span>{d.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading || !phone.trim()}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-rose-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-black text-sm shadow-xl shadow-orange-500/30 hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <span>{isLoading ? "Sending OTP..." : "Send Verification OTP"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* OTP Screen */
            <form onSubmit={handleVerifyOtp} className="space-y-4 animate-fadeIn">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-emerald-500/30 text-center">
                <span className="text-xs text-slate-300 block">
                  OTP sent to <strong className="text-white font-mono">+91 {phone}</strong>
                </span>
                <span className="text-[11px] text-emerald-400 font-mono font-bold mt-1 block">
                  (Sample OTP auto-filled: 1234)
                </span>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1 text-center">
                  Enter 4-Digit OTP Code
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="w-full text-center tracking-[1em] font-mono text-2xl font-black py-3 rounded-2xl bg-slate-950 border border-emerald-500 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                  required
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => setOtpSent(false)}
                  className="hover:text-white underline cursor-pointer"
                >
                  Change Phone Number
                </button>
                <button
                  type="button"
                  onClick={() => setOtpInput("1234")}
                  className="text-orange-400 font-bold hover:underline cursor-pointer"
                >
                  Resend OTP
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading || otpInput.length < 4}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/30 hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>{isLoading ? "Verifying..." : "Verify & Proceed to Location"}</span>
              </button>
            </form>
          )}
        </div>

        {/* Footer Terms */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 text-center text-[10px] text-slate-500">
          By signing in, you agree to SmartPlate Desi's Terms of Service & Privacy Policy.
        </div>

      </div>
    </div>
  );
}
