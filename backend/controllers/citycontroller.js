const { Op } = require('sequelize');
const { City } = require('../models');

exports.searchCities = async (req, res) => {
  try {
    const { q, country } = req.query;
    const where = {};
    if (q) where.name = { [Op.like]: `%${q}%` };
    if (country) where.country = country;

    const cities = await City.findAll({ 
      where, 
      order: [['popularity_score', 'DESC']] 
    });
    res.json(cities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};