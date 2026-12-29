import React, { useState, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { 
  ShieldCheck, 
  Smartphone, 
  CreditCard, 
  QrCode, 
  X, 
  Check, 
  Clock, 
  Sparkles, 
  ArrowRight, 
  ExternalLink,
  Copy,
  Lock,
  Building2,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import confetti from "canvas-confetti";

export default function PaymentGatewayModal() {
  const {
    isPaymentModalOpen,
    setIsPaymentModalOpen,
    cartTotal,
    placeOrder,
    userAddress,
    selectedCity,
    selectedLocality
  } = useApp();

  const [paymentTab, setPaymentTab] = useState("upi_apps"); // 'upi_apps' | 'upi_qr' | 'upi_id' | 'netbanking' | 'cards' | 'cod'
  const [selectedUpiApp, setSelectedUpiApp] = useState("gpay");
  const [upiIdInput, setUpiIdInput] = useState("");
  const [selectedBank, setSelectedBank] = useState("hdfc");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaymentSuccess, setIsPaymentSuccess] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(299); // 4:59 min
  const [showSimulatedPush, setShowSimulatedPush] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Timer countdown for UPI QR
  useEffect(() => {
    if (!isPaymentModalOpen) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isPaymentModalOpen]);

  if (!isPaymentModalOpen) return null;

  const formatTimer = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const upiId = "smartplate.pay@icici";
  const upiIntentString = `upi://pay?pa=${upiId}&pn=SmartPlateDesi&am=${cartTotal.toFixed(0)}&cu=INR&tn=SmartPlate%20Order`;

  // Trigger bank approval simulation
  const handleTriggerBankPayment = (appName = "Google Pay") => {
    setShowSimulatedPush(true);
  };

  // Complete Payment and Place Order
  const handleApproveBankPayment = () => {
    setIsProcessing(true);
    setShowSimulatedPush(false);

    setTimeout(() => {
      setIsProcessing(false);
      setIsPaymentSuccess(true);
      
      try {
        confetti({
          particleCount: 150,
          spread: 90,
          origin: { y: 0.5 },
          colors: ["#10B981", "#38BDF8", "#F59E0B", "#FF5722"]
        });
      } catch (e) {}

      setTimeout(() => {
        setIsPaymentModalOpen(false);
        setIsPaymentSuccess(false);
        placeOrder({
          address: userAddress,
          notes: "Paid via UPI / Banking App",
          speed: "priority",
          payment: selectedUpiApp
        });
      }, 1200);
    }, 1500);
  };

  const handleCopyUpiString = () => {
    navigator.clipboard?.writeText(upiIntentString);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2500);
  };

  const UPI_APPS = [
    { id: "gpay", name: "Google Pay (GPay)", color: "from-blue-500 to-indigo-600", icon: "🟢" },
    { id: "phonepe", name: "PhonePe UPI", color: "from-purple-600 to-indigo-700", icon: "🟣" },
    { id: "paytm", name: "Paytm Payments", color: "from-sky-500 to-blue-600", icon: "🔷" },
    { id: "bhim", name: "BHIM Government UPI", color: "from-emerald-500 to-teal-600", icon: "🇮🇳" },
    { id: "cred", name: "CRED Pay (Cashback)", color: "from-slate-800 to-slate-950", icon: "💎" },
    { id: "amazon", name: "Amazon Pay UPI", color: "from-amber-500 to-orange-600", icon: "📦" }
  ];

  const POPULAR_BANKS = [
    { id: "hdfc", name: "HDFC Bank", logo: "🏦" },
    { id: "sbi", name: "State Bank of India (SBI)", logo: "🏛️" },
    { id: "icici", name: "ICICI Bank", logo: "🏢" },
    { id: "axis", name: "Axis Bank", logo: "🏬" },
    { id: "kotak", name: "Kotak Mahindra Bank", logo: "🏪" },
    { id: "pnb", name: "Punjab National Bank", logo: "🏛️" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-emerald-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-emerald-950/40 max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-950/90 via-slate-900 to-teal-950/90 border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/20">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-white text-base sm:text-lg">Indian Banking & UPI Gateway</h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono font-black px-2 py-0.5 rounded-full border border-emerald-500/30">
                  NPCI 256-bit Encrypted
                </span>
              </div>
              <p className="text-xs text-slate-400">Pay securely with Google Pay, PhonePe, Paytm, or NetBanking</p>
            </div>
          </div>

          <button
            onClick={() => setIsPaymentModalOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Amount Payable Highlight Bar */}
        <div className="px-6 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-300">
            <span>Order Total:</span>
            <span className="font-mono text-xl font-black text-emerald-400">₹{cartTotal.toFixed(0)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero Convenience Fee</span>
          </div>
        </div>

        {/* Main Payment Tabs & Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Left Navigation Sidebar */}
          <div className="w-full md:w-52 bg-slate-950/80 border-b md:border-b-0 md:border-r border-slate-800 p-2 sm:p-3 flex md:flex-col gap-1 overflow-x-auto">
            {[
              { id: "upi_apps", label: "UPI Apps (GPay)", icon: Smartphone },
              { id: "upi_qr", label: "Scan UPI QR Code", icon: QrCode },
              { id: "upi_id", label: "Enter UPI ID", icon: ExternalLink },
              { id: "netbanking", label: "NetBanking", icon: Building2 },
              { id: "cards", label: "Cards & RuPay", icon: CreditCard }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = paymentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setPaymentTab(tab.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all text-left cursor-pointer ${
                    isActive
                      ? "bg-emerald-500 text-slate-950 shadow-md font-black"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Content Panels */}
          <div className="flex-1 p-5 sm:p-6 overflow-y-auto space-y-4">
            
            {/* TAB 1: 1-CLICK UPI APPS (Google Pay / PhonePe / Paytm) */}
            {paymentTab === "upi_apps" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-white text-sm">Select Your Preferred UPI App</h4>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                    Instant App Redirect
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {UPI_APPS.map((app) => {
                    const isSelected = selectedUpiApp === app.id;
                    return (
                      <div
                        key={app.id}
                        onClick={() => setSelectedUpiApp(app.id)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between shadow-md ${
                          isSelected
                            ? "bg-slate-800 border-emerald-400 text-white ring-1 ring-emerald-400"
                            : "bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{app.icon}</span>
                          <div>
                            <span className="font-black text-xs block">{app.name}</span>
                            <span className="text-[10px] text-slate-400">1-Tap Direct Checkout</span>
                          </div>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Direct Launch Button */}
                <div className="pt-3">
                  <button
                    onClick={() => handleTriggerBankPayment("Google Pay")}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/30 hover:scale-102 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Pay ₹{cartTotal.toFixed(0)} with {UPI_APPS.find(a => a.id === selectedUpiApp)?.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-[11px] text-slate-500 block text-center mt-2">
                    Click to launch your banking app and approve payment
                  </span>
                </div>
              </div>
            )}

            {/* TAB 2: DYNAMIC UPI QR CODE */}
            {paymentTab === "upi_qr" && (
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5" />
                  <span>QR Code expires in <strong className="font-mono">{formatTimer(timerSeconds)}</strong></span>
                </div>

                {/* SVG Visual UPI QR Code */}
                <div className="p-4 rounded-3xl bg-white border-4 border-emerald-500 shadow-2xl flex flex-col items-center">
                  <svg className="w-44 h-44" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* QR Code Matrix Elements */}
                    <rect width="100" height="100" fill="white" />
                    {/* Top Left Marker */}
                    <rect x="10" y="10" width="24" height="24" rx="4" fill="#0B0F19" />
                    <rect x="14" y="14" width="16" height="16" rx="2" fill="white" />
                    <rect x="18" y="18" width="8" height="8" fill="#10B981" />
                    {/* Top Right Marker */}
                    <rect x="66" y="10" width="24" height="24" rx="4" fill="#0B0F19" />
                    <rect x="70" y="14" width="16" height="16" rx="2" fill="white" />
                    <rect x="74" y="18" width="8" height="8" fill="#10B981" />
                    {/* Bottom Left Marker */}
                    <rect x="10" y="66" width="24" height="24" rx="4" fill="#0B0F19" />
                    <rect x="14" y="70" width="16" height="16" rx="2" fill="white" />
                    <rect x="18" y="74" width="8" height="8" fill="#10B981" />
                    {/* Center Pattern & Dots */}
                    <rect x="42" y="42" width="16" height="16" rx="3" fill="#0B0F19" />
                    <rect x="46" y="46" width="8" height="8" fill="#F59E0B" />
                    <circle cx="44" cy="20" r="3" fill="#0B0F19" />
                    <circle cx="56" cy="20" r="3" fill="#0B0F19" />
                    <circle cx="44" cy="80" r="3" fill="#0B0F19" />
                    <circle cx="56" cy="80" r="3" fill="#0B0F19" />
                    <circle cx="80" cy="44" r="3" fill="#0B0F19" />
                    <circle cx="80" cy="56" r="3" fill="#0B0F19" />
                    <circle cx="20" cy="44" r="3" fill="#0B0F19" />
                    <circle cx="20" cy="56" r="3" fill="#0B0F19" />
                  </svg>
                  <div className="flex items-center gap-1.5 mt-2 text-[11px] font-extrabold text-slate-950 font-mono">
                    <span>Scan with any UPI App (GPay / PhonePe / Paytm)</span>
                  </div>
                </div>

                <div className="text-xs text-slate-300">
                  <span>UPI VPA: <strong className="font-mono text-emerald-400">{upiId}</strong></span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyUpiString}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    {copiedUpi ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedUpi ? "Copied UPI Link!" : "Copy UPI Link"}</span>
                  </button>

                  <button
                    onClick={() => handleTriggerBankPayment("UPI QR")}
                    className="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition-all cursor-pointer shadow-md"
                  >
                    Simulate Paid on Phone &rarr;
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: ENTER UPI ID */}
            {paymentTab === "upi_id" && (
              <div className="space-y-4">
                <h4 className="font-extrabold text-white text-sm">Pay via UPI Virtual Payment Address (VPA)</h4>
                <p className="text-xs text-slate-400">
                  Enter your VPA (e.g. <span className="font-mono text-emerald-400">yourname@oksbi</span>, <span className="font-mono text-emerald-400">9845012890@paytm</span>) to receive a payment notification on your banking app.
                </p>

                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="e.g. rahul@okaxis or mobile@ybl"
                    value={upiIdInput}
                    onChange={(e) => setUpiIdInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl bg-slate-950 border border-slate-800 text-sm text-white font-mono placeholder-slate-600 focus:outline-none focus:border-emerald-500"
                  />
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="text-slate-500">Popular handles:</span>
                    {["@okhdfcbank", "@okaxis", "@ybl", "@paytm", "@ibl"].map((h) => (
                      <button
                        key={h}
                        onClick={() => setUpiIdInput(prev => (prev ? prev.split("@")[0] + h : "user" + h))}
                        className="text-emerald-400 hover:text-emerald-300 font-mono font-bold bg-slate-950 px-2 py-0.5 rounded border border-slate-800"
                      >
                        {h}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => handleTriggerBankPayment("UPI ID")}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-sm shadow-xl hover:scale-102 transition-all cursor-pointer"
                >
                  Verify & Request ₹{cartTotal.toFixed(0)} &rarr;
                </button>
              </div>
            )}

            {/* TAB 4: NETBANKING */}
            {paymentTab === "netbanking" && (
              <div className="space-y-4">
                <h4 className="font-extrabold text-white text-sm">Select Your Bank</h4>
                <div className="grid grid-cols-2 gap-2.5">
                  {POPULAR_BANKS.map((bank) => {
                    const isSelected = selectedBank === bank.id;
                    return (
                      <div
                        key={bank.id}
                        onClick={() => setSelectedBank(bank.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? "bg-slate-800 border-emerald-400 text-white font-bold"
                            : "bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs">
                          <span>{bank.logo}</span>
                          <span>{bank.name}</span>
                        </div>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={() => handleTriggerBankPayment("NetBanking")}
                  className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-xl transition-all cursor-pointer"
                >
                  Proceed to Bank Portal &rarr;
                </button>
              </div>
            )}

            {/* TAB 5: CARDS & RUPAY */}
            {paymentTab === "cards" && (
              <div className="space-y-3 text-xs">
                <h4 className="font-extrabold text-white text-sm">Debit / Credit / RuPay Cards</h4>
                <div>
                  <label className="text-slate-400 block mb-1">Card Number</label>
                  <input
                    type="text"
                    defaultValue="4532 •••• •••• 8492"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Expiry Date</label>
                    <input
                      type="text"
                      defaultValue="08 / 29"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 block mb-1">CVV</label>
                    <input
                      type="password"
                      defaultValue="892"
                      className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={() => handleTriggerBankPayment("Card")}
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-xl transition-all cursor-pointer mt-2"
                >
                  Pay ₹{cartTotal.toFixed(0)} via Secure OTP &rarr;
                </button>
              </div>
            )}

          </div>

        </div>

        {/* SIMULATED INCOMING BANK PUSH NOTIFICATION OVERLAY */}
        {showSimulatedPush && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fadeIn z-30">
            <div className="w-full max-w-sm p-6 rounded-3xl bg-gradient-to-b from-slate-800 to-slate-900 border border-emerald-400/50 shadow-2xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-2xl mx-auto shadow-lg shadow-emerald-500/30">
                🔔
              </div>
              <div>
                <span className="text-[10px] uppercase font-black tracking-widest text-emerald-400 block">
                  Simulated Bank Notification
                </span>
                <h4 className="font-extrabold text-white text-base mt-1">
                  Google Pay / UPI Payment Request
                </h4>
                <p className="text-xs text-slate-300 mt-1">
                  SmartPlate Desi has requested <strong className="text-emerald-400 font-mono font-black text-sm">₹{cartTotal.toFixed(0)}</strong> from your account.
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 text-left text-xs space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Merchant:</span>
                  <span className="text-white font-bold">SmartPlate Desi Private Ltd</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>UPI ID:</span>
                  <span className="font-mono text-emerald-400">{upiId}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Amount:</span>
                  <span className="font-mono text-white font-bold">₹{cartTotal.toFixed(0)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleApproveBankPayment}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Approve ₹{cartTotal.toFixed(0)} in GPay / Bank App</span>
                </button>

                <button
                  onClick={() => setShowSimulatedPush(false)}
                  className="text-xs text-slate-400 hover:text-white font-bold cursor-pointer"
                >
                  Cancel / Decline Request
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PROCESSING LOADER OVERLAY */}
        {isProcessing && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-40">
            <div className="w-16 h-16 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 animate-spin mb-4" />
            <h4 className="font-black text-white text-lg">Communicating with Banking Gateway...</h4>
            <p className="text-xs text-slate-400 mt-1">Securing tokenized UPI transaction with RBI 2FA protocol</p>
          </div>
        )}

        {/* SUCCESS CONFIRMATION OVERLAY */}
        {isPaymentSuccess && (
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-40 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-2xl font-black mb-4 shadow-xl shadow-emerald-500/40">
              ✓
            </div>
            <h4 className="font-black text-white text-xl">Payment of ₹{cartTotal.toFixed(0)} Approved!</h4>
            <p className="text-xs text-emerald-300 mt-1 font-mono">UPI Ref: UPI-IND-984218904 • Order Dispatched Live</p>
          </div>
        )}

      </div>
    </div>
  );
}
