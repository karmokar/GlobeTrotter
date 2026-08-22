const { StopActivity, TripStop, Trip } = require('../models');
const { recalculateBudget } = require('../utils/budget');

exports.addActivityToStop = async (req, res) => {
  try {
    const stop = await TripStop.findByPk(req.params.stopId, { include: Trip });
    if (!stop || stop.Trip.user_id !== req.session.userId) {
      return res.status(404).json({ error: 'Stop not found' });
    }

    const { activity_id, scheduled_date, scheduled_time, custom_cost } = req.body;
    const link = await StopActivity.create({
      stop_id: stop.id, activity_id, scheduled_date, scheduled_time, custom_cost   // ← fixed: stop.id not stop.stop_id
    });

    await recalculateBudget(stop.trip_id);
    res.status(201).json(link);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.removeActivityFromStop = async (req, res) => {
  const link = await StopActivity.findByPk(req.params.id, {
    include: { model: TripStop, include: Trip }
  });
  if (!link || link.TripStop.Trip.user_id !== req.session.userId) {
    return res.status(404).json({ error: 'Not found' });
  }

  const tripId = link.TripStop.trip_id;
  await link.destroy();
  await recalculateBudget(tripId);
  res.json({ message: 'Removed' });
};