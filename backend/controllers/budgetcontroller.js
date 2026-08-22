const { TripBudget, Trip } = require('../models');
const { recalculateBudget } = require('../utils/budget');

exports.getBudget = async (req, res) => {
  const trip = await Trip.findOne({ where: { id: req.params.tripId, user_id: req.session.userId } });
  if (!trip) return res.status(404).json({ error: 'Trip not found' });

  let budget = await TripBudget.findOne({ where: { trip_id: trip.id } });
  if (!budget) {
    await recalculateBudget(trip.id);
    budget = await TripBudget.findOne({ where: { trip_id: trip.id } });
  }
  res.json(budget);
};