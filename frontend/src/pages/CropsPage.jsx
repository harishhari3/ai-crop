import { useState } from 'react';
import { Search, Thermometer, Droplets, CloudRain, FlaskConical, Leaf, ChevronDown, ChevronUp, X } from 'lucide-react';

/* ──────────────────────────────────────────────
   PLANT DATA – 64 plants with full specifications
────────────────────────────────────────────── */
const CROPS = [
  {
    id: 1, emoji: '🌾', name: 'Rice', season: 'Kharif',
    soil: { N: '80–120', P: '40–60', K: '40–60', pH: '6.0–7.0', moisture: '70–80%' },
    climate: { temp: '25–35°C', humidity: '70–80%', rainfall: '150–300 mm' },
    fertilizer: 'Urea, DAP, MOP', duration: '90–120 days',
    desc: 'Staple cereal crop grown in flooded fields. Prefers warm, humid climate with ample water supply.',
    tips: 'Transplant seedlings 21–25 days after sowing. Maintain 5 cm standing water during tillering stage.',
    color: 'from-yellow-600/20 to-yellow-800/5', accent: 'text-yellow-400', border: 'hover:border-yellow-600/40',
  },
  {
    id: 2, emoji: '🌿', name: 'Wheat', season: 'Rabi',
    soil: { N: '100–120', P: '60–80', K: '40–60', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '15–25°C', humidity: '50–70%', rainfall: '75–150 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '100–130 days',
    desc: 'Major food grain grown in cool season. Requires well-drained loamy soil with good fertility.',
    tips: 'Sow in October–November. Apply first irrigation 21 days after sowing (crown root initiation stage).',
    color: 'from-amber-600/20 to-amber-800/5', accent: 'text-amber-400', border: 'hover:border-amber-600/40',
  },
  {
    id: 3, emoji: '🌽', name: 'Maize', season: 'Kharif',
    soil: { N: '80–120', P: '40–60', K: '40–60', pH: '5.8–7.0', moisture: '60–80%' },
    climate: { temp: '20–30°C', humidity: '60–80%', rainfall: '100–200 mm' },
    fertilizer: 'Urea, DAP, MOP', duration: '80–110 days',
    desc: 'Versatile cereal used for food, fodder, and industry. Highly adaptable to various climates.',
    tips: 'Maintain 75 cm row spacing. Apply nitrogen in split doses — at sowing, knee-high stage, and tasseling.',
    color: 'from-orange-600/20 to-orange-800/5', accent: 'text-orange-400', border: 'hover:border-orange-600/40',
  },
  {
    id: 4, emoji: '🫘', name: 'Soybean', season: 'Kharif',
    soil: { N: '20–30', P: '60–80', K: '40–60', pH: '6.0–7.0', moisture: '60–70%' },
    climate: { temp: '20–30°C', humidity: '60–70%', rainfall: '450–700 mm' },
    fertilizer: 'Rhizobium biofertilizer, SSP, MOP', duration: '90–120 days',
    desc: 'Protein-rich legume that fixes atmospheric nitrogen. Excellent rotation crop for soil health.',
    tips: 'Treat seeds with Rhizobium culture before sowing. Avoid waterlogging as it severely reduces yield.',
    color: 'from-green-600/20 to-green-800/5', accent: 'text-green-400', border: 'hover:border-green-600/40',
  },
  {
    id: 5, emoji: '🌱', name: 'Cotton', season: 'Kharif',
    soil: { N: '80–120', P: '40–60', K: '40–60', pH: '6.0–8.0', moisture: '50–70%' },
    climate: { temp: '25–35°C', humidity: '50–70%', rainfall: '600–1200 mm' },
    fertilizer: 'Urea, SSP, MOP, zinc sulfate', duration: '150–180 days',
    desc: 'Cash crop known as "White Gold". Requires long frost-free season with adequate sunshine.',
    tips: 'Plant on ridges for better drainage. Use integrated pest management for bollworm control.',
    color: 'from-slate-600/20 to-slate-800/5', accent: 'text-slate-300', border: 'hover:border-slate-500/40',
  },
  {
    id: 6, emoji: '🎋', name: 'Sugarcane', season: 'Annual',
    soil: { N: '150–200', P: '60–80', K: '100–150', pH: '6.0–8.0', moisture: '60–80%' },
    climate: { temp: '25–38°C', humidity: '60–80%', rainfall: '1000–1500 mm' },
    fertilizer: 'Urea, SSP, MOP, Press mud compost', duration: '12–18 months',
    desc: 'Tall perennial grass yielding sugar and ethanol. Requires deep, well-drained fertile soil.',
    tips: 'Plant in February–March (spring). Earthing-up at 60 and 90 days controls weeds and supports stalks.',
    color: 'from-lime-600/20 to-lime-800/5', accent: 'text-lime-400', border: 'hover:border-lime-600/40',
  },
  {
    id: 7, emoji: '🥜', name: 'Groundnut', season: 'Kharif',
    soil: { N: '20–30', P: '40–60', K: '60–80', pH: '6.0–7.0', moisture: '50–70%' },
    climate: { temp: '25–35°C', humidity: '50–70%', rainfall: '500–1000 mm' },
    fertilizer: 'SSP, MOP, Gypsum', duration: '90–120 days',
    desc: 'Oilseed crop rich in protein and healthy fats. Fixes nitrogen and improves soil structure.',
    tips: 'Apply gypsum at pegging stage (35–40 DAS) for better pod development. Light sandy loam soil ideal.',
    color: 'from-red-600/20 to-red-800/5', accent: 'text-red-400', border: 'hover:border-red-600/40',
  },
  {
    id: 8, emoji: '🌻', name: 'Sunflower', season: 'Rabi',
    soil: { N: '80–100', P: '40–60', K: '40–60', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '18–28°C', humidity: '40–60%', rainfall: '600–900 mm' },
    fertilizer: 'Urea, SSP, MOP, Boron', duration: '80–110 days',
    desc: 'Oilseed crop with heliotropic flowers. Drought-tolerant and adaptable to various soil types.',
    tips: 'Hand pollination or bee colonies boost seed set. Apply boron to avoid hollow heart disease.',
    color: 'from-yellow-500/20 to-yellow-700/5', accent: 'text-yellow-300', border: 'hover:border-yellow-500/40',
  },
  {
    id: 9, emoji: '🌿', name: 'Mustard', season: 'Rabi',
    soil: { N: '60–80', P: '40–60', K: '20–40', pH: '6.0–7.5', moisture: '40–60%' },
    climate: { temp: '10–25°C', humidity: '40–60%', rainfall: '300–500 mm' },
    fertilizer: 'Urea, SSP, Sulfur', duration: '80–100 days',
    desc: 'Important edible oilseed and condiment crop. Frost-resistant and grows well in drier conditions.',
    tips: 'Sow in October–November. Apply sulfur fertilizer for better oil content and yield.',
    color: 'from-yellow-600/20 to-yellow-900/5', accent: 'text-yellow-500', border: 'hover:border-yellow-600/40',
  },
  {
    id: 10, emoji: '🌾', name: 'Barley', season: 'Rabi',
    soil: { N: '60–80', P: '30–40', K: '20–30', pH: '6.5–8.0', moisture: '40–60%' },
    climate: { temp: '12–22°C', humidity: '40–60%', rainfall: '50–100 mm' },
    fertilizer: 'Urea, SSP', duration: '90–110 days',
    desc: 'Hardy cereal tolerating drought, salinity, and alkalinity. Used for malt, food, and fodder.',
    tips: 'Excellent choice for saline/alkaline soils where wheat fails. Requires less water than wheat.',
    color: 'from-amber-700/20 to-amber-900/5', accent: 'text-amber-300', border: 'hover:border-amber-700/40',
  },
  {
    id: 11, emoji: '🫘', name: 'Chickpea', season: 'Rabi',
    soil: { N: '20–30', P: '40–60', K: '20–30', pH: '6.0–7.5', moisture: '40–60%' },
    climate: { temp: '10–25°C', humidity: '40–60%', rainfall: '400–600 mm' },
    fertilizer: 'Rhizobium, SSP, Zinc', duration: '90–120 days',
    desc: 'Protein-rich pulse crop. Nitrogen-fixing legume that improves soil fertility for next crop.',
    tips: 'Raised beds reduce waterlogging risk. Wilt-resistant varieties recommended in prone areas.',
    color: 'from-orange-700/20 to-orange-900/5', accent: 'text-orange-300', border: 'hover:border-orange-700/40',
  },
  {
    id: 12, emoji: '🟤', name: 'Lentil', season: 'Rabi',
    soil: { N: '20', P: '40–60', K: '20–30', pH: '6.0–7.5', moisture: '40–60%' },
    climate: { temp: '8–25°C', humidity: '40–60%', rainfall: '300–500 mm' },
    fertilizer: 'Rhizobium, SSP', duration: '80–100 days',
    desc: 'Cool-season legume with high protein content. Tolerates mild frost and cold temperatures.',
    tips: 'Seed inoculation with Rhizobium essential. Avoid heavy soils — prefers light loam.',
    color: 'from-rose-700/20 to-rose-900/5', accent: 'text-rose-300', border: 'hover:border-rose-700/40',
  },
  {
    id: 13, emoji: '🫘', name: 'Mung Bean', season: 'Zaid',
    soil: { N: '20–30', P: '40–60', K: '20–40', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '25–35°C', humidity: '50–70%', rainfall: '600–900 mm' },
    fertilizer: 'Rhizobium, SSP, MOP', duration: '55–75 days',
    desc: 'Short-duration summer pulse rich in protein. Perfect for multiple cropping systems.',
    tips: 'Quick-maturing — ideal after wheat harvest. Harvest pods as they mature to avoid shattering.',
    color: 'from-emerald-600/20 to-emerald-800/5', accent: 'text-emerald-400', border: 'hover:border-emerald-600/40',
  },
  {
    id: 14, emoji: '🥔', name: 'Potato', season: 'Rabi',
    soil: { N: '120–150', P: '60–80', K: '100–120', pH: '5.2–6.4', moisture: '60–80%' },
    climate: { temp: '15–20°C', humidity: '60–80%', rainfall: '400–600 mm' },
    fertilizer: 'Urea, SSP, MOP, Micronutrients', duration: '70–90 days',
    desc: 'High-value vegetable tuber crop. Prefers cool climate, loose well-drained acidic soil.',
    tips: 'Plant certified disease-free seed tubers. Hill-up at 30 days for better tuber formation.',
    color: 'from-stone-600/20 to-stone-800/5', accent: 'text-stone-300', border: 'hover:border-stone-500/40',
  },
  {
    id: 15, emoji: '🍅', name: 'Tomato', season: 'Annual',
    soil: { N: '150–200', P: '80–100', K: '100–150', pH: '6.0–7.0', moisture: '60–80%' },
    climate: { temp: '20–27°C', humidity: '50–70%', rainfall: '400–600 mm' },
    fertilizer: 'Urea, SSP, MOP, Calcium, Boron', duration: '90–120 days',
    desc: 'Most widely grown vegetable crop globally. Sensitive to extreme temperatures and frost.',
    tips: 'Stake plants at 30 cm height. Avoid overhead irrigation to prevent fungal diseases.',
    color: 'from-red-500/20 to-red-700/5', accent: 'text-red-400', border: 'hover:border-red-500/40',
  },
  {
    id: 16, emoji: '🧅', name: 'Onion', season: 'Rabi',
    soil: { N: '100–120', P: '50–70', K: '80–100', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '13–24°C', humidity: '40–60%', rainfall: '300–500 mm' },
    fertilizer: 'Urea, SSP, MOP, Zinc Sulfate', duration: '100–120 days',
    desc: 'High-value bulb crop with strong anti-fungal and anti-bacterial properties.',
    tips: 'Stop irrigation 15 days before harvest for bulb maturity. Cure bulbs for 7–10 days before storage.',
    color: 'from-purple-600/20 to-purple-800/5', accent: 'text-purple-400', border: 'hover:border-purple-600/40',
  },
  {
    id: 17, emoji: '🍌', name: 'Banana', season: 'Annual',
    soil: { N: '200–300', P: '60–80', K: '300–400', pH: '6.0–7.5', moisture: '70–80%' },
    climate: { temp: '25–35°C', humidity: '70–90%', rainfall: '1200–2000 mm' },
    fertilizer: 'Urea, SSP, MOP, Magnesium, Boron', duration: '10–15 months',
    desc: 'Tropical fruit crop with very high potassium demand. Produces year-round in warm climates.',
    tips: 'Drip irrigation with fertigation is most efficient. Remove suckers leaving one ratoon per mother plant.',
    color: 'from-yellow-400/20 to-yellow-600/5', accent: 'text-yellow-300', border: 'hover:border-yellow-400/40',
  },
  {
    id: 18, emoji: '🥭', name: 'Mango', season: 'Annual',
    soil: { N: '1 kg/tree', P: '500 g/tree', K: '1 kg/tree', pH: '5.5–7.5', moisture: '50–70%' },
    climate: { temp: '24–37°C', humidity: '40–60%', rainfall: '750–1000 mm' },
    fertilizer: 'FYM, Urea, SSP, MOP per tree', duration: '5–8 years (first fruit)',
    desc: '"King of Fruits" — a tropical tree fruit. Requires dry period for flowering and fruiting.',
    tips: 'Do not irrigate Nov–Feb to induce flowering. Prune after harvest to maintain shape and productivity.',
    color: 'from-orange-400/20 to-orange-600/5', accent: 'text-orange-300', border: 'hover:border-orange-400/40',
  },
  {
    id: 19, emoji: '🍇', name: 'Grapes', season: 'Annual',
    soil: { N: '40–60 g/vine', P: '30–40 g/vine', K: '60–80 g/vine', pH: '6.5–7.5', moisture: '50–70%' },
    climate: { temp: '15–35°C', humidity: '40–70%', rainfall: '500–900 mm' },
    fertilizer: 'Urea, SSP, MOP per vine stage', duration: '2–3 years (first harvest)',
    desc: 'Woody vine producing berries for fresh consumption, raisins, and wine. Thrives in Mediterranean climate.',
    tips: 'Pruning in January is critical for yield. Gibberellin spray at berry set improves bunch size.',
    color: 'from-violet-600/20 to-violet-800/5', accent: 'text-violet-400', border: 'hover:border-violet-600/40',
  },
  {
    id: 20, emoji: '🍎', name: 'Apple', season: 'Annual',
    soil: { N: '70–100 g/tree', P: '50–60 g/tree', K: '50–70 g/tree', pH: '5.5–6.5', moisture: '50–70%' },
    climate: { temp: '5–25°C', humidity: '50–70%', rainfall: '1000–1250 mm' },
    fertilizer: 'Urea, SSP, MOP, Calcium, Magnesium', duration: '4–5 years (first fruit)',
    desc: 'Temperate fruit requiring chilling hours (<7°C) for breaking dormancy and proper flowering.',
    tips: 'Requires 1000–1500 chilling hours. Hand thin excess fruitlets at 20 mm size for better size.',
    color: 'from-red-600/20 to-red-800/5', accent: 'text-red-300', border: 'hover:border-red-600/40',
  },
  {
    id: 21, emoji: '☕', name: 'Coffee', season: 'Annual',
    soil: { N: '100–150 kg/ha', P: '40–60 kg/ha', K: '80–120 kg/ha', pH: '5.5–6.5', moisture: '60–80%' },
    climate: { temp: '15–28°C', humidity: '70–90%', rainfall: '1500–2000 mm' },
    fertilizer: 'Urea, SSP, MOP, Zinc, Boron', duration: '3–4 years (first berry)',
    desc: 'Shade-loving evergreen shrub grown in high-altitude tropical zones. Arabica vs Robusta varieties.',
    tips: 'Grow under shade trees for Arabica. Pulp coffee fruit same day of harvest for premium quality.',
    color: 'from-brown-600/20 to-stone-800/5', accent: 'text-stone-400', border: 'hover:border-stone-600/40',
  },
  {
    id: 22, emoji: '🍵', name: 'Tea', season: 'Annual',
    soil: { N: '150–200 kg/ha', P: '40–60 kg/ha', K: '80–120 kg/ha', pH: '4.5–6.0', moisture: '70–80%' },
    climate: { temp: '18–28°C', humidity: '75–95%', rainfall: '1500–2500 mm' },
    fertilizer: 'Urea, SSP, MOP in split doses', duration: '3–5 years (first pluck)',
    desc: 'Acidic-soil loving shrub requiring well-distributed rainfall. Premium quality from high altitudes.',
    tips: 'Maintain soil pH between 4.5–5.5. Shade trees on slopes prevent soil erosion and moisture loss.',
    color: 'from-emerald-700/20 to-emerald-900/5', accent: 'text-emerald-300', border: 'hover:border-emerald-700/40',
  },
  {
    id: 23, emoji: '🌶️', name: 'Chilli', season: 'Kharif',
    soil: { N: '100–120', P: '50–60', K: '50–60', pH: '6.0–7.0', moisture: '60–75%' },
    climate: { temp: '20–30°C', humidity: '60–80%', rainfall: '600–1000 mm' },
    fertilizer: 'Urea, SSP, MOP, Calcium, Boron', duration: '120–150 days',
    desc: 'Spicy vegetable/spice crop with high export value. Rich in vitamin C and capsaicin.',
    tips: 'Stake plants at 30 days. Apply calcium sprays to prevent blossom end rot. Avoid over watering.',
    color: 'from-red-500/20 to-red-700/5', accent: 'text-red-500', border: 'hover:border-red-500/40',
  },
  {
    id: 24, emoji: '🌴', name: 'Coconut', season: 'Annual',
    soil: { N: '500 g/palm', P: '320 g/palm', K: '1200 g/palm', pH: '5.5–8.0', moisture: '60–80%' },
    climate: { temp: '27–35°C', humidity: '70–90%', rainfall: '1500–2000 mm' },
    fertilizer: 'Urea, SSP, MOP, Micro-nutrients per palm', duration: '6–10 years (first nut)',
    desc: '"Tree of Life" — all parts are useful. Highly salt-tolerant, ideal for coastal regions.',
    tips: 'Apply fertilizer in two splits — May–June and Sept–Oct. Maintain green manure basin around trunk.',
    color: 'from-teal-600/20 to-teal-800/5', accent: 'text-teal-400', border: 'hover:border-teal-600/40',
  },
  {
    id: 25, emoji: '🥬', name: 'Spinach', season: 'Rabi',
    soil: { N: '80–100', P: '40–60', K: '40–60', pH: '6.0–7.5', moisture: '60–80%' },
    climate: { temp: '10–20°C', humidity: '60–80%', rainfall: '300–500 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '30–50 days',
    desc: 'Fast-growing leafy green packed with iron, calcium, and vitamins A & C. Ideal for multiple cuts.',
    tips: 'Harvest outer leaves progressively for continuous yield. Sow fresh seeds every 3 weeks for steady supply.',
    color: 'from-green-500/20 to-green-700/5', accent: 'text-green-300', border: 'hover:border-green-500/40',
  },
  {
    id: 26, emoji: '🥦', name: 'Cabbage', season: 'Rabi',
    soil: { N: '100–120', P: '50–70', K: '60–80', pH: '6.0–7.5', moisture: '60–80%' },
    climate: { temp: '15–20°C', humidity: '60–80%', rainfall: '380–500 mm' },
    fertilizer: 'Urea, SSP, MOP, Boron', duration: '70–120 days',
    desc: 'Cool-season brassica with dense leafy head. Very high yielding under good temperature and nutrition.',
    tips: 'Transplant 4–5 week old seedlings. Apply boron to prevent hollow stem. Earth-up at 30 days.',
    color: 'from-emerald-500/20 to-emerald-700/5', accent: 'text-emerald-300', border: 'hover:border-emerald-500/40',
  },
  {
    id: 27, emoji: '🤍', name: 'Cauliflower', season: 'Rabi',
    soil: { N: '100–150', P: '60–80', K: '60–80', pH: '6.0–7.0', moisture: '60–80%' },
    climate: { temp: '15–22°C', humidity: '60–80%', rainfall: '400–600 mm' },
    fertilizer: 'Urea, SSP, MOP, Boron, Molybdenum', duration: '60–120 days',
    desc: 'White-curded brassica requiring precise temperature for curd formation. Nutrient-intensive crop.',
    tips: 'Tie outer leaves over curd for blanching. Molybdenum foliar spray at curd initiation prevents whiptail.',
    color: 'from-gray-400/20 to-gray-600/5', accent: 'text-gray-300', border: 'hover:border-gray-400/40',
  },
  {
    id: 28, emoji: '🍆', name: 'Brinjal', season: 'Kharif',
    soil: { N: '100–120', P: '50–60', K: '50–60', pH: '5.5–6.8', moisture: '60–75%' },
    climate: { temp: '22–30°C', humidity: '60–80%', rainfall: '600–1000 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM', duration: '90–150 days',
    desc: 'Warm-season solanaceous vegetable highly popular in South Asia. Very high yielding under good management.',
    tips: 'Use yellow sticky traps for shoot and fruit borer monitoring. Harvest fruits at immature stage for quality.',
    color: 'from-purple-500/20 to-purple-700/5', accent: 'text-purple-300', border: 'hover:border-purple-500/40',
  },
  {
    id: 29, emoji: '🌿', name: 'Okra', season: 'Kharif',
    soil: { N: '80–100', P: '40–60', K: '40–60', pH: '6.0–7.0', moisture: '60–75%' },
    climate: { temp: '25–35°C', humidity: '60–80%', rainfall: '600–1000 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '45–65 days',
    desc: 'Warm-season vegetable also known as Lady Finger / Bhindi. Rich in dietary fibre and vitamins.',
    tips: 'Harvest pods at 5–7 days after flowering (5–8 cm long). Over-mature pods become fibrous and unmarketable.',
    color: 'from-lime-500/20 to-lime-700/5', accent: 'text-lime-300', border: 'hover:border-lime-500/40',
  },
  {
    id: 30, emoji: '🍉', name: 'Watermelon', season: 'Zaid',
    soil: { N: '80–100', P: '40–60', K: '60–80', pH: '6.0–7.0', moisture: '50–70%' },
    climate: { temp: '25–38°C', humidity: '40–70%', rainfall: '400–600 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM', duration: '70–90 days',
    desc: 'Large juicy summer fruit with 90% water content. Thrives in sandy loam soils with long warm summers.',
    tips: 'Tap fruit — hollow sound indicates maturity. Place fruits on dry straw to prevent soil contact rot.',
    color: 'from-red-400/20 to-green-700/5', accent: 'text-green-300', border: 'hover:border-green-400/40',
  },
  {
    id: 31, emoji: '🍈', name: 'Muskmelon', season: 'Zaid',
    soil: { N: '60–80', P: '40–60', K: '60–80', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '25–35°C', humidity: '40–65%', rainfall: '300–500 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '75–100 days',
    desc: 'Sweet aromatic melon for summer. Requires dry weather during fruit development for sugar accumulation.',
    tips: 'Reduce irrigation as fruits near maturity to concentrate sugar. Fruit ready when stem slips off easily.',
    color: 'from-orange-300/20 to-orange-500/5', accent: 'text-orange-200', border: 'hover:border-orange-300/40',
  },
  {
    id: 32, emoji: '🫛', name: 'Peas', season: 'Rabi',
    soil: { N: '20–30', P: '50–60', K: '40–50', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '10–22°C', humidity: '50–70%', rainfall: '400–600 mm' },
    fertilizer: 'Rhizobium, SSP, MOP', duration: '60–90 days',
    desc: 'Cool-season legume with sweet tender pods. Dual-purpose — green pods and dry grain production.',
    tips: 'Inoculate seeds with Rhizobium before sowing. Provide trellis support for tall climbing varieties.',
    color: 'from-green-400/20 to-green-600/5', accent: 'text-green-200', border: 'hover:border-green-400/40',
  },
  {
    id: 33, emoji: '🥕', name: 'Carrot', season: 'Rabi',
    soil: { N: '40–60', P: '30–40', K: '40–60', pH: '6.0–7.0', moisture: '60–80%' },
    climate: { temp: '10–18°C', humidity: '50–70%', rainfall: '300–500 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '70–90 days',
    desc: 'Root vegetable rich in beta-carotene. Requires deep, loose, stone-free sandy loam for straight roots.',
    tips: 'Thin seedlings to 5 cm spacing at 3-week stage. Avoid fresh manure at sowing — causes forked roots.',
    color: 'from-orange-500/20 to-orange-700/5', accent: 'text-orange-200', border: 'hover:border-orange-500/40',
  },
  {
    id: 34, emoji: '🧄', name: 'Garlic', season: 'Rabi',
    soil: { N: '80–100', P: '40–60', K: '60–80', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '12–20°C', humidity: '40–60%', rainfall: '300–500 mm' },
    fertilizer: 'Urea, SSP, MOP, Sulfur', duration: '120–150 days',
    desc: 'Pungent bulb spice with high medicinal value. Requires cool growing season and dry harvest conditions.',
    tips: 'Plant individual cloves 5 cm deep. Apply sulfur fertilizer for better flavor and bulb development.',
    color: 'from-gray-400/20 to-gray-600/5', accent: 'text-gray-200', border: 'hover:border-gray-400/40',
  },
  {
    id: 35, emoji: '🫚', name: 'Ginger', season: 'Kharif',
    soil: { N: '80–100', P: '40–60', K: '80–100', pH: '5.5–6.5', moisture: '70–80%' },
    climate: { temp: '22–30°C', humidity: '70–90%', rainfall: '1500–1800 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM, Neem cake', duration: '8–10 months',
    desc: 'Aromatic rhizome spice used fresh and dried. Thrives in partial shade with well-drained organic rich soil.',
    tips: 'Plant seed rhizomes with at least 2 buds. Apply thick leaf mulch to retain moisture and suppress weeds.',
    color: 'from-yellow-700/20 to-yellow-900/5', accent: 'text-yellow-200', border: 'hover:border-yellow-700/40',
  },
  {
    id: 36, emoji: '🟡', name: 'Turmeric', season: 'Kharif',
    soil: { N: '80–100', P: '40–60', K: '80–100', pH: '5.5–7.0', moisture: '70–80%' },
    climate: { temp: '25–35°C', humidity: '70–90%', rainfall: '1500–2000 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM', duration: '8–9 months',
    desc: 'Golden spice with powerful anti-inflammatory curcumin. Requires well-distributed rainfall and partial shade.',
    tips: 'Intercrop with coconut or areca nut for shade. Harvest when leaves yellow and dry in November–January.',
    color: 'from-yellow-500/20 to-amber-700/5', accent: 'text-yellow-200', border: 'hover:border-yellow-500/40',
  },
  {
    id: 37, emoji: '🌿', name: 'Jute', season: 'Kharif',
    soil: { N: '40–60', P: '20–30', K: '20–30', pH: '6.0–7.5', moisture: '60–80%' },
    climate: { temp: '25–35°C', humidity: '70–90%', rainfall: '1000–2000 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '100–120 days',
    desc: 'Natural bast fiber crop called "Golden Fiber". Requires warm humid climate and alluvial soil.',
    tips: 'Ret stalks in slow-moving water for 10–15 days for fiber extraction. Harvest at early flowering stage.',
    color: 'from-amber-600/20 to-amber-900/5', accent: 'text-amber-200', border: 'hover:border-amber-600/40',
  },
  {
    id: 38, emoji: '⚪', name: 'Sesame', season: 'Kharif',
    soil: { N: '30–40', P: '20–30', K: '20–30', pH: '5.5–7.5', moisture: '40–60%' },
    climate: { temp: '25–35°C', humidity: '40–60%', rainfall: '400–700 mm' },
    fertilizer: 'Urea, SSP, MOP, Sulfur', duration: '70–90 days',
    desc: 'Ancient oilseed crop called "Queen of Oilseeds". Highly drought tolerant with rich oil and protein content.',
    tips: 'Broadcast sow thinly — sesame seeds are tiny. Harvest before full maturity to avoid capsule shattering.',
    color: 'from-stone-500/20 to-stone-700/5', accent: 'text-stone-200', border: 'hover:border-stone-500/40',
  },
  {
    id: 39, emoji: '🍍', name: 'Pineapple', season: 'Annual',
    soil: { N: '80–100', P: '20–30', K: '100–150', pH: '4.5–6.5', moisture: '60–80%' },
    climate: { temp: '22–32°C', humidity: '70–80%', rainfall: '1000–1500 mm' },
    fertilizer: 'Urea, MOP, Foliar micronutrient sprays', duration: '15–24 months',
    desc: 'Tropical bromeliad fruit with distinctive sweet-tart flavor. Tolerates poor acidic soils remarkably well.',
    tips: 'Ethephon spray induces uniform flowering for synchronized harvest. Plant on raised beds for drainage.',
    color: 'from-yellow-400/20 to-amber-600/5', accent: 'text-yellow-200', border: 'hover:border-yellow-400/40',
  },
  {
    id: 40, emoji: '🧡', name: 'Papaya', season: 'Annual',
    soil: { N: '100–200', P: '100–200', K: '200–250', pH: '6.0–7.0', moisture: '60–80%' },
    climate: { temp: '25–35°C', humidity: '60–80%', rainfall: '1000–2000 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM per plant', duration: '9–12 months (first fruit)',
    desc: 'Fast-growing tropical fruit tree with digestive enzyme papain. Bears fruit within one year of planting.',
    tips: 'Plant hermaphrodite varieties or 1 male per 10 females. Avoid waterlogging — most sensitive to it.',
    color: 'from-orange-300/20 to-orange-500/5', accent: 'text-orange-200', border: 'hover:border-orange-300/40',
  },
  {
    id: 41, emoji: '💚', name: 'Guava', season: 'Annual',
    soil: { N: '260 g/tree', P: '180 g/tree', K: '260 g/tree', pH: '4.5–8.2', moisture: '50–70%' },
    climate: { temp: '23–28°C', humidity: '50–80%', rainfall: '1000–2000 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM per tree age', duration: '2–3 years (first harvest)',
    desc: 'Hardy tropical fruit tree with extraordinary soil adaptability. Highest vitamin C of common fruits.',
    tips: 'Stress-prune after monsoon crop to induce better winter crop. Train a single-stemmed main trunk.',
    color: 'from-green-300/20 to-green-500/5', accent: 'text-green-200', border: 'hover:border-green-300/40',
  },
  {
    id: 42, emoji: '❤️', name: 'Pomegranate', season: 'Annual',
    soil: { N: '625 g/tree', P: '250 g/tree', K: '175 g/tree', pH: '5.5–7.5', moisture: '50–70%' },
    climate: { temp: '25–38°C', humidity: '40–60%', rainfall: '500–800 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM per bearing tree', duration: '3–4 years (commercial yield)',
    desc: 'Drought-tolerant fruit shrub with antioxidant-rich arils. Thrives in arid and semi-arid climates.',
    tips: 'Bahar treatment (withholding water + pruning) regulates bearing season. Bag fruits to prevent sunburn.',
    color: 'from-red-400/20 to-red-600/5', accent: 'text-red-200', border: 'hover:border-red-400/40',
  },
  {
    id: 43, emoji: '🍓', name: 'Strawberry', season: 'Rabi',
    soil: { N: '40–60', P: '40–60', K: '60–80', pH: '5.5–6.5', moisture: '60–80%' },
    climate: { temp: '15–22°C', humidity: '60–80%', rainfall: '700–1000 mm' },
    fertilizer: 'Urea, SSP, MOP, Calcium, Boron', duration: '90–120 days (first harvest)',
    desc: 'Fragrant soft fruit on low-growing plants. Highly sensitive to frost, waterlogging, and heat stress.',
    tips: 'Mulch with black plastic film for weed control and clean fruits. Use drip irrigation exclusively.',
    color: 'from-red-400/20 to-pink-600/5', accent: 'text-pink-300', border: 'hover:border-pink-400/40',
  },
  {
    id: 44, emoji: '🛢️', name: 'Castor', season: 'Kharif',
    soil: { N: '40–60', P: '30–40', K: '30–40', pH: '6.0–7.5', moisture: '40–60%' },
    climate: { temp: '25–35°C', humidity: '40–60%', rainfall: '500–750 mm' },
    fertilizer: 'Urea, SSP, MOP', duration: '150–180 days',
    desc: 'Industrial oilseed yielding castor oil used in lubricants, pharmaceuticals, and biofuel production.',
    tips: 'Deep tap root makes it drought-tolerant. Avoid waterlogging. Stagger picking of spikes as they mature.',
    color: 'from-cyan-600/20 to-cyan-800/5', accent: 'text-cyan-400', border: 'hover:border-cyan-600/40',
  },

  /* ── 🌸 FLOWER PLANTS (10) ─────────────────── */
  {
    id: 45, emoji: '🌹', name: 'Rose', season: 'Flower',
    soil: { N: '40–60', P: '30–40', K: '40–60', pH: '6.0–7.0', moisture: '50–70%' },
    climate: { temp: '15–28°C', humidity: '50–70%', rainfall: '750–1000 mm' },
    fertilizer: 'FYM, Urea, SSP, MOP, Micronutrients', duration: 'Perennial (blooms year-round)',
    desc: '"Queen of Flowers" — Rosa spp. cultivated for fragrance, aesthetics, rosewater, and medicinal uses.',
    tips: 'Prune to 45 cm height after each flush. Apply balanced fertilizer every 3 weeks during active growth.',
    color: 'from-pink-500/20 to-pink-700/5', accent: 'text-pink-400', border: 'hover:border-pink-500/40',
  },
  {
    id: 46, emoji: '🌼', name: 'Marigold', season: 'Flower',
    soil: { N: '40–60', P: '30–50', K: '30–50', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '18–30°C', humidity: '40–70%', rainfall: '400–700 mm' },
    fertilizer: 'FYM, Urea, SSP, MOP', duration: '60–90 days',
    desc: 'Hardy annual used for garlands, religious offerings, and natural nematode repellent in intercropping.',
    tips: 'Pinch growing tips at 15 days to promote bushy growth. Harvest flowers when fully open for max shelf life.',
    color: 'from-orange-500/20 to-orange-700/5', accent: 'text-orange-400', border: 'hover:border-orange-500/40',
  },
  {
    id: 47, emoji: '🤍', name: 'Jasmine', season: 'Flower',
    soil: { N: '40–50', P: '30–40', K: '30–40', pH: '6.5–7.5', moisture: '60–75%' },
    climate: { temp: '20–35°C', humidity: '60–80%', rainfall: '750–1000 mm' },
    fertilizer: 'FYM, Urea, SSP, MOP', duration: 'Perennial (2–3 years to peak yield)',
    desc: 'Fragrant flower with high commercial value for perfumery, jasmine tea, and garland making.',
    tips: 'Harvest buds in the evening just before they open for maximum fragrance. Prune lightly after each flush.',
    color: 'from-white/10 to-slate-700/5', accent: 'text-slate-200', border: 'hover:border-slate-300/40',
  },
  {
    id: 48, emoji: '🪷', name: 'Lotus', season: 'Flower',
    soil: { N: '30–40', P: '20–30', K: '30–40', pH: '6.0–8.0', moisture: 'Aquatic' },
    climate: { temp: '25–35°C', humidity: '60–80%', rainfall: '800–1500 mm' },
    fertilizer: 'FYM, slow-release aquatic fertilizers', duration: 'Perennial aquatic plant',
    desc: 'India\'s national flower — sacred aquatic plant. Edible seeds and rhizomes used in food and medicine.',
    tips: 'Grow in 30–60 cm water depth. Divide rhizomes every 3 years. Full sunlight (6+ hours/day) essential.',
    color: 'from-pink-400/20 to-rose-600/5', accent: 'text-pink-300', border: 'hover:border-pink-400/40',
  },
  {
    id: 49, emoji: '🌸', name: 'Chrysanthemum', season: 'Flower',
    soil: { N: '60–80', P: '40–60', K: '40–60', pH: '6.0–7.0', moisture: '60–75%' },
    climate: { temp: '16–25°C', humidity: '50–70%', rainfall: '600–900 mm' },
    fertilizer: 'Urea, SSP, MOP, Calcium, Boron', duration: '90–120 days',
    desc: 'Popular cut flower and pot plant with diverse colors. Short-day plant with huge commercial demand.',
    tips: 'Needs <12 hours daylight to flower (short-day plant). Pinch tips twice early for bushy habit and more blooms.',
    color: 'from-yellow-400/20 to-amber-600/5', accent: 'text-yellow-300', border: 'hover:border-yellow-400/40',
  },
  {
    id: 50, emoji: '🌺', name: 'Gladiolus', season: 'Flower',
    soil: { N: '60–80', P: '40–60', K: '60–80', pH: '6.0–7.0', moisture: '60–75%' },
    climate: { temp: '15–25°C', humidity: '50–70%', rainfall: '600–900 mm' },
    fertilizer: 'Urea, SSP, MOP, Zinc', duration: '70–90 days',
    desc: 'Elegant spike flower with vibrant colors — top cut flower for exports. Corms replanted each season.',
    tips: 'Plant corms 10 cm deep with pointed end up. Stake tall spikes at 30 cm height to prevent wind lodging.',
    color: 'from-red-300/20 to-pink-500/5', accent: 'text-red-300', border: 'hover:border-red-300/40',
  },
  {
    id: 51, emoji: '🕯️', name: 'Tuberose', season: 'Flower',
    soil: { N: '40–60', P: '30–40', K: '30–40', pH: '6.5–7.5', moisture: '60–75%' },
    climate: { temp: '20–30°C', humidity: '60–80%', rainfall: '800–1200 mm' },
    fertilizer: 'FYM, Urea, SSP, MOP', duration: '90–120 days',
    desc: 'Waxy white highly fragrant flower used in garlands, perfumery, and religious ceremonies across India.',
    tips: 'Harvest spikes when 2–3 pairs of florets have opened. Shade-dry harvested spikes before sending to market.',
    color: 'from-indigo-400/20 to-purple-700/5', accent: 'text-indigo-300', border: 'hover:border-indigo-400/40',
  },
  {
    id: 52, emoji: '🌈', name: 'Dahlia', season: 'Flower',
    soil: { N: '40–60', P: '40–60', K: '60–80', pH: '6.0–7.5', moisture: '60–75%' },
    climate: { temp: '15–25°C', humidity: '50–70%', rainfall: '600–900 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM', duration: '90–120 days',
    desc: 'Stunning tuberous flowering plant with enormous variety of colors and forms. Top garden and exhibition flower.',
    tips: 'Stake at planting to support large-flowered varieties. Removing side buds (disbudding) gives exhibition blooms.',
    color: 'from-purple-400/20 to-pink-600/5', accent: 'text-purple-300', border: 'hover:border-purple-400/40',
  },
  {
    id: 53, emoji: '🌺', name: 'Hibiscus', season: 'Flower',
    soil: { N: '40–60', P: '30–40', K: '40–50', pH: '6.0–7.0', moisture: '60–75%' },
    climate: { temp: '20–35°C', humidity: '60–80%', rainfall: '1000–1500 mm' },
    fertilizer: 'FYM, Urea, SSP, MOP', duration: 'Perennial shrub (2nd year onward)',
    desc: 'Tropical shrub with large showy flowers. Used for herbal tea, hair care products, and ornamental planting.',
    tips: 'Prune hard after each flowering season. Rosa-sinensis (China Rose) is the most common cultivated variety.',
    color: 'from-rose-500/20 to-red-700/5', accent: 'text-rose-300', border: 'hover:border-rose-500/40',
  },
  {
    id: 54, emoji: '💜', name: 'Lavender', season: 'Flower',
    soil: { N: '20–30', P: '20–30', K: '20–30', pH: '6.5–7.5', moisture: '30–50%' },
    climate: { temp: '15–25°C', humidity: '30–50%', rainfall: '400–600 mm' },
    fertilizer: 'Light compost, minimal NPK', duration: 'Perennial (3–4 years to peak production)',
    desc: 'Fragrant Mediterranean herb cultivated for essential oil, aromatherapy, culinary use, and dried flowers.',
    tips: 'Excellent drainage is critical — lavender rots in wet soil. Prune by 1/3 after flowering to maintain shape.',
    color: 'from-violet-500/20 to-violet-700/5', accent: 'text-violet-300', border: 'hover:border-violet-500/40',
  },

  /* ── 💊 MEDICINAL PLANTS (10) ───────────────── */
  {
    id: 55, emoji: '🌵', name: 'Aloe Vera', season: 'Medicinal',
    soil: { N: '20–30', P: '20–30', K: '30–40', pH: '7.0–8.5', moisture: '30–50%' },
    climate: { temp: '25–40°C', humidity: '30–60%', rainfall: '300–600 mm' },
    fertilizer: 'FYM, minimal NPK (over-fertilizing reduces gel quality)', duration: 'Perennial (harvest 8–12 months)',
    desc: 'Succulent with thick gel-rich leaves used in cosmetics, pharmaceuticals, wound healing, and health drinks.',
    tips: 'Drought tolerant — avoid overwatering causing root rot. Sandy well-drained soil gives best gel content.',
    color: 'from-green-400/20 to-teal-600/5', accent: 'text-teal-300', border: 'hover:border-teal-400/40',
  },
  {
    id: 56, emoji: '🌳', name: 'Neem', season: 'Medicinal',
    soil: { N: '50–60', P: '30–40', K: '30–40', pH: '6.5–8.5', moisture: '30–60%' },
    climate: { temp: '21–37°C', humidity: '40–70%', rainfall: '400–1200 mm' },
    fertilizer: 'FYM, light NPK in early years', duration: 'Perennial tree (seed yield from 5 years)',
    desc: '"Village Pharmacy" — every part is medicinal. Seeds yield neem oil, a potent natural biopesticide.',
    tips: 'Extremely hardy and drought tolerant once established. Neem cake from pressing is a valuable soil amendment.',
    color: 'from-green-600/20 to-green-800/5', accent: 'text-green-200', border: 'hover:border-green-600/40',
  },
  {
    id: 57, emoji: '🌿', name: 'Tulsi', season: 'Medicinal',
    soil: { N: '40–60', P: '30–40', K: '30–40', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '20–35°C', humidity: '50–70%', rainfall: '700–1200 mm' },
    fertilizer: 'FYM, light Urea, SSP', duration: 'Annual/Perennial (harvest 60–90 days)',
    desc: 'Holy Basil — sacred Ayurvedic herb rich in eugenol. Boosts immunity, relieves respiratory disorders.',
    tips: 'Pinch flower buds regularly to keep plant bushy and productive. Three varieties: Rama, Krishna, Vana Tulsi.',
    color: 'from-emerald-500/20 to-green-700/5', accent: 'text-emerald-200', border: 'hover:border-emerald-500/40',
  },
  {
    id: 58, emoji: '🍂', name: 'Ashwagandha', season: 'Medicinal',
    soil: { N: '20–30', P: '20–30', K: '20–30', pH: '7.5–8.0', moisture: '30–50%' },
    climate: { temp: '20–35°C', humidity: '40–60%', rainfall: '500–750 mm' },
    fertilizer: 'FYM, light SSP, MOP (less is more)', duration: '150–180 days',
    desc: 'Ayurvedic adaptogen (Withania somnifera) for stress relief, strength enhancement, and cognitive function.',
    tips: 'Harvest roots when leaves start yellowing. Sandy loam with good drainage gives highest withanolide content.',
    color: 'from-amber-600/20 to-amber-800/5', accent: 'text-amber-200', border: 'hover:border-amber-600/40',
  },
  {
    id: 59, emoji: '🧠', name: 'Brahmi', season: 'Medicinal',
    soil: { N: '30–40', P: '20–30', K: '20–30', pH: '6.5–7.5', moisture: '70–80%' },
    climate: { temp: '20–30°C', humidity: '60–80%', rainfall: '800–1200 mm' },
    fertilizer: 'FYM, light NPK', duration: 'Perennial (harvest every 3 months)',
    desc: 'Brain tonic herb (Bacopa monnieri) proven to enhance memory, focus, and reduce anxiety in Ayurveda.',
    tips: 'Grows in moist marshy areas or shallow water. Propagate readily by stem cuttings. Tolerates partial shade.',
    color: 'from-blue-500/20 to-blue-700/5', accent: 'text-blue-300', border: 'hover:border-blue-500/40',
  },
  {
    id: 60, emoji: '🌾', name: 'Shatavari', season: 'Medicinal',
    soil: { N: '30–40', P: '30–40', K: '30–40', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '20–35°C', humidity: '50–70%', rainfall: '700–1000 mm' },
    fertilizer: 'FYM, SSP, MOP', duration: '12–18 months (tuberous roots)',
    desc: 'Female tonic (Asparagus racemosus) used in Ayurveda for hormonal balance and reproductive health.',
    tips: 'Support climbing stems with stakes or trellis. Harvest tuberous roots when aerial parts wilt in autumn.',
    color: 'from-purple-400/20 to-purple-600/5', accent: 'text-purple-200', border: 'hover:border-purple-400/40',
  },
  {
    id: 61, emoji: '🌿', name: 'Giloy', season: 'Medicinal',
    soil: { N: '20–30', P: '20–30', K: '20–30', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '20–38°C', humidity: '60–80%', rainfall: '600–1500 mm' },
    fertilizer: 'FYM, minimal NPK', duration: 'Perennial climber (harvest from 1 year)',
    desc: 'Heart-leaved Moonseed (Tinospora cordifolia) — powerful immunomodulator for dengue, diabetes, and fever.',
    tips: 'Grow on trellis or neem tree as host — neem+Giloy combination enhances medicinal alkaloid content.',
    color: 'from-teal-500/20 to-teal-700/5', accent: 'text-teal-200', border: 'hover:border-teal-500/40',
  },
  {
    id: 62, emoji: '🫐', name: 'Amla', season: 'Medicinal',
    soil: { N: '300–500 g/tree', P: '200–300 g/tree', K: '300–400 g/tree', pH: '6.0–8.0', moisture: '50–70%' },
    climate: { temp: '20–35°C', humidity: '50–80%', rainfall: '630–800 mm' },
    fertilizer: 'Urea, SSP, MOP, FYM per tree', duration: '7–8 years (commercial bearing)',
    desc: 'Indian Gooseberry — highest natural vitamin C source. Cornerstone of Ayurvedic Triphala formulation.',
    tips: 'Drought-hardy once established. Harvest Nov–Feb when light green-yellow. Process immediately after harvest.',
    color: 'from-lime-500/20 to-green-700/5', accent: 'text-lime-200', border: 'hover:border-lime-500/40',
  },
  {
    id: 63, emoji: '🔬', name: 'Kalmegh', season: 'Medicinal',
    soil: { N: '40–60', P: '20–30', K: '20–30', pH: '6.0–7.5', moisture: '50–70%' },
    climate: { temp: '25–35°C', humidity: '60–80%', rainfall: '600–1200 mm' },
    fertilizer: 'FYM, light NPK', duration: '90–120 days',
    desc: '"King of Bitters" (Andrographis paniculata) — used for liver disorders, malaria, and respiratory infections.',
    tips: 'Harvest aerial parts at early flowering stage for maximum andrographolide content. Shade-dry before processing.',
    color: 'from-cyan-500/20 to-cyan-700/5', accent: 'text-cyan-200', border: 'hover:border-cyan-500/40',
  },
  {
    id: 64, emoji: '🍬', name: 'Stevia', season: 'Medicinal',
    soil: { N: '40–60', P: '30–40', K: '30–40', pH: '6.5–7.5', moisture: '60–75%' },
    climate: { temp: '15–30°C', humidity: '60–80%', rainfall: '700–1200 mm' },
    fertilizer: 'FYM, light NPK (avoid excess nitrogen)', duration: 'Perennial (harvest 3–4 times/year)',
    desc: 'Natural zero-calorie sweetener herb — 200–300x sweeter than sugar. Ideal for diabetic-friendly products.',
    tips: 'Harvest just before flowering for highest stevioside content. Propagate by cuttings for uniform quality.',
    color: 'from-emerald-400/20 to-emerald-600/5', accent: 'text-emerald-200', border: 'hover:border-emerald-400/40',
  },
];

const SEASONS = ['All', 'Kharif', 'Rabi', 'Zaid', 'Annual', 'Flower', 'Medicinal'];

/* ────────────── Spec badge ────────────── */
function SpecBadge({ label, value, icon }) {
  return (
    <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
      <span className="text-gray-400 shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-gray-500 text-xs leading-none">{label}</p>
        <p className="text-white text-sm font-medium mt-0.5 truncate">{value}</p>
      </div>
    </div>
  );
}

/* ────────────── Crop card ────────────── */
function CropCard({ crop }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`glass-card transition-all duration-300 ${crop.border} group cursor-pointer`}
      onClick={() => setExpanded(e => !e)}
    >
      {/* Top section */}
      <div className={`p-6 bg-gradient-to-br ${crop.color} rounded-t-2xl`}>
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{crop.emoji}</span>
            <div>
              <h3 className="text-white font-bold text-xl leading-tight">{crop.name}</h3>
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/10 ${crop.accent} mt-1 inline-block`}>
                {crop.season}
              </span>
            </div>
          </div>
          <button className={`${crop.accent} transition-transform duration-200 ${expanded ? 'rotate-180' : ''} mt-1`}>
            <ChevronDown size={20} />
          </button>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed line-clamp-2">{crop.desc}</p>
      </div>

      {/* Always-visible quick specs */}
      <div className="px-6 py-4 grid grid-cols-3 gap-2 border-t border-white/5">
        <SpecBadge label="Temp" value={crop.climate.temp} icon={<Thermometer size={13}/>} />
        <SpecBadge label="Humidity" value={crop.climate.humidity} icon={<Droplets size={13}/>} />
        <SpecBadge label="Rainfall" value={crop.climate.rainfall} icon={<CloudRain size={13}/>} />
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="px-6 pb-6 space-y-5 animate-fade-in border-t border-white/5 pt-4">
          {/* Soil nutrients */}
          <div>
            <h4 className={`text-xs font-semibold uppercase tracking-widest ${crop.accent} mb-3 flex items-center gap-1.5`}>
              <FlaskConical size={13}/> Soil Nutrients (kg/ha)
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { l: 'Nitrogen (N)', v: crop.soil.N },
                { l: 'Phosphorus (P)', v: crop.soil.P },
                { l: 'Potassium (K)', v: crop.soil.K },
                { l: 'Soil pH', v: crop.soil.pH },
                { l: 'Moisture', v: crop.soil.moisture },
              ].map(({ l, v }) => (
                <div key={l} className="bg-white/5 rounded-lg p-2.5 text-center">
                  <p className="text-gray-500 text-xs leading-tight mb-0.5">{l}</p>
                  <p className={`font-semibold text-sm ${crop.accent}`}>{v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Fertilizer & Duration */}
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1 flex items-center gap-1"><FlaskConical size={12}/> Recommended Fertilizers</p>
              <p className="text-white text-sm font-medium">{crop.fertilizer}</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-gray-400 text-xs mb-1 flex items-center gap-1"><Leaf size={12}/> Growing Duration</p>
              <p className={`text-sm font-medium ${crop.accent}`}>{crop.duration}</p>
            </div>
          </div>

          {/* Pro tips */}
          <div className="bg-primary-600/10 border border-primary-600/20 rounded-xl p-4">
            <p className="text-primary-400 text-xs font-semibold uppercase tracking-widest mb-1.5">💡 Pro Tips</p>
            <p className="text-gray-300 text-sm leading-relaxed">{crop.tips}</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ────────────── Main page ────────────── */
export default function CropsPage() {
  const [search, setSearch]   = useState('');
  const [season, setSeason]   = useState('All');

  const filtered = CROPS.filter(c => {
    const matchSeason = season === 'All' || c.season === season;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
                        c.desc.toLowerCase().includes(search.toLowerCase());
    return matchSeason && matchSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-primary-600/10 border border-primary-600/30 rounded-full px-4 py-1.5 text-primary-400 text-sm font-medium mb-5">
            <Leaf size={14}/> Crop Encyclopedia
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Plants &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
              Crop Specifications
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Detailed agronomic data for {CROPS.length} major crops — soil nutrients, climate requirements,
            fertilizers, and expert growing tips.
          </p>
        </div>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-slide-up">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"/>
            <input
              id="crops-search"
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search crops…"
              className="input-field pl-10"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                <X size={15}/>
              </button>
            )}
          </div>

          {/* Season tabs */}
          <div className="flex gap-2 flex-wrap">
            {SEASONS.map(s => (
              <button
                key={s}
                id={`filter-${s.toLowerCase()}`}
                onClick={() => setSeason(s)}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${season === s
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/20'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Result count */}
        <p className="text-gray-500 text-sm mb-5">
          Showing <span className="text-primary-400 font-semibold">{filtered.length}</span> of {CROPS.length} crops
          {season !== 'All' && <> · <span className="text-primary-400">{season}</span> season</>}
        </p>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <span className="text-6xl block mb-4">🌱</span>
            <h3 className="text-white font-semibold text-xl mb-2">No crops found</h3>
            <p className="text-gray-400">Try a different search term or season filter.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map(crop => <CropCard key={crop.id} crop={crop} />)}
          </div>
        )}
      </div>
    </div>
  );
}
