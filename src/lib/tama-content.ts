export type ImageAsset = {
  src: string;
  alt: string;
};

export const heroSlides: ImageAsset[] = [
  { src: "/images/hero-1.jpg", alt: "Gold-lit bar shelves" },
  { src: "/images/hero-2.jpg", alt: "Warm cocktail bar interior" },
  { src: "/images/hero-3.jpg", alt: "Moody bar counter and glassware" },
];

export const storySlides: ImageAsset[] = [
  { src: "/images/story-1.jpg", alt: "Electric blue bar counter" },
  { src: "/images/story-2.jpg", alt: "Chandelier cocktail bar ambience" },
];

export const experienceCards = [
  {
    title: "Craft Brewery",
    description:
      "Small-batch pours, seasonal taps, and tasting flights - served fresh, served cold.",
    image: "/images/experience-brewery.jpg",
  },
  {
    title: "World Cuisine",
    description:
      "Globally inspired plates with bold flavours, refined finishes, and late-night cravings.",
    image: "/images/experience-cuisine.jpg",
  },
  {
    title: "Live Music & Events",
    description:
      "DJ sets, acoustic nights, and curated events - the vibe evolves after dark.",
    image: "/images/experience-events.jpg",
  },
] as const;

export const signatureItems = [
  {
    name: "Smoked Citrus Highball",
    description: "Bright, smoky, ice-cold - finished with citrus oil.",
    image: "/images/signature-1.jpg",
  },
  {
    name: "Tama Tasting Flight",
    description: "A guided flight of our freshest pours - light to bold.",
    image: "/images/signature-2.jpg",
  },
  {
    name: "Black Truffle Pasta",
    description: "Silky ribbons, aged cheese snow, and truffle aroma.",
    image: "/images/signature-3.jpg",
  },
  {
    name: "Garden Mojito",
    description: "Mint, lime, crushed ice - effortlessly clean and crisp.",
    image: "/images/signature-4.jpg",
  },
  {
    name: "Seared Tuna Plate",
    description: "Delicate bites with citrus lift and heat on the finish.",
    image: "/images/signature-5.jpg",
  },
] as const;

export const galleryItems: ImageAsset[] = [
  { src: "/images/gallery-2.jpg", alt: "Chandelier bar backlit bottles" },
  { src: "/images/hero-2.jpg", alt: "Golden bar interior" },
  { src: "/images/hero-1.jpg", alt: "Gold tiled bar walls" },
  { src: "/images/story-1.jpg", alt: "Electric blue bar" },
  { src: "/images/hero-3.jpg", alt: "Moody bar counter" },
  { src: "/images/gallery-1.jpg", alt: "Classic pub corner in monochrome" },
  { src: "/images/experience-brewery.jpg", alt: "Brewery tanks" },
  { src: "/images/experience-events.jpg", alt: "Live stage performance" },
  { src: "/images/signature-2.jpg", alt: "Beer tasting flight" },
  { src: "/images/signature-1.jpg", alt: "Signature cocktail glass" },
  { src: "/images/signature-3.jpg", alt: "Pasta in warm ceramic bowl" },
  { src: "/images/signature-4.jpg", alt: "Cocktail with lime and herbs" },
];

export const testimonials = [
  {
    name: "Aarav S.",
    rating: 5,
    text: "The lighting, the music, the pours - it is a whole mood. Tama feels international.",
  },
  {
    name: "Nia K.",
    rating: 5,
    text: "Service is sharp, plates are beautiful, and the DJ sets are unreal. Perfect for dates.",
  },
  {
    name: "Rohit M.",
    rating: 4,
    text: "Craft selection is serious. The tasting flight was a journey - clean, balanced, premium.",
  },
  {
    name: "Meher A.",
    rating: 5,
    text: "The vibe after 8PM is cinematic. This is nightlife with taste.",
  },
  {
    name: "Kabir P.",
    rating: 5,
    text: "Every corner looks like a photoshoot. The ambience is top-tier.",
  },
  {
    name: "Sana R.",
    rating: 4,
    text: "World Kitchen does not miss. Bold flavours, elegant plating, and beautiful cocktails.",
  },
] as const;


