import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { INDIAN_CITIES } from "../../data/locationData";
import { 
  MapPin, 
  Navigation, 
  Search, 
  Check, 
  X, 
  Sparkles, 
  Building2, 
  Compass,
  ArrowRight
} from "lucide-react";

export default function LocationModal() {
  const {
    isLocationModalOpen,
    setIsLocationModalOpen,
    selectedCity,
    selectedLocality,
    setUserLocation,
    detectLiveLocation,
    isDetectingLocation
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCityId, setActiveCityId] = useState(selectedCity.id);
  const [tempLocality, setTempLocality] = useState(selectedLocality);

  if (!isLocationModalOpen) return null;

  const currentCityObj = INDIAN_CITIES.find(c => c.id === activeCityId) || INDIAN_CITIES[0];

  const filteredCities = INDIAN_CITIES.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.localities.some(l => l.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleSelectCity = (city) => {
    setActiveCityId(city.id);
    setTempLocality(city.localities[0]);
  };

  const handleConfirm = () => {
    const city = INDIAN_CITIES.find(c => c.id === activeCityId) || INDIAN_CITIES[0];
    setUserLocation(city, tempLocality);
    setIsLocationModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-xl bg-slate-900 border border-orange-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-orange-950/40 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-orange-950/80 via-slate-900 to-amber-950/80 border-b border-orange-500/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-orange-500/30">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-white text-lg">Select Your Indian Location</h3>
                <span className="text-[10px] bg-orange-500/20 text-orange-400 font-black px-2 py-0.5 rounded-full border border-orange-500/30 uppercase">
                  Live Dispatch
                </span>
              </div>
              <p className="text-xs text-slate-400">Discover fresh restaurants & superfast delivery near you</p>
            </div>
          </div>

          <button
            onClick={() => setIsLocationModalOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          
          {/* GPS Auto-Detect Button */}
          <button
            onClick={detectLiveLocation}
            disabled={isDetectingLocation}
            className="w-full p-4 rounded-2xl bg-gradient-to-r from-orange-500/20 via-amber-500/10 to-orange-500/20 hover:from-orange-500/30 hover:to-amber-500/30 border border-orange-500/40 text-white font-bold text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer shadow-lg group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-orange-500 text-slate-950 flex items-center justify-center shadow-md">
                <Navigation className={`w-5 h-5 ${isDetectingLocation ? "animate-spin" : "group-hover:scale-110 transition-transform"}`} />
              </div>
              <div className="text-left">
                <span className="font-extrabold text-white block">
                  {isDetectingLocation ? "Detecting GPS Coordinates..." : "Use Current GPS Location"}
                </span>
                <span className="text-[11px] text-slate-400 font-normal">
                  High-accuracy browser geolocation for fastest delivery
                </span>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Indian city or neighborhood (e.g. Koramangala, Bandra, Hauz Khas)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          {/* Popular Cities Grid */}
          <div>
            <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider block mb-2.5 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-amber-400" /> Major Indian Metros
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {filteredCities.map((city) => {
                const isSelected = activeCityId === city.id;
                return (
                  <button
                    key={city.id}
                    onClick={() => handleSelectCity(city)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "bg-orange-500/20 border-orange-500 text-white shadow-md shadow-orange-500/20 scale-102"
                        : "bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    <span className="font-extrabold text-xs block">{city.name}</span>
                    <span className="text-[10px] text-slate-400 block">{city.state}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Localities for Selected City */}
          <div>
            <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider block mb-2.5 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-emerald-400" /> Select Locality in {currentCityObj.name}
            </span>
            <div className="space-y-1.5 max-h-44 overflow-y-auto pr-1">
              {currentCityObj.localities.map((loc, idx) => {
                const isSelected = tempLocality === loc;
                return (
                  <div
                    key={idx}
                    onClick={() => setTempLocality(loc)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-emerald-500/15 border-emerald-400 text-white font-bold"
                        : "bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 text-xs">
                      <MapPin className={`w-3.5 h-3.5 ${isSelected ? "text-emerald-400" : "text-slate-500"}`} />
                      <span>{loc}</span>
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
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-400 truncate max-w-[200px]">
            <span>Selected: </span>
            <strong className="text-white">{tempLocality}, {currentCityObj.name}</strong>
          </div>

          <button
            onClick={handleConfirm}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-xs sm:text-sm shadow-xl shadow-orange-500/30 hover:scale-105 transition-all cursor-pointer"
          >
            Confirm & Explore Desi Menu &rarr;
          </button>
        </div>

      </div>
    </div>
  );
}
