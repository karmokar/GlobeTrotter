const crypto = require('crypto');
const { Trip, TripStop, City, Activity, TripBudget } = require('../models');

exports.createTrip = async (req, res) => {
  try {
    const { name, description, start_date, end_date } = req.body;
    const trip = await Trip.create({
      user_id: req.userId, // <-- Changed here
      name, description, start_date, end_date
    });
    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMyTrips = async (req, res) => {
  const trips = await Trip.findAll({
    where: { user_id: req.userId }, // <-- Changed here
    include: [{ model: TripStop, attributes: ['id'] }],
    order: [['created_at', 'DESC']]
  });
  res.json(trips);
};

exports.getTripById = async (req, res) => {
  const trip = await Trip.findOne({
    where: { id: req.params.id, user_id: req.userId }, 
    include: [{
      model: TripStop,
      include: [City, { model: Activity, through: { attributes: ['scheduled_date', 'scheduled_time', 'custom_cost'] } }]
    }]
  });
  if (!trip) return res.status(404).json({ error: 'Trip not found' });
  res.json(trip);
};

exports.updateTrip = async (req, res) => {
  const trip = await Trip.findOne({ where: { id: req.params.id, user_id: req.userId } }); // <-- Changed here
  if (!trip) return res.status(404).json({ error: 'Trip not found' });
  await trip.update(req.body);
  res.json(trip);
};

exports.deleteTrip = async (req, res) => {
  const trip = await Trip.findOne({ where: { id: req.params.id, user_id: req.userId } }); // <-- Changed here
  if (!trip) return res.status(404).json({ error: 'Trip not found' });
  await trip.destroy();
  res.json({ message: 'Trip deleted' });
};

exports.toggleShare = async (req, res) => {
  const trip = await Trip.findOne({ where: { id: req.params.id, user_id: req.userId } }); // <-- Changed here
  if (!trip) return res.status(404).json({ error: 'Trip not found' });

  if (!trip.is_public) {
    trip.public_share_id = crypto.randomBytes(8).toString('hex');
    trip.is_public = true;
  } else {
    trip.is_public = false;
  }
  await trip.save();
  res.json(trip);
};

exports.getPublicTrip = async (req, res) => {
  const trip = await Trip.findOne({
    where: { public_share_id: req.params.shareId, is_public: true },
    include: [{
      model: TripStop,
      include: [City, { model: Activity, through: { attributes: ['scheduled_date', 'scheduled_time'] } }]
    }]
  });
  if (!trip) return res.status(404).json({ error: 'Not found or not shared' });
  res.json(trip);
};