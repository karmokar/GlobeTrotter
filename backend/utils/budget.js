const { TripStop, City, StopActivity, Activity, TripBudget } = require('../models');

async function calculateTripBudget(tripId) {
  // Fetch stops along with City data and scheduled Activities
  const stops = await TripStop.findAll({
    where: { trip_id: tripId },
    include: [
      { model: City },
      { 
        model: StopActivity, 
        include: [Activity] 
      }
    ],
    order: [['stop_order', 'ASC']]
  });

  let totalAccommodation = 0;
  let totalMeals = 0;
  let totalActivities = 0;
  let totalTransport = 0;

  for (let i = 0; i < stops.length; i++) {
    const stop = stops[i];
    const city = stop.City;

    // Calculate nights stayed
    const start = new Date(stop.start_date);
    const end = new Date(stop.end_date);
    const nights = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));

    // 1. Accommodation & Meals scaled by City baseline
    if (city) {
      totalAccommodation += parseFloat(city.avg_hotel_per_night || 2000) * nights;
      totalMeals += parseFloat(city.avg_meal_per_day || 700) * (nights + 1);
    }

    // 2. Activities Cost
    if (stop.StopActivities) {
      for (const sa of stop.StopActivities) {
        if (sa.custom_cost !== null && sa.custom_cost !== undefined) {
          totalActivities += parseFloat(sa.custom_cost);
        } else if (sa.Activity) {
          totalActivities += parseFloat(sa.Activity.cost || 0);
        }
      }
    }

    // 3. Inter-city Transport Estimate (Flat rate per transition between stops)
    if (i > 0) {
      totalTransport += 1500.00; // Estimated train/flight baseline between stops
    }
  }

  const grandTotal = totalAccommodation + totalMeals + totalActivities + totalTransport;

  // Upsert into TripBudget table
  const [budget] = await TripBudget.upsert({
    trip_id: tripId,
    accommodation_cost: totalAccommodation,
    meal_cost: totalMeals,
    activity_cost: totalActivities,
    transport_cost: totalTransport,
    total_cost: grandTotal
  });

  return budget;
}

module.exports = { calculateTripBudget };