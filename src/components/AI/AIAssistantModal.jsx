import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { processAIChatMessage } from "../../services/aiService";
import { 
  Bot, 
  X, 
  Send, 
  Mic, 
  MicOff, 
  Sparkles, 
  Plus, 
  Flame, 
  ShieldCheck,
  RefreshCw
} from "lucide-react";

export default function AIAssistantModal() {
  const {
    isAIAssistantOpen,
    setIsAIAssistantOpen,
    isHealthMode,
    setIsHealthMode,
    addToCart,
    setIsRewardsOpen,
    cartCalories,
    userPoints,
    selectedCity
  } = useApp();

  const [messages, setMessages] = useState([
    {
      id: "m-init",
      sender: "ai",
      text: `🙏 **Namaste! I'm Chef Desi AI**, your Indian nutrition & food concierge in **${selectedCity.name}**.\n\nTell me what you're craving, ask for high-protein Indian options (Sattu, Paneer, Tandoori), or ask for Ayurvedic meal planning!`,
      suggestedFoods: null,
      quickReplies: [
        "💪 High protein Indian dinner under 500 kcal",
        "🥗 Ayurvedic Sprouted Moong Khichdi",
        "🥥 South Indian Ragi Dosa & Filter Kaapi",
        "🍚 Royal Dum Biryani",
        "🎁 Give me a discount coupon code"
      ]
    }
  ]);

  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isAIAssistantOpen) {
      scrollToBottom();
    }
  }, [messages, isAIAssistantOpen, isTyping]);

  if (!isAIAssistantOpen) return null;

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      const response = await processAIChatMessage(query, {
        isHealthMode,
        cartCalories,
        points: userPoints,
        city: selectedCity.name
      });

      if (response.action) {
        if (response.action.type === "SET_HEALTH_MODE") {
          setIsHealthMode(response.action.value);
        } else if (response.action.type === "OPEN_REWARDS") {
          setIsRewardsOpen(true);
        }
      }

      const aiMsg = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: response.text,
        suggestedFoods: response.suggestedFoods || null,
        nutritionInsight: response.nutritionInsight || null,
        quickReplies: response.quickReplies || []
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: "ai",
          text: "Sorry, I had a brief hiccup. Try asking for high protein Indian meals or Ayurvedic bowls!"
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleSpeechSimulation = () => {
    if (!isListening) {
      setIsListening(true);
      setTimeout(() => {
        setIsListening(false);
        handleSendMessage("Suggest high protein Indian dinner under 500 calories");
      }, 2200);
    } else {
      setIsListening(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-purple-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-purple-950/50 max-h-[88vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Chat Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border-b border-purple-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-purple-600/30">
                <Bot className="w-6 h-6 animate-pulse" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-white text-base">Chef Desi AI Concierge</h3>
                <span className="text-[10px] bg-purple-500/20 text-purple-300 font-extrabold px-2 py-0.5 rounded-full border border-purple-500/30">
                  {selectedCity.name} Live
                </span>
              </div>
              <p className="text-xs text-slate-400">Ayurvedic guidance • Desi macro calculator • Instant cart triggers</p>
            </div>
          </div>

          <button
            onClick={() => setIsAIAssistantOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed shadow-lg ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-tr-sm"
                    : "bg-slate-800/90 text-slate-200 border border-slate-700/80 rounded-tl-sm"
                }`}
              >
                <div className="whitespace-pre-wrap">
                  {msg.text.split("\n\n").map((paragraph, pIdx) => (
                    <p key={pIdx} className="mb-2 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {msg.nutritionInsight && (
                  <div className="mt-3 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                    <span>{msg.nutritionInsight}</span>
                  </div>
                )}
              </div>

              {/* In-Chat Food Suggestion Cards in ₹ */}
              {msg.suggestedFoods && msg.suggestedFoods.length > 0 && (
                <div className="w-full mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {msg.suggestedFoods.map((food) => (
                    <div
                      key={food.id}
                      className="p-3 rounded-2xl bg-slate-950/80 border border-purple-500/20 hover:border-purple-500/40 flex items-center justify-between gap-3 shadow-md"
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div>
                          <h5 className="font-extrabold text-white text-xs line-clamp-1">{food.name}</h5>
                          <span className="text-[10px] text-slate-400 flex items-center gap-1">
                            <Flame className="w-3 h-3 text-amber-400" /> {food.calories} kcal • {food.macros.protein}g protein
                          </span>
                          <span className="text-xs font-black text-emerald-400 font-mono">
                            ₹{food.price}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => addToCart(food)}
                        className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1 shadow-md cursor-pointer shrink-0"
                        title="Add to plate"
                      >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline text-[11px]">Add</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Reply Chips */}
              {msg.quickReplies && msg.quickReplies.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {msg.quickReplies.map((reply, rIdx) => (
                    <button
                      key={rIdx}
                      onClick={() => handleSendMessage(reply)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-xl bg-purple-950/50 border border-purple-500/30 hover:border-purple-400 text-purple-300 hover:text-white transition-all cursor-pointer"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-purple-300 bg-slate-800/80 px-4 py-2.5 rounded-2xl w-fit border border-purple-500/20">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Chef Desi AI is searching authentic Indian recipes...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={toggleSpeechSimulation}
              className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
                isListening
                  ? "bg-red-500/20 border-red-500 text-red-400 animate-pulse"
                  : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
              }`}
              title={isListening ? "Listening..." : "Voice input simulation"}
            >
              {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
            </button>

            <input
              type="text"
              placeholder={isListening ? "Listening to your voice..." : "Ask Chef Desi AI (e.g. 'suggest meal under ₹200')..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-all"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isTyping}
              className="p-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm shadow-lg disabled:opacity-40 transition-all cursor-pointer flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
