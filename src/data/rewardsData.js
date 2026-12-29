export const INITIAL_COUPONS = [
  {
    code: "DESI50",
    title: "50% OFF Ayurvedic & Health Meals",
    discountPercent: 50,
    maxDiscount: 150,
    minSpend: 249,
    categoryRestriction: "ayurvedic",
    description: "Enjoy 50% off (up to ₹150) on all verified healthy, Sattu, millet and Ayurvedic dishes!",
    color: "from-emerald-500 to-teal-600",
    badge: "Health Special",
    expiresIn: "Today"
  },
  {
    code: "WELCOME100",
    title: "Flat ₹100 OFF on First Order",
    discountAmount: 100,
    minSpend: 299,
    description: "Welcome to SmartPlate Desi! Save flat ₹100 on orders above ₹299.",
    color: "from-orange-500 to-rose-500",
    badge: "New User",
    expiresIn: "3 Days"
  },
  {
    code: "PROTEIN30",
    title: "30% OFF High-Protein Tandoori",
    discountPercent: 30,
    maxDiscount: 120,
    minSpend: 249,
    description: "Fuel your gains with 30% discount on Tandoori Paneer, Kasundi Fish & Sattu bowls.",
    color: "from-red-500 to-amber-600",
    badge: "Gym Fuel",
    expiresIn: "2 Days"
  },
  {
    code: "FREEDEL",
    title: "100% Free Express Delivery",
    isFreeDelivery: true,
    minSpend: 199,
    description: "Zero delivery fee on all Indian restaurants across your city.",
    color: "from-cyan-500 to-blue-600",
    badge: "Zero Delivery",
    expiresIn: "Active"
  }
];

export const SCRATCH_REWARDS = [
  {
    id: "sc1",
    rewardTitle: "🎉 ₹100 Instant Food Voucher",
    code: "DESI100",
    discountAmount: 100,
    pointsWon: 200,
    description: "Claim flat ₹100 off your next order plus 200 SmartPoints bonus!"
  },
  {
    id: "sc2",
    rewardTitle: "🍯 Free A2 Desi Ghee & Mithai Voucher",
    code: "FREEGHEE",
    discountAmount: 50,
    pointsWon: 150,
    description: "Enjoy free gourmet toppings on your next Ayurvedic bowl!"
  },
  {
    id: "sc3",
    rewardTitle: "💎 500 Bonus SmartPoints",
    code: "POINTS500",
    pointsWon: 500,
    description: "Instantly boosts your tier towards Gold Desi VIP status!"
  }
];

export const REWARD_TIERS = [
  { name: "Bronze Desi Foodie", minPoints: 0, perk: "Earn 10 pts / ₹10 spent" },
  { name: "Silver Gourmet", minPoints: 500, perk: "5% cashback in points + Free priority delivery" },
  { name: "Gold Wellness Master", minPoints: 1500, perk: "10% cashback + VIP AI Ayurvedic Consultations" },
  { name: "Diamond Maharaja", minPoints: 3000, perk: "15% cashback + Exclusive Chef Secret Menu items" }
];
