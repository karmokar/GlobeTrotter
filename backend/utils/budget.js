
const { TripStop, Activity, TripBudget } = require('../models');

async function recalculateBudget(tripId) {
  const stops = await TripStop.findAll({
    where: { trip_id: tripId },
    include: [{ model: Activity, through: { attributes: ['custom_cost'] } }]
  });

  let activityCost = 0;
  let numNights = 0;

  stops.forEach(stop => {
    stop.Activities.forEach(act => {
      activityCost += Number(act.StopActivity.custom_cost ?? act.cost);
    });
    numNights += (new Date(stop.end_date) - new Date(stop.start_date)) / 86400000;
  });

  const accommodationCost = numNights * 50;
  const transportCost = stops.length > 1 ? (stops.length - 1) * 100 : 0;
  const mealCost = numNights * 30;
  const total = activityCost + accommodationCost + transportCost + mealCost;

  await TripBudget.upsert({
    trip_id: tripId,
    activity_cost: activityCost,
    accommodation_cost: accommodationCost,
    transport_cost: transportCost,
    meal_cost: mealCost,
    total_cost: total
  });

  return { activityCost, accommodationCost, transportCost, mealCost, total };
}

module.exports = { recalculateBudget };