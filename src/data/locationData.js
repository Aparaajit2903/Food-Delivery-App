export const INDIAN_CITIES = [
  {
    id: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    localities: [
      "Indiranagar 100ft Road",
      "Koramangala 4th Block",
      "HSR Layout Sector 1",
      "Whitefield ITPL",
      "Jayanagar 4th Block",
      "MG Road / Brigade Road",
      "Electronic City Phase 1",
      "Malleshwaram 8th Cross"
    ],
    coords: { lat: 12.9716, lng: 77.5946 }
  },
  {
    id: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    localities: [
      "Bandra West, Linking Road",
      "Andheri West, Lokhandwala",
      "Juhu Beach Circle",
      "Lower Parel, Phoenix Mills",
      "Powai Hiranandani",
      "Colaba Causeway",
      "Dadar West, Shivaji Park",
      "Thane West, Meadows"
    ],
    coords: { lat: 19.0760, lng: 72.8777 }
  },
  {
    id: "delhi",
    name: "Delhi NCR",
    state: "Delhi",
    localities: [
      "Connaught Place, Central Delhi",
      "Hauz Khas Village",
      "South Extension Part 2",
      "Cyber Hub, DLF Phase 2 (Gurugram)",
      "Sector 18 Market (Noida)",
      "Chandni Chowk, Old Delhi",
      "Vasant Kunj",
      "Rajouri Garden"
    ],
    coords: { lat: 28.7041, lng: 77.1025 }
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    localities: [
      "Jubilee Hills Road No. 36",
      "Banjara Hills Road No. 12",
      "Gachibowli Financial District",
      "Madhapur Hitec City",
      "Kukatpally KPHB",
      "Charminar Old City",
      "Kondapur"
    ],
    coords: { lat: 17.3850, lng: 78.4867 }
  },
  {
    id: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    localities: [
      "T. Nagar, Usman Road",
      "Anna Nagar 2nd Avenue",
      "Adyar Gandhi Nagar",
      "Mylapore Kapaleeshwarar",
      "Velachery Main Road",
      "OMR IT Corridor",
      "Nungambakkam"
    ],
    coords: { lat: 13.0827, lng: 80.2707 }
  },
  {
    id: "pune",
    name: "Pune",
    state: "Maharashtra",
    localities: [
      "Koregaon Park North Main Rd",
      "Viman Nagar Datta Mandir",
      "Kothrud Paud Road",
      "Baner High Street",
      "Wakad Hinjewadi Road",
      "FC Road Deccan",
      "Aundh ITI Road"
    ],
    coords: { lat: 18.5204, lng: 73.8567 }
  },
  {
    id: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    localities: [
      "Park Street, Central Kolkata",
      "Salt Lake Sector 5",
      "Ballygunge Circular Road",
      "New Town Rajarhat",
      "Gariahat Market",
      "South City Mall Area"
    ],
    coords: { lat: 22.5726, lng: 88.3639 }
  },
  {
    id: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    localities: [
      "C-Scheme Ashok Nagar",
      "Malviya Nagar GT Road",
      "Vaishali Nagar",
      "Raja Park",
      "Mansarovar"
    ],
    coords: { lat: 26.9124, lng: 75.7873 }
  }
];

// Helper to determine closest city by lat/lng coordinates
export function getClosestCity(lat, lng) {
  let closest = INDIAN_CITIES[0];
  let minDistance = Infinity;

  INDIAN_CITIES.forEach((city) => {
    const dist = Math.sqrt(
      Math.pow(city.coords.lat - lat, 2) + Math.pow(city.coords.lng - lng, 2)
    );
    if (dist < minDistance) {
      minDistance = dist;
      closest = city;
    }
  });

  return closest;
}
