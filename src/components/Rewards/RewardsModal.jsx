import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { INITIAL_COUPONS, SCRATCH_REWARDS, REWARD_TIERS } from "../../data/rewardsData";
import { 
  Award, 
  X, 
  Flame, 
  Gift, 
  Percent, 
  Copy, 
  Check, 
  Crown
} from "lucide-react";

export default function RewardsModal() {
  const {
    isRewardsOpen,
    setIsRewardsOpen,
    userPoints,
    streakDays,
    applyCouponCode,
    claimScratchReward
  } = useApp();

  const [copiedCode, setCopiedCode] = useState(null);
  const [scratchedReward, setScratchedReward] = useState(null);
  const [isScratching, setIsScratching] = useState(false);
  const canvasRef = useRef(null);

  // Scratch card canvas setup
  useEffect(() => {
    if (isRewardsOpen && canvasRef.current && !scratchedReward) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      canvas.width = 320;
      canvas.height = 130;

      const grad = ctx.createLinearGradient(0, 0, 320, 130);
      grad.addColorStop(0, "#475569");
      grad.addColorStop(0.5, "#64748B");
      grad.addColorStop(1, "#334155");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 320, 130);

      ctx.font = "bold 14px Outfit, sans-serif";
      ctx.fillStyle = "#E2E8F0";
      ctx.textAlign = "center";
      ctx.fillText("✨ Scratch to reveal Desi ₹ Voucher! ✨", 160, 70);
    }
  }, [isRewardsOpen, scratchedReward]);

  if (!isRewardsOpen) return null;

  const handleScratch = (e) => {
    if (scratchedReward) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left;
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    if (!isScratching) {
      setIsScratching(true);
      setTimeout(() => {
        const reward = SCRATCH_REWARDS[Math.floor(Math.random() * SCRATCH_REWARDS.length)];
        setScratchedReward(reward);
        claimScratchReward(reward);
      }, 1200);
    }
  };

  const handleCopyAndApply = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    applyCouponCode(code);
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-amber-950/40 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-amber-950/80 via-slate-900 to-orange-950/80 border-b border-amber-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/30">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-white text-lg sm:text-xl">SmartPlate Desi Rewards & Club</h3>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 font-black px-2 py-0.5 rounded-full border border-amber-500/30 uppercase">
                  VIP Club
                </span>
              </div>
              <p className="text-xs text-slate-400">Earn points on every ₹ spent, scratch daily prizes, and unlock discounts</p>
            </div>
          </div>

          <button
            onClick={() => setIsRewardsOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          
          {/* Top Points Wallet & Streak Counter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/20 via-slate-900 to-slate-950 border border-amber-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">Available Balance</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-white font-mono">{userPoints}</span>
                  <span className="text-xs text-amber-400 font-bold">SmartPoints</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">Worth ₹{Math.round(userPoints / 10)} in instant cart discounts</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Crown className="w-6 h-6" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-br from-rose-500/20 via-slate-900 to-slate-950 border border-rose-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-rose-300 uppercase tracking-wider block">Daily Food Streak</span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-white font-mono">{streakDays} Days</span>
                  <span className="text-xs text-rose-400 font-bold">🔥 On Fire</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">2 more orders for +200 bonus pts!</span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                <Flame className="w-6 h-6 fill-rose-500" />
              </div>
            </div>

          </div>

          {/* Interactive Scratch-to-Win Card */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-purple-500/30 text-center relative overflow-hidden">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Gift className="w-5 h-5 text-purple-400" />
              <h4 className="font-black text-white text-base">Daily Lucky Desi Scratch Card</h4>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Scratch below to reveal today's secret ₹ discount prize!
            </p>

            <div className="relative mx-auto w-[320px] h-[130px] rounded-2xl overflow-hidden border border-purple-500/40 shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-900 to-indigo-900 p-3 flex flex-col items-center justify-center text-white">
                <span className="text-2xl">🎉</span>
                <span className="font-extrabold text-sm text-amber-300">
                  {scratchedReward ? scratchedReward.rewardTitle : "🎉 ₹100 Instant Food Voucher"}
                </span>
                <span className="text-xs text-slate-200 font-mono mt-1">
                  Code: <strong className="text-white font-bold">{scratchedReward?.code || "DESI100"}</strong>
                </span>
                <span className="text-[10px] text-purple-200 mt-1">
                  +{scratchedReward?.pointsWon || 200} SmartPoints Added to Balance!
                </span>
              </div>

              {!scratchedReward && (
                <canvas
                  ref={canvasRef}
                  onMouseMove={handleScratch}
                  onTouchMove={handleScratch}
                  className="absolute inset-0 cursor-pointer scratch-container"
                />
              )}
            </div>

            {scratchedReward && (
              <button
                onClick={() => handleCopyAndApply(scratchedReward.code)}
                className="mt-3 px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                Apply Voucher Code "{scratchedReward.code}"
              </button>
            )}
          </div>

          {/* Available Coupons in ₹ */}
          <div>
            <h4 className="font-black text-white text-base mb-3 flex items-center gap-2">
              <Percent className="w-4 h-4 text-emerald-400" /> Active Promo Coupons
            </h4>
            <div className="space-y-3">
              {INITIAL_COUPONS.map((coupon) => (
                <div
                  key={coupon.code}
                  className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${coupon.color} flex items-center justify-center text-white shrink-0 shadow-md font-black text-sm`}>
                      %
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-white text-sm">{coupon.title}</span>
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white/10 text-amber-300">
                          {coupon.badge}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{coupon.description}</p>
                      <span className="text-[10px] text-slate-500">Min spend: ₹{coupon.minSpend}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopyAndApply(coupon.code)}
                    className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-black flex items-center justify-center gap-2 border border-slate-700 hover:border-orange-500 transition-all cursor-pointer shrink-0"
                  >
                    {copiedCode === coupon.code ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Applied!</span>
                      </>
                    ) : (
                      <>
                        <span>{coupon.code}</span>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Loyalty Tier Progress */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs font-bold uppercase text-slate-400 block mb-3">VIP Desi Tier Milestones</span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              {REWARD_TIERS.map((tier, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="font-extrabold text-white block">{tier.name}</span>
                  <span className="text-[10px] text-amber-400 font-mono block">{tier.minPoints} pts</span>
                  <span className="text-[9px] text-slate-400 mt-1 block">{tier.perk}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
