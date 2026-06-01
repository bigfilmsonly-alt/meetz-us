export interface Creator {
  id: string;
  handle: string;
  name: string;
  headline: string;
  category: string;
  city: string;
  bio: string;
  quote: string;
  languages: string[];
  rating: number;
  reviewCount: number;
  responseMinutes: number;
  verified: boolean;
  gradient: string;
  initials: string;
  offerings: Offering[];
  stats: {
    completedCalls: number;
    repeatRate: number;
    memberSince: string;
  };
  reviews: Review[];
}

export interface Offering {
  id: string;
  format: "voice" | "video";
  durationMin: number;
  priceCents: number;
}

export interface Review {
  id: string;
  fanName: string;
  fanInitials: string;
  stars: number;
  note: string;
  date: string;
}

const GRADIENTS = [
  "linear-gradient(135deg, #2D1B0E 0%, #4A2E1A 50%, #1A0F08 100%)",
  "linear-gradient(135deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)",
  "linear-gradient(135deg, #2D0A0A 0%, #4A1A1A 50%, #1A0808 100%)",
  "linear-gradient(135deg, #0A2D1B 0%, #1A4A2E 50%, #081A0F 100%)",
  "linear-gradient(135deg, #2D2D0A 0%, #4A4A1A 50%, #1A1A08 100%)",
  "linear-gradient(135deg, #1B0E2D 0%, #2E1A4A 50%, #0F081A 100%)",
  "linear-gradient(135deg, #0E1B2D 0%, #1A2E4A 50%, #080F1A 100%)",
  "linear-gradient(135deg, #2D1B1B 0%, #4A2E2E 50%, #1A0F0F 100%)",
  "linear-gradient(135deg, #0A1A2D 0%, #1A2E4A 50%, #080F1A 100%)",
  "linear-gradient(135deg, #1A2D0A 0%, #2E4A1A 50%, #0F1A08 100%)",
  "linear-gradient(135deg, #2D0A1B 0%, #4A1A2E 50%, #1A080F 100%)",
  "linear-gradient(135deg, #0A2D2D 0%, #1A4A4A 50%, #081A1A 100%)",
];

export const CREATORS: Creator[] = [
  {
    id: "1",
    handle: "aria-chen",
    name: "Aria Chen",
    headline: "Grammy-nominated vocalist & vocal coach",
    category: "Music",
    city: "Los Angeles",
    bio: "With two decades of performing across the world's most prestigious stages, I bring a unique perspective to every conversation. Whether you want to discuss the creative process, get vocal coaching tips, or simply connect over a shared love of music, I'm here for an honest, real conversation.",
    quote: "Every voice has a story waiting to be heard.",
    languages: ["English", "Mandarin"],
    rating: 4.9,
    reviewCount: 127,
    responseMinutes: 15,
    verified: true,
    gradient: GRADIENTS[0],
    initials: "AC",
    offerings: [
      { id: "1a", format: "video", durationMin: 15, priceCents: 7500 },
      { id: "1b", format: "video", durationMin: 30, priceCents: 12500 },
      { id: "1c", format: "voice", durationMin: 15, priceCents: 5000 },
    ],
    stats: { completedCalls: 342, repeatRate: 64, memberSince: "2024" },
    reviews: [
      {
        id: "r1",
        fanName: "Marcus T.",
        fanInitials: "MT",
        stars: 5,
        note: "Aria was incredibly generous with her time and insights. She broke down vocal techniques I've been struggling with for years in just 15 minutes. Absolutely worth every penny.",
        date: "2026-05-15",
      },
      {
        id: "r2",
        fanName: "Sophie L.",
        fanInitials: "SL",
        stars: 5,
        note: "What a magical experience. Aria is warm, genuine, and so knowledgeable. I left the call feeling inspired to keep pursuing music.",
        date: "2026-05-02",
      },
      {
        id: "r3",
        fanName: "James W.",
        fanInitials: "JW",
        stars: 4,
        note: "Great conversation about the music industry. Aria gave me real, actionable advice about breaking into songwriting.",
        date: "2026-04-20",
      },
    ],
  },
  {
    id: "2",
    handle: "marcus-vale",
    name: "Marcus Vale",
    headline: "Former NBA player & leadership speaker",
    category: "Sports",
    city: "Miami",
    bio: "After 12 seasons in the league, I've transitioned to helping the next generation find their edge — on and off the court. I talk about mindset, discipline, leadership, and what it really takes to compete at the highest level. No fluff, just real talk.",
    quote: "Greatness isn't given. It's built in the hours nobody sees.",
    languages: ["English", "Spanish"],
    rating: 4.8,
    reviewCount: 89,
    responseMinutes: 30,
    verified: true,
    gradient: GRADIENTS[1],
    initials: "MV",
    offerings: [
      { id: "2a", format: "video", durationMin: 15, priceCents: 10000 },
      { id: "2b", format: "video", durationMin: 30, priceCents: 17500 },
      { id: "2c", format: "voice", durationMin: 15, priceCents: 7500 },
    ],
    stats: { completedCalls: 215, repeatRate: 58, memberSince: "2024" },
    reviews: [
      {
        id: "r4",
        fanName: "Derek P.",
        fanInitials: "DP",
        stars: 5,
        note: "Marcus is the real deal. His advice on mental toughness changed how I approach my training. This felt like talking to a mentor, not a celebrity.",
        date: "2026-05-18",
      },
      {
        id: "r5",
        fanName: "Aisha R.",
        fanInitials: "AR",
        stars: 5,
        note: "I booked this for my son and Marcus was so generous with his time. He even followed up with book recommendations. Class act.",
        date: "2026-05-01",
      },
    ],
  },
  {
    id: "3",
    handle: "elena-voss",
    name: "Elena Voss",
    headline: "Award-winning filmmaker & creative director",
    category: "Film & TV",
    city: "New York",
    bio: "I've spent 15 years behind the camera telling stories that matter. From indie darlings to studio features, I've navigated every corner of the film industry. Let's talk about storytelling, directing, the business of film, or your creative vision.",
    quote: "The best stories are the ones that refuse to be forgotten.",
    languages: ["English", "French", "German"],
    rating: 4.9,
    reviewCount: 64,
    responseMinutes: 20,
    verified: true,
    gradient: GRADIENTS[2],
    initials: "EV",
    offerings: [
      { id: "3a", format: "video", durationMin: 30, priceCents: 15000 },
      { id: "3b", format: "voice", durationMin: 15, priceCents: 6000 },
    ],
    stats: { completedCalls: 178, repeatRate: 71, memberSince: "2024" },
    reviews: [
      {
        id: "r6",
        fanName: "Ryan K.",
        fanInitials: "RK",
        stars: 5,
        note: "Elena reviewed my short film script and gave me the most constructive feedback I've ever received. She saw things I completely missed.",
        date: "2026-05-20",
      },
    ],
  },
  {
    id: "4",
    handle: "devon-brooks",
    name: "Devon Brooks",
    headline: "Stand-up comedian & comedy writer",
    category: "Comedy",
    city: "Chicago",
    bio: "I've been making people laugh for 10 years — from open mics to sold-out theaters to your Netflix queue. I love talking about comedy craft, stage presence, and how to find humor in the everyday. Bring your bits, your questions, or just show up to have a good time.",
    quote: "If you can make one person laugh, you can change a room.",
    languages: ["English"],
    rating: 4.7,
    reviewCount: 156,
    responseMinutes: 10,
    verified: true,
    gradient: GRADIENTS[3],
    initials: "DB",
    offerings: [
      { id: "4a", format: "video", durationMin: 15, priceCents: 5000 },
      { id: "4b", format: "video", durationMin: 30, priceCents: 8500 },
      { id: "4c", format: "voice", durationMin: 15, priceCents: 3500 },
    ],
    stats: { completedCalls: 410, repeatRate: 55, memberSince: "2024" },
    reviews: [
      {
        id: "r7",
        fanName: "Tina M.",
        fanInitials: "TM",
        stars: 5,
        note: "Devon helped me workshop my set for an open mic and I killed it. Funniest, most helpful call I've ever had.",
        date: "2026-05-22",
      },
      {
        id: "r8",
        fanName: "Leo G.",
        fanInitials: "LG",
        stars: 4,
        note: "Really fun conversation. Devon has great energy and genuine advice about the comedy world.",
        date: "2026-04-30",
      },
    ],
  },
  {
    id: "5",
    handle: "nina-park",
    name: "Nina Park",
    headline: "Startup founder & venture advisor",
    category: "Business",
    city: "San Francisco",
    bio: "I've built two companies from zero to exit, raised over $40M, and now advise early-stage founders. I'm passionate about helping entrepreneurs avoid the mistakes I made and find their path faster. Let's talk strategy, fundraising, product, or founder life.",
    quote: "Build something people need, not something people clap for.",
    languages: ["English", "Korean"],
    rating: 4.9,
    reviewCount: 73,
    responseMinutes: 45,
    verified: true,
    gradient: GRADIENTS[4],
    initials: "NP",
    offerings: [
      { id: "5a", format: "video", durationMin: 30, priceCents: 20000 },
      { id: "5b", format: "voice", durationMin: 15, priceCents: 10000 },
    ],
    stats: { completedCalls: 142, repeatRate: 78, memberSince: "2024" },
    reviews: [
      {
        id: "r9",
        fanName: "Alex D.",
        fanInitials: "AD",
        stars: 5,
        note: "Nina's pitch deck feedback was worth 10x what I paid. She spotted the exact weakness that VCs were flagging. Incredible.",
        date: "2026-05-10",
      },
    ],
  },
  {
    id: "6",
    handle: "kai-tanaka",
    name: "Kai Tanaka",
    headline: "Michelin-starred chef & culinary artist",
    category: "Food & Drink",
    city: "Tokyo",
    bio: "Cooking is my language. After earning two Michelin stars and training under some of the world's greatest chefs, I want to share the philosophy behind the food. Let's talk technique, flavor, restaurant life, or your culinary dreams.",
    quote: "A great dish is a conversation between the cook and the ingredient.",
    languages: ["English", "Japanese"],
    rating: 4.8,
    reviewCount: 41,
    responseMinutes: 25,
    verified: true,
    gradient: GRADIENTS[5],
    initials: "KT",
    offerings: [
      { id: "6a", format: "video", durationMin: 30, priceCents: 12000 },
      { id: "6b", format: "voice", durationMin: 15, priceCents: 6500 },
    ],
    stats: { completedCalls: 98, repeatRate: 66, memberSince: "2025" },
    reviews: [
      {
        id: "r10",
        fanName: "Priya S.",
        fanInitials: "PS",
        stars: 5,
        note: "Chef Kai walked me through plating techniques that completely elevated my home cooking. So patient and passionate.",
        date: "2026-05-08",
      },
    ],
  },
  {
    id: "7",
    handle: "zara-obi",
    name: "Zara Obi",
    headline: "Wellness practitioner & breathwork guide",
    category: "Wellness",
    city: "London",
    bio: "I combine ancient breathwork practices with modern neuroscience to help people find calm, clarity, and resilience. Whether you're dealing with burnout, anxiety, or just want to optimize your wellbeing, I'd love to guide you.",
    quote: "The breath is the bridge between the body and the mind.",
    languages: ["English", "Yoruba"],
    rating: 5.0,
    reviewCount: 52,
    responseMinutes: 12,
    verified: true,
    gradient: GRADIENTS[6],
    initials: "ZO",
    offerings: [
      { id: "7a", format: "video", durationMin: 30, priceCents: 9000 },
      { id: "7b", format: "voice", durationMin: 15, priceCents: 5000 },
    ],
    stats: { completedCalls: 189, repeatRate: 82, memberSince: "2025" },
    reviews: [
      {
        id: "r11",
        fanName: "Hannah B.",
        fanInitials: "HB",
        stars: 5,
        note: "Zara's breathwork session was transformative. I've been sleeping better since our call. Already booked my next one.",
        date: "2026-05-25",
      },
    ],
  },
  {
    id: "8",
    handle: "luca-moretti",
    name: "Luca Moretti",
    headline: "Fashion designer & creative strategist",
    category: "Fashion",
    city: "Milan",
    bio: "From the ateliers of Milan to the runways of Paris, I've spent 18 years in fashion. I consult on brand identity, personal style, and the creative side of the business. Whether you're launching a label or refining your look, let's connect.",
    quote: "Style is what happens when taste meets confidence.",
    languages: ["English", "Italian", "French"],
    rating: 4.7,
    reviewCount: 38,
    responseMinutes: 35,
    verified: true,
    gradient: GRADIENTS[7],
    initials: "LM",
    offerings: [
      { id: "8a", format: "video", durationMin: 30, priceCents: 18000 },
      { id: "8b", format: "voice", durationMin: 15, priceCents: 9500 },
    ],
    stats: { completedCalls: 86, repeatRate: 60, memberSince: "2025" },
    reviews: [
      {
        id: "r12",
        fanName: "Olivia C.",
        fanInitials: "OC",
        stars: 5,
        note: "Luca helped me define the visual identity for my clothing brand. His eye for detail is extraordinary.",
        date: "2026-04-28",
      },
    ],
  },
  {
    id: "9",
    handle: "sam-reyes",
    name: "Sam Reyes",
    headline: "Pro gamer & esports commentator",
    category: "Gaming",
    city: "Austin",
    bio: "I've competed at the highest levels of esports and now I commentate for a living. I love talking strategy, the business of gaming, content creation, and how to turn a passion for games into a career. Let's squad up.",
    quote: "The clutch isn't luck. It's a thousand hours of preparation.",
    languages: ["English"],
    rating: 4.6,
    reviewCount: 203,
    responseMinutes: 8,
    verified: true,
    gradient: GRADIENTS[8],
    initials: "SR",
    offerings: [
      { id: "9a", format: "video", durationMin: 15, priceCents: 4000 },
      { id: "9b", format: "video", durationMin: 30, priceCents: 7000 },
      { id: "9c", format: "voice", durationMin: 15, priceCents: 2500 },
    ],
    stats: { completedCalls: 520, repeatRate: 48, memberSince: "2024" },
    reviews: [
      {
        id: "r13",
        fanName: "Chris N.",
        fanInitials: "CN",
        stars: 5,
        note: "Sam reviewed my gameplay VOD and pointed out positioning mistakes I never noticed. Went up two ranks after our session.",
        date: "2026-05-19",
      },
    ],
  },
  {
    id: "10",
    handle: "maya-santos",
    name: "Maya Santos",
    headline: "AI researcher & tech ethicist",
    category: "Tech",
    city: "Seattle",
    bio: "I work at the intersection of AI, ethics, and product design. Previously at a top AI lab, now consulting and speaking about building technology responsibly. Happy to discuss AI careers, research, ethics, or the future of tech.",
    quote: "The question isn't what AI can do — it's what it should do.",
    languages: ["English", "Portuguese"],
    rating: 4.9,
    reviewCount: 31,
    responseMinutes: 40,
    verified: true,
    gradient: GRADIENTS[9],
    initials: "MS",
    offerings: [
      { id: "10a", format: "video", durationMin: 30, priceCents: 15000 },
      { id: "10b", format: "voice", durationMin: 15, priceCents: 8000 },
    ],
    stats: { completedCalls: 67, repeatRate: 74, memberSince: "2025" },
    reviews: [
      {
        id: "r14",
        fanName: "Jordan F.",
        fanInitials: "JF",
        stars: 5,
        note: "Maya gave me the most thoughtful career advice about transitioning into AI safety research. She clearly cares about the field and the people in it.",
        date: "2026-05-12",
      },
    ],
  },
  {
    id: "11",
    handle: "ines-durand",
    name: "Ines Durand",
    headline: "Contemporary artist & gallery curator",
    category: "Art",
    city: "Paris",
    bio: "My work explores the tension between memory and material. I've exhibited in galleries across Europe and now curate emerging talent. Let's talk about your art practice, the gallery world, creative blocks, or what it means to make art in the modern age.",
    quote: "Art doesn't explain — it reveals.",
    languages: ["English", "French"],
    rating: 4.8,
    reviewCount: 28,
    responseMinutes: 20,
    verified: true,
    gradient: GRADIENTS[10],
    initials: "ID",
    offerings: [
      { id: "11a", format: "video", durationMin: 30, priceCents: 11000 },
      { id: "11b", format: "voice", durationMin: 15, priceCents: 6000 },
    ],
    stats: { completedCalls: 72, repeatRate: 68, memberSince: "2025" },
    reviews: [
      {
        id: "r15",
        fanName: "Maria V.",
        fanInitials: "MV",
        stars: 5,
        note: "Ines reviewed my portfolio and gave me the push I needed to apply to the residency I'd been too afraid to try. I got in.",
        date: "2026-05-06",
      },
    ],
  },
  {
    id: "12",
    handle: "jordan-hayes",
    name: "Jordan Hayes",
    headline: "Celebrity fitness trainer & nutritionist",
    category: "Wellness",
    city: "Los Angeles",
    bio: "I've trained Olympic athletes, A-list actors, and everyday people who want to feel their best. My approach combines functional fitness, nutrition science, and mindset work. Let's build your plan together — no cookie-cutter programs here.",
    quote: "Strength isn't built in the gym. It's built in the decision to show up.",
    languages: ["English"],
    rating: 4.7,
    reviewCount: 94,
    responseMinutes: 15,
    verified: true,
    gradient: GRADIENTS[11],
    initials: "JH",
    offerings: [
      { id: "12a", format: "video", durationMin: 15, priceCents: 8000 },
      { id: "12b", format: "video", durationMin: 30, priceCents: 14000 },
      { id: "12c", format: "voice", durationMin: 15, priceCents: 5500 },
    ],
    stats: { completedCalls: 280, repeatRate: 70, memberSince: "2024" },
    reviews: [
      {
        id: "r16",
        fanName: "Ben K.",
        fanInitials: "BK",
        stars: 5,
        note: "Jordan created a custom program for my schedule and goals in one session. Best fitness investment I've made.",
        date: "2026-05-14",
      },
    ],
  },
];

export function getCreatorByHandle(handle: string): Creator | undefined {
  return CREATORS.find((c) => c.handle === handle);
}

export function getCreatorsByCategory(category: string): Creator[] {
  if (category === "All") return CREATORS;
  return CREATORS.filter((c) => c.category === category);
}

export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(0)}`;
}

export function getMinPrice(creator: Creator): number {
  return Math.min(...creator.offerings.map((o) => o.priceCents));
}
