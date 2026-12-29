import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import L from "leaflet";
import { 
  MapPin, 
  Bike, 
  CheckCircle2, 
  Clock, 
  Phone, 
  MessageSquare, 
  X, 
  Send, 
  Award,
  Navigation,
  Compass,
  Gauge,
  BatteryCharging,
  Sparkles,
  Zap,
  Layers,
  Maximize2
} from "lucide-react";

export default function LiveTrackingModal() {
  const {
    isTrackingOpen,
    setIsTrackingOpen,
    activeOrder,
    selectedCity,
    selectedLocality
  } = useApp();

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const riderMarkerRef = useRef(null);
  const routePolylineRef = useRef(null);

  // Map Tile Theme: 'streets' | 'satellite' | 'dark'
  const [mapTheme, setMapTheme] = useState("dark");
  const [deliveryStep, setDeliveryStep] = useState(2);
  const [distanceRemaining, setDistanceRemaining] = useState(2.4);
  const [etaRemaining, setEtaRemaining] = useState(18);
  const [riderSpeed, setRiderSpeed] = useState(32);
  const [batteryPercent, setBatteryPercent] = useState(86);
  const [currentTurnAlert, setCurrentTurnAlert] = useState("Departed from kitchen with hot insulated bag");
  
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: "driver", text: "Namaste! I have collected your hot meal. Navigating live on GPS, arriving in ~18 mins!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatExpanded, setIsChatExpanded] = useState(false);

  // Generate realistic city GPS waypoints based on selected city center
  const centerLat = selectedCity?.coords?.lat || 12.9716;
  const centerLng = selectedCity?.coords?.lng || 77.5946;

  const GPS_ROUTE = [
    { lat: centerLat - 0.012, lng: centerLng - 0.010, label: "Restaurant Kitchen", alert: "Order packed hot in thermal insulated bag" },
    { lat: centerLat - 0.009, lng: centerLng - 0.008, label: "Main Road Junction", alert: "Rider moving straight on Boulevard" },
    { lat: centerLat - 0.006, lng: centerLng - 0.004, label: "Metro Signal Crossing", alert: "Turned right at Metro Station signal" },
    { lat: centerLat - 0.003, lng: centerLng - 0.002, label: "100ft Ring Road", alert: "Navigating smoothly with Ather EV Eco cruise" },
    { lat: centerLat + 0.001, lng: centerLng + 0.002, label: "Neighborhood Avenue", alert: "Turned left into your residential sector" },
    { lat: centerLat + 0.004, lng: centerLng + 0.005, label: "Your Doorstep", alert: "Rider arrived at your building gate!" }
  ];

  const [currentGpsIdx, setCurrentGpsIdx] = useState(0);

  // Initialize Leaflet Map
  useEffect(() => {
    if (!isTrackingOpen || !mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [centerLat, centerLng],
        zoom: 15,
        zoomControl: false,
        attributionControl: false
      });

      // Add Zoom Control at top right
      L.control.zoom({ position: "topright" }).addTo(map);

      // Tile Layer URL (CartoDB Dark Matter for sleek modern aesthetics)
      const tileUrl = mapTheme === "satellite"
        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
        : mapTheme === "streets"
        ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        : "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png";

      const tileLayer = L.tileLayer(tileUrl, {
        maxZoom: 19
      }).addTo(map);

      // Add Restaurant Marker
      const restIcon = L.divIcon({
        className: "custom-div-icon",
        html: `<div style="background:#FF5722; color:white; border-radius:50%; width:36px; height:36px; display:flex; align-items:center; justify-content:center; font-size:18px; box-shadow:0 4px 14px rgba(255,87,34,0.5); border:2px solid white;">🍛</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });
      L.marker([GPS_ROUTE[0].lat, GPS_ROUTE[0].lng], { icon: restIcon })
        .addTo(map)
        .bindPopup("<b>Desi Kitchen</b><br>Order dispatched");

      // Add Customer Destination Marker
      const destIcon = L.divIcon({
        className: "custom-div-icon",
        html: `<div style="background:#10B981; color:white; border-radius:50%; width:36px; height:36px; display:flex; align-items:center; justify-content:center; font-size:18px; box-shadow:0 4px 14px rgba(16,185,129,0.5); border:2px solid white;">🏠</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });
      const lastWp = GPS_ROUTE[GPS_ROUTE.length - 1];
      L.marker([lastWp.lat, lastWp.lng], { icon: destIcon })
        .addTo(map)
        .bindPopup(`<b>Your Doorstep</b><br>${selectedLocality}`);

      // Add Glowing Route Line
      const latlngs = GPS_ROUTE.map((wp) => [wp.lat, wp.lng]);
      const polyline = L.polyline(latlngs, {
        color: "#10B981",
        weight: 5,
        opacity: 0.9,
        dashArray: "1, 8"
      }).addTo(map);
      routePolylineRef.current = polyline;

      // Add Live Moving Courier Marker
      const bikeIcon = L.divIcon({
        className: "custom-div-icon",
        html: `<div style="background:#0F172A; color:#10B981; border-radius:50%; width:44px; height:44px; display:flex; align-items:center; justify-content:center; font-size:22px; box-shadow:0 0 20px #10B981; border:3px solid #10B981; position:relative;">
          🛵
          <span style="position:absolute; inset:-6px; border-radius:50%; border:2px solid #10B981; animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite; opacity:0.75;"></span>
        </div>`,
        iconSize: [44, 44],
        iconAnchor: [22, 22]
      });

      const riderMarker = L.marker([GPS_ROUTE[0].lat, GPS_ROUTE[0].lng], { icon: bikeIcon })
        .addTo(map)
        .bindPopup("<b>Ramesh Kumar (Ather 450X)</b><br>Live GPS Signal: Strong");
      riderMarkerRef.current = riderMarker;

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isTrackingOpen, mapTheme]);

  // Real-time GPS movement simulation loop
  useEffect(() => {
    if (!isTrackingOpen) return;

    const interval = setInterval(() => {
      setCurrentGpsIdx((prevIdx) => {
        const nextIdx = (prevIdx + 1) % GPS_ROUTE.length;
        const currentWp = GPS_ROUTE[nextIdx];

        if (riderMarkerRef.current && mapInstanceRef.current) {
          riderMarkerRef.current.setLatLng([currentWp.lat, currentWp.lng]);
          mapInstanceRef.current.panTo([currentWp.lat, currentWp.lng], { animate: true, duration: 1.5 });
        }

        setCurrentTurnAlert(currentWp.alert);
        const frac = nextIdx / (GPS_ROUTE.length - 1);
        const dist = Math.max(0.1, 2.4 * (1 - frac)).toFixed(1);
        setDistanceRemaining(Number(dist));
        setEtaRemaining(Math.max(1, Math.round(18 * (1 - frac))));
        setRiderSpeed(Math.floor(28 + Math.random() * 8));
        setBatteryPercent((prev) => Math.max(68, prev - 0.3));

        if (nextIdx === GPS_ROUTE.length - 1) {
          setDeliveryStep(3);
          setDistanceRemaining(0.0);
          setEtaRemaining(0);
          setRiderSpeed(0);
        }

        return nextIdx;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [isTrackingOpen]);

  if (!isTrackingOpen || !activeOrder) return null;

  const handleSendDriverMsg = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages((prev) => [...prev, { id: Date.now(), sender: "user", text: userText }]);
    setChatInput("");

    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "driver",
          text: "Ji bilkul! Following GPS navigation on 100ft Road. Reaching in ~2 minutes."
        }
      ]);
    }, 1200);
  };

  const STEPS = [
    { title: "Order Placed", desc: "Kitchen received" },
    { title: "Tandoor Prep", desc: "Fresh & hot" },
    { title: "Rider En Route", desc: "Ather 450X GPS" },
    { title: "Delivered", desc: "Swadishth Bhojan" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-slate-900 border border-emerald-500/30 rounded-3xl overflow-hidden shadow-2xl shadow-emerald-950/50 max-h-[94vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Navigation className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-white text-base sm:text-lg">Real-Time OpenStreetMap GPS Live Dispatch</h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-mono font-black px-2 py-0.5 rounded-full border border-emerald-500/30">
                  {activeOrder.orderId}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Live GPS in <strong>{selectedLocality}, {selectedCity.name}</strong> • Arriving in ~{etaRemaining} mins
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsTrackingOpen(false)}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          
          {/* REAL-TIME LEAFLET / OPENSTREETMAP CONTAINER */}
          <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            
            {/* Map Canvas */}
            <div ref={mapContainerRef} className="w-full h-full z-0" />

            {/* Map Controls Floating Badge */}
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <div className="bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs shadow-lg">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-white font-bold">Ather 450X Live GPS Stream</span>
              </div>
            </div>

            {/* Speedometer Badge */}
            <div className="absolute bottom-3 left-3 z-10 bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs font-mono text-emerald-400 font-black shadow-lg">
              <Gauge className="w-4 h-4" />
              <span>{riderSpeed} km/h</span>
            </div>

            {/* Tile Layer Selector */}
            <div className="absolute top-3 right-12 z-10 flex bg-slate-950/90 backdrop-blur-md rounded-xl p-1 border border-slate-800 text-[10px] font-bold text-slate-300">
              <button
                onClick={() => setMapTheme("dark")}
                className={`px-2 py-1 rounded-lg cursor-pointer ${mapTheme === "dark" ? "bg-emerald-500 text-slate-950 font-black" : "hover:text-white"}`}
              >
                Dark
              </button>
              <button
                onClick={() => setMapTheme("streets")}
                className={`px-2 py-1 rounded-lg cursor-pointer ${mapTheme === "streets" ? "bg-emerald-500 text-slate-950 font-black" : "hover:text-white"}`}
              >
                OSM
              </button>
              <button
                onClick={() => setMapTheme("satellite")}
                className={`px-2 py-1 rounded-lg cursor-pointer ${mapTheme === "satellite" ? "bg-emerald-500 text-slate-950 font-black" : "hover:text-white"}`}
              >
                Satellite
              </button>
            </div>

          </div>

          {/* TELEMETRICS DASHBOARD */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Navigation className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Distance Remaining</span>
                  <span className="text-base font-black text-white font-mono">{distanceRemaining} km</span>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-bold font-mono">~{etaRemaining}m</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <BatteryCharging className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Ather EV Battery</span>
                  <span className="text-base font-black text-white font-mono">{batteryPercent.toFixed(0)}%</span>
                </div>
              </div>
              <span className="text-xs text-cyan-400 font-bold">Eco Mode</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-amber-500/30 flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                <Compass className="w-4 h-4 animate-spin" />
              </div>
              <div className="truncate">
                <span className="text-[10px] text-amber-400 font-bold block uppercase">Live Telemetry</span>
                <span className="text-xs font-bold text-white truncate block">{currentTurnAlert}</span>
              </div>
            </div>

          </div>

          {/* Delivery Milestone Progress Steps */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="grid grid-cols-4 gap-2 text-center relative">
              {STEPS.map((step, idx) => {
                const isPassed = deliveryStep >= idx;
                const isCurrent = deliveryStep === idx;
                return (
                  <div key={idx} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isPassed
                        ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/30"
                        : "bg-slate-800 text-slate-500"
                    } ${isCurrent ? "ring-2 ring-emerald-400 ring-offset-2 ring-offset-slate-900" : ""}`}>
                      {isPassed ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <span className={`text-xs font-extrabold mt-1.5 block ${isPassed ? "text-white" : "text-slate-500"}`}>
                      {step.title}
                    </span>
                    <span className="text-[10px] text-slate-400 hidden sm:block">{step.desc}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rider Profile Card */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={activeOrder.driver.avatar}
                alt={activeOrder.driver.name}
                className="w-12 h-12 rounded-2xl object-cover border border-emerald-500/30"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-white text-sm">{activeOrder.driver.name}</h4>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-1.5 py-0.5 rounded">
                    ★ {activeOrder.driver.rating}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">{activeOrder.driver.vehicle}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsChatExpanded(!isChatExpanded)}
                className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isChatExpanded
                    ? "bg-purple-600 border-purple-500 text-white"
                    : "bg-slate-800 border-slate-700 text-slate-300 hover:text-white"
                }`}
                title="Chat with delivery partner"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
              <a
                href={`tel:${activeOrder.driver.phone}`}
                className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-all"
                title="Call rider"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Rider Chat Simulator */}
          {isChatExpanded && (
            <div className="p-4 rounded-2xl bg-slate-950 border border-purple-500/30 space-y-3 animate-fadeIn">
              <span className="text-xs font-extrabold uppercase text-purple-300 block">
                💬 Chat with {activeOrder.driver.name}
              </span>
              <div className="max-h-36 overflow-y-auto space-y-2 text-xs">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-2.5 rounded-xl max-w-[80%] ${
                      msg.sender === "user"
                        ? "bg-purple-600 text-white ml-auto rounded-tr-none"
                        : "bg-slate-800 text-slate-200 mr-auto rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>
              <form onSubmit={handleSendDriverMsg} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Send instructions to rider (e.g. Leave with gate guard)..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}

          {/* Order Summary in ₹ */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold text-slate-300">
              <span>Items in Order ({activeOrder.items.length})</span>
              <span className="text-amber-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> +{activeOrder.pointsEarned} SmartPoints Earned!
              </span>
            </div>
            <div className="space-y-1 text-slate-400">
              {activeOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{item.quantity}x {item.name}</span>
                  <span className="font-mono text-slate-200">₹{(item.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-800 font-extrabold text-white text-sm">
              <span>Total Paid via UPI</span>
              <span className="font-mono text-emerald-400">₹{activeOrder.total.toFixed(0)}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
