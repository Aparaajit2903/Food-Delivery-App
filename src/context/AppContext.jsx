import React, { createContext, useContext, useState, useEffect } from "react";
import { FOOD_ITEMS, RESTAURANTS } from "../data/foodData";
import { INITIAL_COUPONS } from "../data/rewardsData";
import { INDIAN_CITIES, getClosestCity } from "../data/locationData";
import confetti from "canvas-confetti";

const AppContext = createContext();

export function AppProvider({ children }) {
  // Theme & Modes
  const [isHealthMode, setIsHealthMode] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietFilter, setDietFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [maxCalorieFilter, setMaxCalorieFilter] = useState(1000);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("smartplate_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(() => {
    return !localStorage.getItem("smartplate_user");
  });

  // Indian Location State
  const [selectedCity, setSelectedCity] = useState(INDIAN_CITIES[0]); // Bengaluru default
  const [selectedLocality, setSelectedLocality] = useState("Indiranagar 100ft Road");
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Modals & Panels
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRewardsOpen, setIsRewardsOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [selectedFoodDetail, setSelectedFoodDetail] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);

  // User & Rewards (SmartPoints in INR)
  const [userPoints, setUserPoints] = useState(650);
  const [streakDays, setStreakDays] = useState(5);
  const [claimedCoupons, setClaimedCoupons] = useState(["DESI50", "WELCOME100"]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [userAddress, setUserAddress] = useState("Flat 402, Shanti Nilayam, Indiranagar, Bengaluru");
  const [userCalorieBudget, setUserCalorieBudget] = useState(2000);

  // Cart with Authentic Indian Starter Item in ₹
  const [cart, setCart] = useState([
    {
      cartId: "cart-init-1",
      foodId: "f1",
      name: "Sprouted Moong & Quinoa Ayurvedic Khichdi Bowl",
      price: 249,
      quantity: 1,
      addons: [{ id: "a1", name: "Extra A2 Desi Ghee Drizzle", price: 30, calories: 90, protein: 0 }],
      specialNotes: "Mild spice, please pack mint curd separately",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80",
      calories: 470,
      macros: { protein: 24, carbs: 48, fat: 14, fiber: 14 },
      restaurantName: "Vedic Vitality Ayurveda & Millets"
    }
  ]);

  // Active Live Order
  const [activeOrder, setActiveOrder] = useState(null);
  const [ordersHistory, setOrdersHistory] = useState([]);

  // Auth Operations
  const login = (user) => {
    setCurrentUser(user);
    localStorage.setItem("smartplate_user", JSON.stringify(user));
  };

  const signup = (user) => {
    setCurrentUser(user);
    localStorage.setItem("smartplate_user", JSON.stringify(user));
    setUserPoints((prev) => prev + 200); // 200 welcome bonus points
    if (!claimedCoupons.includes("WELCOME100")) {
      setClaimedCoupons((prev) => [...prev, "WELCOME100"]);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("smartplate_user");
    setIsAuthModalOpen(true);
  };

  // Sync health mode class on document body
  useEffect(() => {
    if (isHealthMode) {
      document.body.classList.add("health-mode");
      if (selectedCategory === "chaat" || selectedCategory === "biryani") {
        setSelectedCategory("ayurvedic");
      }
    } else {
      document.body.classList.remove("health-mode");
    }
  }, [isHealthMode]);

  // Set user location
  const setUserLocation = (city, locality) => {
    setSelectedCity(city);
    setSelectedLocality(locality);
    setUserAddress(`Flat 402, Green Enclave, ${locality}, ${city.name}`);
    localStorage.setItem("smartplate_location_set", "true");
  };

  // Live GPS geolocation detection
  const detectLiveLocation = () => {
    setIsDetectingLocation(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          const matchedCity = getClosestCity(lat, lng);
          setUserLocation(matchedCity, matchedCity.localities[0]);
          setIsDetectingLocation(false);
          setIsLocationModalOpen(false);
          try {
            confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
          } catch (e) {}
        },
        (error) => {
          setUserLocation(INDIAN_CITIES[0], INDIAN_CITIES[0].localities[0]);
          setIsDetectingLocation(false);
          setIsLocationModalOpen(false);
        },
        { timeout: 8000 }
      );
    } else {
      setIsDetectingLocation(false);
      setIsLocationModalOpen(false);
    }
  };

  // Cart calculations in ₹ INR
  const cartSubtotal = cart.reduce((sum, item) => {
    const addonsTotal = item.addons ? item.addons.reduce((aSum, a) => aSum + a.price, 0) : 0;
    return sum + (item.price + addonsTotal) * item.quantity;
  }, 0);

  const cartCalories = cart.reduce((sum, item) => sum + item.calories * item.quantity, 0);
  const cartProtein = cart.reduce((sum, item) => sum + (item.macros?.protein || 0) * item.quantity, 0);

  // Discount & Delivery fee in ₹
  let discountAmount = 0;
  let deliveryFee = cart.length > 0 ? 29 : 0;

  if (appliedCoupon) {
    if (appliedCoupon.isFreeDelivery) {
      deliveryFee = 0;
    }
    if (appliedCoupon.discountPercent) {
      const calculated = (cartSubtotal * appliedCoupon.discountPercent) / 100;
      discountAmount = appliedCoupon.maxDiscount ? Math.min(calculated, appliedCoupon.maxDiscount) : calculated;
    } else if (appliedCoupon.discountAmount) {
      discountAmount = Math.min(appliedCoupon.discountAmount, cartSubtotal);
    }
  }

  const tax = cartSubtotal > 0 ? Math.round((cartSubtotal - discountAmount) * 0.05) : 0; // 5% GST
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + deliveryFee + tax);

  // Cart Actions
  const addToCart = (food, selectedAddons = [], notes = "", qty = 1) => {
    const addonsCalories = selectedAddons.reduce((acc, a) => acc + (a.calories || 0), 0);
    const addonsProtein = selectedAddons.reduce((acc, a) => acc + (a.protein || 0), 0);

    const newItem = {
      cartId: `${food.id}-${Date.now()}`,
      foodId: food.id,
      name: food.name,
      price: food.price,
      quantity: qty,
      addons: selectedAddons,
      specialNotes: notes,
      image: food.image,
      calories: food.calories + addonsCalories,
      macros: {
        protein: food.macros.protein + addonsProtein,
        carbs: food.macros.carbs,
        fat: food.macros.fat,
        fiber: food.macros.fiber
      },
      restaurantName: food.restaurantName
    };

    setCart((prev) => [...prev, newItem]);
    
    try {
      confetti({
        particleCount: 25,
        spread: 40,
        origin: { y: 0.85, x: 0.85 },
        colors: isHealthMode ? ["#10B981", "#06D6A0", "#F59E0B"] : ["#FF5722", "#FF9800", "#FF3D71"]
      });
    } catch (e) {}
  };

  const removeFromCart = (cartId) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.cartId === cartId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCouponCode = (couponCode) => {
    const found = INITIAL_COUPONS.find(c => c.code.toUpperCase() === couponCode.toUpperCase());
    if (!found) {
      return { success: false, message: "Invalid coupon code. Try DESI50 or WELCOME100." };
    }
    if (cartSubtotal < (found.minSpend || 0)) {
      return { success: false, message: `Minimum spend of ₹${found.minSpend} required for this coupon.` };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const claimScratchReward = (reward) => {
    if (reward.pointsWon) {
      setUserPoints((prev) => prev + reward.pointsWon);
    }
    if (reward.code && !claimedCoupons.includes(reward.code)) {
      setClaimedCoupons((prev) => [...prev, reward.code]);
    }
    try {
      confetti({
        particleCount: 75,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch (e) {}
  };

  // Place Order & Start Live Tracking
  const placeOrder = (orderDetails) => {
    const earnedPoints = Math.round(cartTotal / 5);
    const newOrder = {
      orderId: `DESI-${Math.floor(100000 + Math.random() * 900000)}`,
      items: [...cart],
      subtotal: cartSubtotal,
      discount: discountAmount,
      deliveryFee: deliveryFee,
      tax: tax,
      total: cartTotal,
      pointsEarned: earnedPoints,
      placedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      status: "confirmed",
      etaMinutes: 18,
      driver: {
        name: "Ramesh Kumar",
        rating: 4.96,
        vehicle: "Electric Ather 450X • KA-03-HM-4920",
        phone: "+91 98450 12890",
        avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
        latProgress: 15
      },
      deliveryAddress: orderDetails.address || userAddress,
      deliveryNotes: orderDetails.notes || "Ring the bell, hand over to security if unavailable"
    };

    setActiveOrder(newOrder);
    setOrdersHistory((prev) => [newOrder, ...prev]);
    setUserPoints((prev) => prev + earnedPoints);
    clearCart();
    setIsCheckoutOpen(false);
    setIsPaymentModalOpen(false);
    setIsTrackingOpen(true);
  };

  const toggleHealthMode = () => {
    setIsHealthMode((prev) => !prev);
  };

  // Filtered Indian food list
  const filteredFoods = FOOD_ITEMS.filter((item) => {
    const restaurant = RESTAURANTS.find(r => r.id === item.restaurantId);
    if (restaurant && restaurant.cityId && restaurant.cityId !== selectedCity.id) return false;

    if (isHealthMode && !item.isHealthy) return false;

    if (selectedCategory !== "all") {
      if (selectedCategory === "ayurvedic" && !item.isHealthy) return false;
      if (selectedCategory !== "ayurvedic" && item.category !== selectedCategory) return false;
    }

    if (dietFilter !== "all") {
      if (dietFilter === "highprotein" && item.macros.protein < 20) return false;
      if (dietFilter === "ayurvedic" && !item.healthBadges.some(b => b.toLowerCase().includes("ayurvedic") || b.toLowerCase().includes("millet"))) return false;
      if (dietFilter === "satvik" && !item.healthBadges.some(b => b.toLowerCase().includes("satvik"))) return false;
      if (dietFilter === "glutenfree" && !item.healthBadges.some(b => b.toLowerCase().includes("gluten-free"))) return false;
    }

    if (item.calories > maxCalorieFilter) return false;

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchRest = item.restaurantName.toLowerCase().includes(q);
      const matchIngredients = item.ingredients.some(ing => ing.toLowerCase().includes(q));
      const matchBadges = item.healthBadges.some(b => b.toLowerCase().includes(q));
      if (!matchName && !matchRest && !matchIngredients && !matchBadges) return false;
    }

    return true;
  }).sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "calories-asc") return a.calories - b.calories;
    if (sortBy === "protein-desc") return b.macros.protein - a.macros.protein;
    return b.reviewsCount - a.reviewsCount;
  });

  return (
    <AppContext.Provider
      value={{
        currentUser,
        isAuthModalOpen,
        setIsAuthModalOpen,
        login,
        signup,
        logout,
        isHealthMode,
        setIsHealthMode,
        toggleHealthMode,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        dietFilter,
        setDietFilter,
        sortBy,
        setSortBy,
        maxCalorieFilter,
        setMaxCalorieFilter,
        filteredFoods,
        restaurants: RESTAURANTS.filter(r => !r.cityId || r.cityId === selectedCity.id),
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartSubtotal,
        cartCalories,
        cartProtein,
        discountAmount,
        deliveryFee,
        tax,
        cartTotal,
        userPoints,
        setUserPoints,
        streakDays,
        claimedCoupons,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        claimScratchReward,
        activeOrder,
        setActiveOrder,
        ordersHistory,
        placeOrder,
        selectedCity,
        selectedLocality,
        userAddress,
        setUserAddress,
        isLocationModalOpen,
        setIsLocationModalOpen,
        setUserLocation,
        detectLiveLocation,
        isDetectingLocation,
        userCalorieBudget,
        setUserCalorieBudget,
        isCartOpen,
        setIsCartOpen,
        isRewardsOpen,
        setIsRewardsOpen,
        isAIAssistantOpen,
        setIsAIAssistantOpen,
        selectedFoodDetail,
        setSelectedFoodDetail,
        isCheckoutOpen,
        setIsCheckoutOpen,
        isPaymentModalOpen,
        setIsPaymentModalOpen,
        isTrackingOpen,
        setIsTrackingOpen
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
