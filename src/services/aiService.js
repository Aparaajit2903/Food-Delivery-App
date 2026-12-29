import { FOOD_ITEMS, RESTAURANTS } from "../data/foodData";

/**
 * Intelligent Desi AI Assistant Service for SmartPlate AI
 * Specialized in Indian cuisine, Ayurvedic nutrition, macro calculations,
 * and executes in-app triggers in Indian Rupees (₹).
 */

export async function processAIChatMessage(userMessage, context = {}) {
  const query = userMessage.toLowerCase().trim();
  const { isHealthMode, cartItems, points, dailyCalorieTarget = 2000, city = "Bengaluru" } = context;

  // Simulate typing delay for natural AI feel
  await new Promise((resolve) => setTimeout(resolve, 550));

  // Direct action: Toggle Health Mode / Ayurvedic Mode
  if (query.includes("health mode") || query.includes("ayurvedic") || query.includes("wellness mode") || query.includes("switch to health")) {
    return {
      text: "🥗 **Ayurvedic & Health Mode Activated!**\n\nI have switched your menu to certified Indian wellness meals. You will now see sprouted moong khichdi, high-protein sattu shakes, ragi dosas, and satvik thalis prepared with pure A2 Desi Ghee.",
      action: { type: "SET_HEALTH_MODE", value: true },
      suggestedFoods: FOOD_ITEMS.filter(f => f.isHealthy).slice(0, 3),
      quickReplies: ["Show high protein Indian meals", "Suggest dishes under ₹250", "What is Sattu?"]
    };
  }

  if (query.includes("standard mode") || query.includes("cheat") || query.includes("turn off health")) {
    return {
      text: "🍛 **Full Indian Menu Activated!**\n\nEnjoy royal dum biryanis, smoky tandoori naans, rich dal makhani, and sizzling Old Delhi street chaats across top city restaurants.",
      action: { type: "SET_HEALTH_MODE", value: false },
      suggestedFoods: FOOD_ITEMS.slice(0, 3),
      quickReplies: ["Best Dum Biryani", "Street Chaat options", "Show promo coupons"]
    };
  }

  // Coupon / discount request
  if (query.includes("coupon") || query.includes("promo") || query.includes("discount") || query.includes("offer") || query.includes("code")) {
    return {
      text: "🎁 **Active Desi Promo Coupons in Your City:**\n\n- `DESI50` (50% OFF up to ₹150 on Ayurvedic & Healthy bowls)\n- `WELCOME100` (Flat ₹100 OFF on orders above ₹299)\n- `PROTEIN30` (30% OFF on high-protein Tandoori & Sattu)\n- `FREEDEL` (100% Free Express Delivery)",
      action: { type: "OPEN_REWARDS" },
      quickReplies: ["Apply DESI50", "Apply WELCOME100", "My SmartPoints"]
    };
  }

  // High-protein Indian meal request (Paneer, Sattu, Fish, Tandoori)
  if (query.includes("protein") || query.includes("gym") || query.includes("workout") || query.includes("muscle") || query.includes("sattu") || query.includes("paneer")) {
    const proteinDishes = FOOD_ITEMS.filter(f => f.macros.protein >= 20).sort((a, b) => b.macros.protein - a.macros.protein);
    return {
      text: `💪 **Desi High-Protein Power Picks (22g - 48g Protein):**\n\nHere are macro-optimized Indian dishes to support muscle repair without heavy cream or refined oils:\n- **Kasundi Mustard Fish Tikka** (48g Protein)\n- **Smoky Tandoori Paneer Bowl** (36g Protein)\n- **Roasted Chana Sattu Shake** (22g Plant Protein, ₹140)`,
      suggestedFoods: proteinDishes.slice(0, 3),
      nutritionInsight: "Ayurvedic Tip: Roasted Chana Sattu has a biological value comparable to whey protein and provides essential lysine and insoluble fiber for gut health.",
      quickReplies: ["Add Tandoori Paneer", "Add Sattu Shake", "Show Low Calorie under ₹250"]
    };
  }

  // Vegetarian / Satvik / Jain request
  if (query.includes("veg") || query.includes("satvik") || query.includes("jain") || query.includes("no onion")) {
    const satvikDishes = FOOD_ITEMS.filter(f => f.category === "satvik" || f.category === "ayurvedic" || f.category === "southindian");
    return {
      text: `🌿 **100% Pure Satvik & Vegetarian Indian Delicacies:**\n\nPrepared strictly without onions or garlic using wholesome lentils, hand-churned A2 Desi Ghee, rock salt, and organic vegetables to promote mental clarity and energy.`,
      suggestedFoods: satvikDishes.slice(0, 3),
      nutritionInsight: "Satvik meals emphasize fresh, prana-rich foods that enhance digestion and keep you light throughout the day.",
      quickReplies: ["Satvik Rajasthani Thali", "Ayurvedic Moong Khichdi", "Ragi Millet Dosa"]
    };
  }

  // Low calorie / Weight loss Indian food
  if (query.includes("low cal") || query.includes("weight loss") || query.includes("diet") || query.includes("under 400") || query.includes("fat loss")) {
    const lowCalDishes = FOOD_ITEMS.filter(f => f.calories <= 400 && f.isHealthy).sort((a, b) => a.calories - b.calories);
    return {
      text: `🔥 **Light & Low-Calorie Indian Selections (Under 400 kcal):**\n\nThese nutrient-dense meals keep you in a calorie deficit while providing high satiety and dietary fiber.`,
      suggestedFoods: lowCalDishes.slice(0, 3),
      nutritionInsight: "Millets and sprouted moong have a low glycemic index (GI), preventing blood sugar spikes and mid-day lethargy.",
      quickReplies: ["Oats Methi Chilla", "Ragi Millet Dosa", "Sattu Protein Shake"]
    };
  }

  // Biryani & Royal Mughlai
  if (query.includes("biryani") || query.includes("rice") || query.includes("pulao") || query.includes("dum")) {
    const biryaniDishes = FOOD_ITEMS.filter(f => f.category === "biryani" || f.category === "thali");
    return {
      text: `👑 **Royal Dum Biryani & Grand Mughlai Feasts:**\n\nSlow-cooked in clay pots with long-grain aged Basmati, pure saffron, and rich caramelized birista onions.`,
      suggestedFoods: biryaniDishes.slice(0, 2),
      quickReplies: ["Add Hyderabadi Biryani", "Dal Makhani Naan Combo", "Mango Lassi"]
    };
  }

  // Street food & Chaat cravings
  if (query.includes("chaat") || query.includes("pani puri") || query.includes("pav bhaji") || query.includes("samosa") || query.includes("spicy")) {
    const chaatDishes = FOOD_ITEMS.filter(f => f.category === "chaat");
    return {
      text: `🌶️ **Tangy & Spicy Indian Street Bites:**\n\nAuthentic Mumbai Pav Bhaji with melting Amul butter, Old Delhi Dahi Papdi Chaat, and Kolkata crispy puchkas!`,
      suggestedFoods: chaatDishes,
      quickReplies: ["Mumbai Pav Bhaji", "Dahi Papdi Chaat", "Add Kulhad Chai"]
    };
  }

  // Budget query under ₹200
  if (query.includes("under 200") || query.includes("cheap") || query.includes("budget") || query.includes("₹200") || query.includes("200")) {
    const budgetDishes = FOOD_ITEMS.filter(f => f.price <= 200).sort((a, b) => a.price - b.price);
    return {
      text: `💰 **Delicious Indian Meals Under ₹200 in ${city}:**\n\nGreat food doesn't have to be expensive! Check out these top rated pocket-friendly favorites:`,
      suggestedFoods: budgetDishes,
      quickReplies: ["Ragi Dosa (₹180)", "Sattu Shake (₹140)", "Mango Lassi (₹130)"]
    };
  }

  // Default welcome response
  const randomPicks = [...FOOD_ITEMS].sort(() => 0.5 - Math.random()).slice(0, 3);
  return {
    text: `🙏 **Namaste! I'm Chef Desi AI, your Indian Food & Ayurvedic Health Concierge.**\n\nI can recommend high-protein Indian meals, custom macro bowls, Satvik thalis, or top regional biryanis in **${city}**.\n\nWhat are you craving today?`,
    suggestedFoods: randomPicks,
    quickReplies: [
      "💪 High protein Indian dinner under 500 kcal",
      "🥗 Ayurvedic Sprouted Moong Khichdi",
      "🥥 South Indian Ragi Dosa & Filter Kaapi",
      "🍚 Royal Hyderabadi Dum Biryani",
      "🎁 Give me a discount coupon code"
    ]
  };
}
