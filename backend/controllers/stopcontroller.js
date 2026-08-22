const { TripStop, Trip } = require('../models');
const { recalculateBudget } = require('../utils/budget');

async function ownsTripStop(userId, stopId) {
  const stop = await TripStop.findByPk(stopId, { include: Trip });
  if (!stop || stop.Trip.user_id !== userId) return null;
  return stop;
}

exports.addStop = async (req, res) => {
  try {
    const trip = await Trip.findOne({ where: { id: req.params.tripId, user_id: req.session.userId } });
    if (!trip) return res.status(404).json({ error: 'Trip not found' });

    const { city_id, start_date, end_date, stop_order } = req.body;
    const stop = await TripStop.create({ trip_id: trip.id, city_id, start_date, end_date, stop_order });

    await recalculateBudget(trip.id);
    res.status(201).json(stop);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStop = async (req, res) => {
  const stop = await ownsTripStop(req.session.userId, req.params.id);
  if (!stop) return res.status(404).json({ error: 'Stop not found' });

  await stop.update(req.body);
  await recalculateBudget(stop.trip_id);
  res.json(stop);
};

exports.deleteStop = async (req, res) => {
  const stop = await ownsTripStop(req.session.userId, req.params.id);
  if (!stop) return res.status(404).json({ error: 'Stop not found' });

  const tripId = stop.trip_id;
  await stop.destroy();
  await recalculateBudget(tripId);
  res.json({ message: 'Stop deleted' });
};

exports.reorderStops = async (req, res) => {
  const { stops } = req.body;
  for (const s of stops) {
    const stop = await ownsTripStop(req.session.userId, s.stop_id);
    if (stop) await stop.update({ stop_order: s.stop_order });
  }
  res.json({ message: 'Reordered' });
};