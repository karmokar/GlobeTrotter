require('dotenv').config();
const axios = require('axios');
const { sequelize, City, Activity } = require('./models');

const API_KEY = process.env.OPENTRIPMAP_KEY;

// Major Indian Destinations
const CITIES = [
  { name: 'Mumbai', country: 'India', lat: 19.0760, lon: 72.8777, cost_index: 1.00 },
  { name: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090, cost_index: 0.90 },
  { name: 'Bengaluru', country: 'India', lat: 12.9716, lon: 77.5946, cost_index: 0.85 },
  { name: 'Goa', country: 'India', lat: 15.2993, lon: 74.1240, cost_index: 0.80 },
  { name: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873, cost_index: 0.65 },
  { name: 'Varanasi', country: 'India', lat: 25.3176, lon: 82.9739, cost_index: 0.50 },
  { name: 'Kolkata', country: 'India', lat: 22.5726, lon: 88.3639, cost_index: 0.60 }
];

const SEED_DATA = [
  {
    name: 'Mumbai', country: 'India', lat: 19.0760, lon: 72.8777, cost_index: 1.00,
    avg_hotel_per_night: 3500, avg_meal_per_day: 1000,
    activities: [ /* ... same activities as before ... */ ]
  },
  {
    name: 'Delhi', country: 'India', lat: 28.6139, lon: 77.2090, cost_index: 0.90,
    avg_hotel_per_night: 2800, avg_meal_per_day: 850,
    activities: [ /* ... */ ]
  },
  {
    name: 'Bengaluru', country: 'India', lat: 12.9716, lon: 77.5946, cost_index: 0.85,
    avg_hotel_per_night: 2500, avg_meal_per_day: 800,
    activities: [ /* ... */ ]
  },
  {
    name: 'Goa', country: 'India', lat: 15.2993, lon: 74.1240, cost_index: 0.80,
    avg_hotel_per_night: 3000, avg_meal_per_day: 900,
    activities: [ /* ... */ ]
  },
  {
    name: 'Jaipur', country: 'India', lat: 26.9124, lon: 75.7873, cost_index: 0.65,
    avg_hotel_per_night: 2000, avg_meal_per_day: 650,
    activities: [ /* ... */ ]
  }
];

await City.create({
  name: item.name,
  country: item.country,
  latitude: item.lat,
  longitude: item.lon,
  cost_index: item.cost_index,
  avg_hotel_per_night: item.avg_hotel_per_night,
  avg_meal_per_day: item.avg_meal_per_day,
  popularity_score: 90
});

async function fetchActivitiesForCity(lat, lon) {
  try {
    const res = await axios.get('https://api.opentripmap.com/0.1/en/places/radius', {
      params: {
        radius: 8000, // 8 km search radius
        lon,
        lat,
        kinds: 'interesting_places',
        limit: 8,
        apikey: API_KEY
      }
    });
    return res.data.features || [];
  } catch (err) {
    console.error(`  [Error] Failed radius lookup:`, err.message);
    return [];
  }
}

async function fetchPlaceDetail(xid) {
  try {
    const res = await axios.get(`https://api.opentripmap.com/0.1/en/places/xid/${xid}`, {
      params: { apikey: API_KEY }
    });
    return res.data;
  } catch {
    return null;
  }
}

async function run() {
  if (!API_KEY) {
    console.error('Error: OPENTRIPMAP_KEY is missing in backend/.env file!');
    process.exit(1);
  }

  console.log('Clearing and sync database tables...');
  await sequelize.sync({ force: true });
  console.log('Tables recreated cleanly.\n');

  for (const c of CITIES) {
    console.log(`[+] Creating city: ${c.name}, ${c.country}...`);

    const city = await City.create({
      name: c.name,
      country: c.country,
      latitude: c.lat,
      longitude: c.lon,
      cost_index: c.cost_index,
      popularity_score: 90
    });

    const places = await fetchActivitiesForCity(c.lat, c.lon);
    let addedCount = 0;

    for (const place of places) {
      if (!place.properties || !place.properties.xid) continue;

      const detail = await fetchPlaceDetail(place.properties.xid);
      if (!detail || !detail.name) continue;

      const baseCostINR = 1500;
      const estimatedCost = Math.round(baseCostINR * c.cost_index);

      const rawCategory = detail.kinds ? detail.kinds.split(',')[0] : 'sightseeing';
      const cleanCategory = rawCategory.replace(/_/g, ' ');

      const rawText = detail.wikipedia_extracts?.text;
      const description = rawText
        ? rawText.slice(0, 250) + '...'
        : `Explore ${detail.name}, a popular attraction in ${c.name}.`;

      await Activity.create({
        city_id: city.id,
        name: detail.name,
        category: cleanCategory,
        description: description,
        cost: estimatedCost,
        duration_hours: 2
      });

      addedCount++;
    }

    console.log(`    → Seeded ${addedCount} activities for ${c.name}.\n`);
  }

  console.log('✅ All Indian cities and activities successfully populated!');
  process.exit(0);
}

run().catch(err => {
  console.error('Seed execution failed:', err);
  process.exit(1);
});