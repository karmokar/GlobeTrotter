const { TripStop, Trip, City } = require('../models');
// THIS LINE is fixed to match your budget.js file perfectly:
const { calculateTripBudget } = require('../utils/budget');

async function ownsTripStop(userId, stopId) {
  const stop = await TripStop.findByPk(stopId, { include: Trip });
  if (!stop || stop.Trip.user_id !== userId) return null;
  return stop;
}

exports.addStop = async (req, res) => {
  try {
    const trip = await Trip.findOne({ where: { id: req.params.tripId, user_id: req.userId } });
    if (!trip) return res.status(404).json({ error: 'Trip not found' });

    if (req.body.stops && Array.isArray(req.body.stops)) {
      const createdStops = [];
      
      for (let i = 0; i < req.body.stops.length; i++) {
        const stopData = req.body.stops[i];
        
        const [city] = await City.findOrCreate({
          where: { name: stopData.info },
          defaults: { country: 'Unknown' } 
        });

        const stop = await TripStop.create({
          trip_id: trip.id,
          city_id: city.id,
          start_date: stopData.start_date,
          end_date: stopData.end_date,
          stop_order: i + 1 
        });
        createdStops.push(stop);
      }
      
      await calculateTripBudget(trip.id);
      return res.status(201).json(createdStops);
    }

    const { city_id, start_date, end_date, stop_order } = req.body;
    const stop = await TripStop.create({ trip_id: trip.id, city_id, start_date, end_date, stop_order });

    await calculateTripBudget(trip.id);
    res.status(201).json(stop);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

exports.updateStop = async (req, res) => {
  const stop = await ownsTripStop(req.userId, req.params.id); 
  if (!stop) return res.status(404).json({ error: 'Stop not found' });

  await stop.update(req.body);
  await calculateTripBudget(stop.trip_id);
  res.json(stop);
};

exports.deleteStop = async (req, res) => {
  const stop = await ownsTripStop(req.userId, req.params.id); 
  if (!stop) return res.status(404).json({ error: 'Stop not found' });

  const tripId = stop.trip_id;
  await stop.destroy();
  await calculateTripBudget(tripId);
  res.json({ message: 'Stop deleted' });
};

exports.reorderStops = async (req, res) => {
  const { stops } = req.body;
  for (const s of stops) {
    const stop = await ownsTripStop(req.userId, s.stop_id); 
    if (stop) await stop.update({ stop_order: s.stop_order });
  }
  res.json({ message: 'Reordered' });
};