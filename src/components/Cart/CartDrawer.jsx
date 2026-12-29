import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  ShoppingBag, 
  X, 
  Plus, 
  Minus, 
  Trash2, 
  Flame, 
  Tag, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";

export default function CartDrawer() {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateQuantity,
    cartSubtotal,
    cartCalories,
    cartProtein,
    discountAmount,
    deliveryFee,
    tax,
    cartTotal,
    appliedCoupon,
    applyCouponCode,
    removeCoupon,
    setIsCheckoutOpen,
    isHealthMode
  } = useApp();

  const [couponInput, setCouponInput] = useState("");
  const [couponMsg, setCouponMsg] = useState(null);
  const [selectedTip, setSelectedTip] = useState(30);

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCouponCode(couponInput);
    setCouponMsg(res);
    if (res.success) {
      setCouponInput("");
    }
  };

  const grandTotal = cartTotal + selectedTip;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="absolute inset-y-0 right-0 max-w-full flex pl-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-full max-w-md bg-slate-900 border-l border-white/10 shadow-2xl flex flex-col justify-between">
          
          {/* Cart Header */}
          <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-white text-lg">Your Desi Plate</h3>
                <span className="text-xs text-slate-400 font-medium">
                  {cart.length} item{cart.length !== 1 ? "s" : ""} selected
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Nutrition Impact Bar */}
          {cart.length > 0 && (
            <div className="px-5 py-3 bg-emerald-950/40 border-b border-emerald-500/20 flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-emerald-300 font-bold">
                <Flame className="w-4 h-4 text-amber-400" />
                <span>Plate Calories:</span>
                <span className="font-mono font-black text-white">{cartCalories} kcal</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-300 font-bold">
                <span>Total Protein:</span>
                <span className="font-mono font-black text-red-400">{cartProtein}g</span>
              </div>
            </div>
          )}

          {/* Cart Items List */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <div className="w-16 h-16 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-500 mb-3">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-extrabold text-white text-base">Your plate is empty</h4>
                <p className="text-xs text-slate-400 mt-1 max-w-xs">
                  Explore royal biryanis, tandoori grills, or turn on Health Mode for Ayurvedic millet bowls!
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.cartId}
                  className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 flex flex-col gap-2.5"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-white text-sm truncate">{item.name}</h5>
                      <span className="text-[10px] text-slate-400 block truncate">{item.restaurantName}</span>
                      
                      {item.addons && item.addons.length > 0 && (
                        <div className="text-[10px] text-orange-400 mt-1">
                          + {item.addons.map(a => a.name).join(", ")}
                        </div>
                      )}

                      {item.specialNotes && (
                        <div className="text-[10px] text-slate-400 italic mt-0.5">
                          Note: "{item.specialNotes}"
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-slate-500 hover:text-rose-400 p-1 transition-colors cursor-pointer"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Quantity & Item Subtotal in ₹ */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                    <span className="text-xs text-slate-400 font-mono">
                      {item.calories * item.quantity} kcal • {(item.macros?.protein || 0) * item.quantity}g pro
                    </span>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-2 py-1 rounded-xl">
                        <button
                          onClick={() => updateQuantity(item.cartId, -1)}
                          className="text-slate-400 hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono font-bold text-xs text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartId, 1)}
                          className="text-slate-400 hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-black text-sm text-white font-mono">
                        ₹{(item.price + (item.addons ? item.addons.reduce((s, a) => s + a.price, 0) : 0)) * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Bottom Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-5 bg-slate-950 border-t border-slate-800 space-y-4">
              
              {/* Promo Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold text-emerald-300 font-mono">{appliedCoupon.code}</span>
                      <span className="text-slate-400">(-₹{discountAmount.toFixed(0)})</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-rose-400 hover:text-rose-300 font-bold text-xs cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo code (e.g. DESI50)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 font-mono uppercase"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponMsg && !appliedCoupon && (
                  <span className={`text-[10px] block mt-1 ${couponMsg.success ? "text-emerald-400" : "text-rose-400"}`}>
                    {couponMsg.message}
                  </span>
                )}
              </div>

              {/* Delivery Tip Selector in ₹ */}
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Delivery Partner Tip:</span>
                <div className="flex items-center gap-1.5">
                  {[20, 30, 50].map((tip) => (
                    <button
                      key={tip}
                      onClick={() => setSelectedTip(tip)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold cursor-pointer transition-all ${
                        selectedTip === tip
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-900 text-slate-400 hover:text-white"
                      }`}
                    >
                      ₹{tip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bill Breakdown in ₹ */}
              <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>Item Subtotal</span>
                  <span className="font-mono text-slate-200">₹{cartSubtotal.toFixed(0)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Desi Promo Discount</span>
                    <span className="font-mono">-₹{discountAmount.toFixed(0)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-mono text-slate-200">₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>GST & Restaurant Charges (5%)</span>
                  <span className="font-mono text-slate-200">₹{tax}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-white pt-2 border-t border-slate-800">
                  <span>Total Amount</span>
                  <span className="font-mono text-lg text-emerald-400">₹{grandTotal.toFixed(0)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className={`w-full py-4 rounded-2xl font-black text-sm shadow-xl hover:scale-102 transition-all flex items-center justify-between px-6 cursor-pointer ${
                  isHealthMode
                    ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-emerald-500/20"
                    : "bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-orange-500/30"
                }`}
              >
                <span>Proceed to Pay</span>
                <span className="font-mono flex items-center gap-1">
                  ₹{grandTotal.toFixed(0)} <ArrowRight className="w-4 h-4" />
                </span>
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
