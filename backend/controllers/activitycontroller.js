// controllers/activityController.js
const { Activity } = require('../models');

exports.getActivitiesByCity = async (req, res) => {
  const { city_id, category } = req.query;
  const where = {};
  if (city_id) where.city_id = city_id;
  if (category) where.category = category;

  const activities = await Activity.findAll({ where });
  res.json(activities);
};