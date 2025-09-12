export const siteConfig = {
  name: "Jungle Journeys Mobile Safaris",
  tagline: "Your Adventure awaits",
  phone: "+267 76986450",
  email: "info@junglejourneys.co.bw",
  address: "Maun, Botswana",
  whatsappUrl: "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20plan%20a%20safari.",
  social: {
    facebook: "#",
    instagram: "#", 
    tiktok: "#"
  }
};

export const safariTypes = [
  {
    id: "budget",
    title: "Budget Mobile Safaris",
    slug: "budget",
    shortDescription: "Affordable adventures with dome tents, shared facilities, hearty bush cuisine, and classic game drives.",
    description: "Experience Botswana's incredible wildlife without breaking the bank. Our budget mobile safaris offer authentic wilderness experiences with comfortable dome tents, shared ablutions, professional guides, and hearty bush cuisine prepared by expert chefs.",
    features: [
      "Dome tents with shared ablutions",
      "All game drives & cultural experiences", 
      "Professional guides & bush chefs",
      "Budget-friendly comfort",
      "Small group sizes (max 8 people)",
      "All meals and beverages included"
    ],
    pricing: "From $280 per person",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "custom",
    title: "Custom Safaris", 
    slug: "custom",
    shortDescription: "Tailor-made itineraries with flexible durations & destinations, perfect for families, couples, or groups.",
    description: "Create your perfect safari experience with our fully customizable packages. Choose your destinations, duration, accommodation level, and activities to craft an adventure that matches your dreams and budget.",
    features: [
      "Flexible duration & route planning",
      "Multi-park destination options",
      "Personalized day-by-day itinerary", 
      "Premium accommodation upgrades available",
      "Private guide options",
      "Special interest activities"
    ],
    pricing: "From $580 per person",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "day-trips",
    title: "Day Trips & Short Excursions",
    slug: "day-trips", 
    shortDescription: "Perfect for locals or time-limited visitors. Experience Botswana's highlights in half-day or full-day adventures.",
    description: "Short on time but big on adventure? Our day trips and short excursions are perfect for locals, business travelers, or those with limited time who still want to experience Botswana's incredible wildlife.",
    features: [
      "Half-day & full-day options",
      "Popular routes available",
      "Perfect for tight schedules",
      "Pick-up and drop-off included",
      "Light refreshments provided", 
      "Professional guide included"
    ],
    pricing: "From $120 per person",
    image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "corporate",
    title: "Corporate & Group Safaris",
    slug: "corporate",
    shortDescription: "Team-building with safety briefings and logistics support for corporate groups and incentive travel.", 
    description: "Strengthen team bonds and reward performance with unforgettable safari experiences designed specifically for corporate groups. We handle all logistics while you focus on team building in Africa's spectacular wilderness.",
    features: [
      "Team-building activities",
      "Corporate event planning",
      "Flexible group sizes",
      "Professional logistics support",
      "Safety briefings included",
      "Customized itineraries"
    ],
    pricing: "Custom pricing available",
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  }
];

export const destinations = [
  {
    id: "okavango-delta",
    title: "Okavango Delta",
    slug: "okavango-delta",
    shortDescription: "UNESCO World Heritage Site with pristine waterways and incredible wildlife diversity",
    description: "The Okavango Delta is one of the world's largest inland deltas and a UNESCO World Heritage Site. This pristine wilderness area offers unparalleled wildlife viewing opportunities across its labyrinth of waterways, islands, and floodplains.",
    highlights: [
      "UNESCO World Heritage Site",
      "Pristine waterways and channels",
      "Mokoro (traditional canoe) experiences", 
      "Incredible bird diversity (400+ species)",
      "Big Five wildlife viewing",
      "Seasonal flooding creates unique landscapes"
    ],
    bestTime: "May to September (dry season)",
    wildlife: ["Elephants", "Lions", "Leopards", "Buffalo", "Wild Dogs", "Hippos", "Crocodiles", "Antelope species"],
    activities: ["Game drives", "Mokoro trips", "Walking safaris", "Bird watching", "Photography", "Cultural visits"],
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: "chobe",
    title: "Chobe National Park",
    slug: "chobe", 
    shortDescription: "Home to Africa's largest elephant population and spectacular river cruises",
    description: "Chobe National Park is renowned for having the largest concentration of elephants in Africa. The Chobe River provides year-round water, creating spectacular wildlife viewing opportunities, especially during the dry season.",
    highlights: [
      "Largest elephant population in Africa (50,000+)",
      "Chobe River boat cruises",
      "Spectacular sunset wildlife viewing",
      "Four distinct ecosystems", 
      "Excellent predator sightings",
      "Year-round wildlife viewing"
    ],
    bestTime: "April to October (dry season)",
    wildlife: ["Elephants", "Lions", "Leopards", "Buffalo", "Wild Dogs", "Hippos", "Crocodiles", "Sable Antelope"],
    activities: ["Game drives", "Boat cruises", "Sunset river trips", "Walking safaris", "Photography", "Fishing"],
    image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: "moremi",
    title: "Moremi Game Reserve",
    slug: "moremi",
    shortDescription: "The predator capital of Botswana with diverse ecosystems and big cat sightings",
    description: "Moremi Game Reserve is considered the predator capital of Botswana, offering some of the best big cat viewing in Africa. This reserve combines permanent water with seasonal floodplains, creating diverse habitats.",
    highlights: [
      "Predator capital of Botswana",
      "Excellent big cat sightings", 
      "Diverse ecosystems (wetlands to woodlands)",
      "Chief's Island wildlife sanctuary",
      "Ancient baobab trees",
      "Rich cultural heritage"
    ],
    bestTime: "May to September (dry season)",
    wildlife: ["Lions", "Leopards", "Cheetahs", "Wild Dogs", "Elephants", "Buffalo", "Hippos", "Crocodiles"],
    activities: ["Game drives", "Walking safaris", "Mokoro trips", "Bird watching", "Photography", "Night drives"],
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: "khwai", 
    title: "Khwai Concession",
    slug: "khwai",
    shortDescription: "Community-run concession with excellent wildlife sightings and cultural experiences",
    description: "The Khwai Concession is a community-managed area that borders Moremi Game Reserve. It offers excellent wildlife viewing with the added benefit of night drives and walking safaris, plus authentic cultural experiences with local communities.",
    highlights: [
      "Community-managed conservation",
      "Excellent wildlife sightings",
      "Night drives permitted",
      "Walking safaris allowed",
      "Cultural village visits",
      "Borders Moremi Game Reserve"
    ],
    bestTime: "April to October (dry season)",
    wildlife: ["Lions", "Leopards", "Wild Dogs", "Elephants", "Buffalo", "Hippos", "Hyenas", "Antelope species"],
    activities: ["Game drives", "Night drives", "Walking safaris", "Cultural visits", "Photography", "Bird watching"],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: "makgadikgadi",
    title: "Makgadikgadi Pans",
    slug: "makgadikgadi",
    shortDescription: "Ancient salt pans with unique desert landscapes and seasonal zebra migration",
    description: "The Makgadikgadi Pans are among the largest salt pans in the world, remnants of an ancient super-lake. During the wet season, they transform into grasslands that attract massive herds of zebra and wildebeest.",
    highlights: [
      "World's largest salt pans",
      "Ancient archaeological sites",
      "Massive zebra migration (wet season)",
      "Unique desert landscapes", 
      "Meerkats and ground squirrels",
      "Cultural significance to San people"
    ],
    bestTime: "November to April (wet season for migration)",
    wildlife: ["Zebra", "Wildebeest", "Flamingos", "Meerkats", "Aardvarks", "Brown Hyenas", "Ostriches"],
    activities: ["Game drives", "Quad biking", "Cultural visits", "Star gazing", "Photography", "Archaeological tours"],
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  },
  {
    id: "central-kalahari", 
    title: "Central Kalahari Game Reserve",
    slug: "central-kalahari",
    shortDescription: "Remote wilderness area with unique desert-adapted wildlife and vast open landscapes",
    description: "The Central Kalahari Game Reserve is one of Africa's largest protected areas, offering a true wilderness experience. This remote desert region is home to unique desert-adapted wildlife and the traditional San people.",
    highlights: [
      "Africa's largest game reserve",
      "True wilderness experience", 
      "Desert-adapted wildlife",
      "San people cultural heritage",
      "Vast open landscapes",
      "Excellent for photography"
    ],
    bestTime: "November to April (after rains)",
    wildlife: ["Black-maned Lions", "Cheetahs", "Brown Hyenas", "Gemsbok", "Springbok", "Meerkats", "Secretary Birds"],
    activities: ["Game drives", "Cultural visits", "Photography", "Star gazing", "Walking safaris", "San tracking experience"],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
  }
];

export const packages = [
  {
    id: "budget-moremi-khwai",
    title: "Budget Safari: Moremi & Khwai",
    slug: "budget-moremi-khwai", 
    duration: "4 Days",
    price: "From $280",
    type: "Budget",
    shortDescription: "Experience Botswana's wildlife without breaking the bank. This 4-day adventure covers two of our most spectacular destinations.",
    description: "This budget-friendly safari takes you through Moremi Game Reserve and Khwai Concession, offering incredible wildlife viewing opportunities while keeping costs manageable. Perfect for first-time safari visitors or budget-conscious travelers.",
    inclusions: [
      "Dome tents with shared ablutions",
      "All game drives & cultural experiences", 
      "Professional guides & bush chefs",
      "All meals and beverages",
      "Airport transfers",
      "Park fees and permits"
    ],
    exclusions: [
      "International flights",
      "Travel insurance",
      "Personal expenses",
      "Gratuities",
      "Alcohol (premium brands)"
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Moremi Entry", 
        description: "Pick-up from Maun, drive to Moremi Game Reserve, afternoon game drive, welcome dinner at camp."
      },
      {
        day: 2,
        title: "Full Day Moremi",
        description: "Early morning game drive, brunch at camp, afternoon game drive focusing on predators, evening around campfire."
      },
      {
        day: 3,
        title: "Khwai Concession",
        description: "Morning game drive, transfer to Khwai, cultural village visit, night drive (if permits allow)."
      },
      {
        day: 4,
        title: "Departure",
        description: "Final game drive, breakfast, return to Maun airport or accommodation."
      }
    ],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "custom-safari",
    title: "Tailor-Made Safari Experience", 
    slug: "custom-safari",
    duration: "7 Days (Flexible)",
    price: "From $580",
    type: "Custom",
    shortDescription: "Design your perfect safari with flexible duration, routes, and accommodation options. Multi-park adventures await.",
    description: "Create your dream safari experience with our fully customizable packages. Choose from multiple destinations, accommodation levels, and special activities to craft the perfect African adventure.",
    inclusions: [
      "Flexible duration & route planning",
      "Multi-park destination options",
      "Personalized day-by-day itinerary",
      "Choice of accommodation levels", 
      "Private guide options available",
      "Special interest activities"
    ],
    exclusions: [
      "International flights",
      "Travel insurance", 
      "Items of personal nature",
      "Premium accommodation upgrades",
      "Private aircraft transfers"
    ],
    destinations: [
      "Okavango Delta",
      "Chobe National Park", 
      "Moremi Game Reserve",
      "Khwai Concession",
      "Makgadikgadi Pans",
      "Central Kalahari"
    ],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  }
];

export const faqs = [
  {
    question: "What makes your safaris EMT-led?",
    answer: "Our founder and director, Rutendo Fernando, is a licensed Advanced Emergency Medical Technician (EMT) who personally accompanies every safari. This ensures professional medical care is available 24/7, comprehensive safety protocols are followed, and emergency response capabilities are on-site at all times."
  },
  {
    question: "What's included in your safari packages?",
    answer: "Our packages typically include accommodation (dome tents or upgraded options), all meals and beverages, professional guides, game drives, airport transfers, and park fees. Specific inclusions vary by package - please check individual package details or contact us for clarification."
  },
  {
    question: "When is the best time to visit Botswana?",
    answer: "The dry season (May to September) offers excellent wildlife viewing as animals congregate around water sources. The wet season (November to March) brings lush landscapes, baby animals, and better bird watching. Each season has unique advantages - we'll help you choose based on your interests."
  },
  {
    question: "What should I pack for a mobile safari?",
    answer: "Pack lightweight, neutral-colored clothing, a warm jacket for cool mornings/evenings, comfortable walking shoes, sun protection, binoculars, camera with extra batteries, and any personal medications. We provide a detailed packing list upon booking."
  },
  {
    question: "Are your safaris suitable for families with children?",
    answer: "Yes! We welcome families and can customize experiences for different age groups. Children under 12 receive discounted rates, and we ensure activities are engaging and educational for young explorers. Our EMT-led approach provides extra peace of mind for families."
  },
  {
    question: "What are your payment terms and cancellation policy?",
    answer: "We require a 30% deposit to secure bookings, with the balance due 30 days before departure. Cancellations made 60+ days before departure receive full refunds minus processing fees. For detailed terms and conditions, please contact us directly."
  },
  {
    question: "Do you accommodate special dietary requirements?",
    answer: "Absolutely! Our bush chefs can accommodate most dietary requirements including vegetarian, vegan, gluten-free, and religious restrictions. Please inform us of any requirements at the time of booking so we can plan accordingly."
  },
  {
    question: "What safety measures do you have in place?",
    answer: "Beyond our EMT-led approach, we maintain comprehensive first aid equipment, emergency communication devices, partnerships with medical evacuation services, regular safety briefings, and strict protocols for wildlife encounters. Your safety is our highest priority."
  },
  {
    question: "Can I customize my safari itinerary?",
    answer: "Yes! We specialize in tailor-made experiences. Whether you want to focus on photography, specific wildlife, cultural experiences, or have mobility considerations, we'll create an itinerary that matches your interests and needs."
  },
  {
    question: "What is your commitment to sustainable tourism?",
    answer: "We practice low-impact camping, support local communities through employment and cultural programs, partner with conservation organizations, use local suppliers, and educate guests about conservation. Tourism should benefit both visitors and local ecosystems."
  }
];

export const blogPosts = [
  {
    id: "best-time-okavango-delta",
    title: "Best Time to Visit the Okavango Delta",
    slug: "best-time-okavango-delta", 
    excerpt: "Discover the optimal months for experiencing the Okavango Delta's incredible wildlife and unique seasonal changes.",
    content: "The Okavango Delta offers spectacular experiences year-round, but timing your visit can enhance specific aspects of your safari...",
    author: "Rutendo Fernando",
    publishDate: "2024-01-15",
    readTime: "5 min read",
    tags: ["Okavango Delta", "Travel Planning", "Seasonal Guide"],
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "what-to-pack-mobile-safari",
    title: "What to Pack for a Mobile Safari",
    slug: "what-to-pack-mobile-safari",
    excerpt: "Essential packing guide for mobile safaris in Botswana, from clothing to photography equipment.",
    content: "Packing for a mobile safari requires balancing comfort, practicality, and space constraints...",
    author: "Rutendo Fernando", 
    publishDate: "2024-01-10",
    readTime: "7 min read",
    tags: ["Packing Guide", "Mobile Safari", "Travel Tips"],
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "family-friendly-botswana-safaris",
    title: "Family-Friendly Botswana Safaris",
    slug: "family-friendly-botswana-safaris",
    excerpt: "Tips and recommendations for planning the perfect safari adventure with children of all ages.",
    content: "Taking children on safari can be incredibly rewarding when properly planned...",
    author: "Rutendo Fernando",
    publishDate: "2024-01-05", 
    readTime: "6 min read",
    tags: ["Family Safari", "Children", "Travel Planning"],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "safety-on-safari-emt-advantages",
    title: "Safety on Safari: EMT-Led Advantages", 
    slug: "safety-on-safari-emt-advantages",
    excerpt: "Understanding how EMT-led safaris provide enhanced safety and medical preparedness in the wilderness.",
    content: "Having a licensed Advanced EMT leading your safari provides numerous safety advantages...",
    author: "Rutendo Fernando",
    publishDate: "2023-12-28",
    readTime: "8 min read", 
    tags: ["Safety", "EMT", "Medical Preparedness"],
    image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "wildlife-photography-tips-botswana",
    title: "Wildlife Photography Tips for Botswana",
    slug: "wildlife-photography-tips-botswana", 
    excerpt: "Expert advice for capturing stunning wildlife photos during your Botswana safari adventure.",
    content: "Botswana offers incredible photography opportunities for wildlife enthusiasts...",
    author: "Rutendo Fernando",
    publishDate: "2023-12-20",
    readTime: "9 min read",
    tags: ["Photography", "Wildlife", "Technical Tips"],
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  },
  {
    id: "sustainable-safari-practices",
    title: "Sustainable Safari Practices in Botswana",
    slug: "sustainable-safari-practices",
    excerpt: "How responsible tourism practices are protecting Botswana's wildlife and supporting local communities.",
    content: "Sustainable safari practices ensure that future generations can enjoy Botswana's incredible wilderness...", 
    author: "Rutendo Fernando",
    publishDate: "2023-12-15",
    readTime: "6 min read",
    tags: ["Sustainability", "Conservation", "Responsible Tourism"],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
  }
];
