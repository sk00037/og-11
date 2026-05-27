/* oG-11 — Jeans-only catalog (client inventory) */
const JEANS_CATALOG = [
  /* WOMEN — Baggy Fit */
  { id: "w1", name: "Night Flame Baggy Jeans", price: 1450, originalPrice: 1750, category: "women", fit: "baggy", image: "https://images.unsplash.com/photo-1584370848010-d4f4b5d6a8f0?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 17, badge: "Sale" },
  { id: "w2", name: "Scar Blue Extra Baggy Jeans", price: 1690, originalPrice: null, category: "women", fit: "baggy", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 42, badge: null },
  { id: "w3", name: "Black Mischief Baggy Fit Jeans", price: 1690, originalPrice: null, category: "women", fit: "baggy", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 31, badge: null },
  { id: "w4", name: "Olive Edit Baggy Wide Leg Jeans", price: 1590, originalPrice: null, category: "women", fit: "baggy", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 19, badge: null },

  /* WOMEN — Wide Leg */
  { id: "w5", name: "Boujee Blue Wash Wide Leg Jeans", price: 1750, originalPrice: null, category: "women", fit: "wide-leg", image: "https://images.unsplash.com/photo-1516762689617-e1fcefadefbe?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 8, badge: null },
  { id: "w6", name: "Too Relaxed Wide Leg Jeans", price: 1590, originalPrice: null, category: "women", fit: "wide-leg", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 24, badge: null },
  { id: "w7", name: "Navy Solar Wide Leg Jeans", price: 1790, originalPrice: null, category: "women", fit: "wide-leg", image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 22, badge: null },
  { id: "w8", name: "So Much Attitude Wide Leg Jeans", price: 1750, originalPrice: null, category: "women", fit: "wide-leg", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 15, badge: null },

  /* WOMEN — Bootcut */
  { id: "w9", name: "Midnight Ash Bootcut Jeans", price: 1690, originalPrice: null, category: "women", fit: "bootcut", image: "https://images.unsplash.com/photo-1475178626620-a4d8969dbb8c?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 28, badge: null },
  { id: "w10", name: "Dark Blue Bootcut Flare Jeans", price: 1650, originalPrice: null, category: "women", fit: "bootcut", image: "https://images.unsplash.com/photo-1576995853123-5a10305d93b0?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 14, badge: null },
  { id: "w11", name: "Bohemian Raw Hem Bootcut Jeans", price: 1690, originalPrice: null, category: "women", fit: "bootcut", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=85", sizes: ["24", "26", "28", "30"], reviews: 33, badge: null },
  { id: "w12", name: "Tokyo Trend Bootcut Jeans", price: 1690, originalPrice: 1450, category: "women", fit: "bootcut", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 11, badge: "Sale" },

  /* WOMEN — Straight Fit */
  { id: "w13", name: "Chill In Blue Straight Fit Jeans", price: 1590, originalPrice: null, category: "women", fit: "straight", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 18, badge: null },
  { id: "w14", name: "Not Your Daddy's Straight Leg Jeans", price: 1490, originalPrice: null, category: "women", fit: "straight", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 21, badge: null },
  { id: "w15", name: "Cosmic Blue Straight Fit Jeans", price: 1590, originalPrice: 1290, category: "women", fit: "straight", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=85", sizes: ["24", "26", "28", "30", "32", "34"], reviews: 9, badge: "Sale" },

  /* MEN — Baggy Fit */
  { id: "m1", name: "Baddie Vintage Baggy Jeans", price: 1190, originalPrice: 1990, category: "men", fit: "baggy", image: "https://images.unsplash.com/photo-1576995853123-5a10305d93b0?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 9, badge: "Sale" },
  { id: "m2", name: "Black Manner Edge Baggy Jeans", price: 1790, originalPrice: null, category: "men", fit: "baggy", image: "https://images.unsplash.com/photo-1604176354204-9268737828aa?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 16, badge: null },
  { id: "m3", name: "Aesthetic High Waist Baggy Jeans", price: 1750, originalPrice: null, category: "men", fit: "baggy", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=85", sizes: ["28", "30", "32", "34"], reviews: 12, badge: null },

  /* MEN — Wide Leg */
  { id: "m4", name: "Deconstructed Fly Wide Leg Jeans", price: 1790, originalPrice: null, category: "men", fit: "wide-leg", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 7, badge: null },
  { id: "m5", name: "Muted Blue Wide Leg Jeans", price: 1650, originalPrice: null, category: "men", fit: "wide-leg", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 14, badge: null },

  /* MEN — Bootcut */
  { id: "m6", name: "Midnight Bootcut Jeans", price: 1690, originalPrice: null, category: "men", fit: "bootcut", image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=85", sizes: ["28", "30", "32", "34"], reviews: 10, badge: null },
  { id: "m7", name: "Vintage Wash Bootcut Jeans", price: 1590, originalPrice: null, category: "men", fit: "bootcut", image: "https://images.unsplash.com/photo-1475178626620-a4d8969dbb8c?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 8, badge: null },

  /* MEN — Straight Fit */
  { id: "m8", name: "Cosmic Blue Dad Fit Straight Jeans", price: 1590, originalPrice: null, category: "men", fit: "straight", image: "https://images.unsplash.com/photo-1604176354204-9268737828aa?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 24, badge: null },
  { id: "m9", name: "After Dark Straight Fit Jeans", price: 1290, originalPrice: 1590, category: "men", fit: "straight", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 38, badge: "Sale" },
  { id: "m10", name: "Blackish Super Rise Straight Jeans", price: 1190, originalPrice: 1690, category: "men", fit: "straight", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=800&q=85", sizes: ["28", "30", "32", "34"], reviews: 22, badge: "Sale" },
  { id: "m11", name: "Copper Blue Loose Straight Jeans", price: 1190, originalPrice: 1890, category: "men", fit: "straight", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 11, badge: "Sale" },
  { id: "m12", name: "Chill In Blue Straight Fit Jeans", price: 1590, originalPrice: null, category: "men", fit: "straight", image: "https://images.unsplash.com/photo-1576995853123-5a10305d93b0?w=800&q=85", sizes: ["28", "30", "32", "34", "36"], reviews: 15, badge: null },
];
