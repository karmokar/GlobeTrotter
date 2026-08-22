module.exports = (sequelize, DataTypes) => {
  const City = sequelize.define('City', {
    name: { type: DataTypes.STRING, allowNull: false },
    country: { type: DataTypes.STRING, allowNull: false },
    latitude: DataTypes.DECIMAL(9, 6),
    longitude: DataTypes.DECIMAL(9, 6),
    cost_index: { type: DataTypes.DECIMAL(5, 2), defaultValue: 1.0 },
    popularity_score: { type: DataTypes.INTEGER, defaultValue: 0 },
    avg_hotel_per_night: { type: DataTypes.DECIMAL(10, 2), defaultValue: 2500.00 },
    avg_meal_per_day: { type: DataTypes.DECIMAL(10, 2), defaultValue: 800.00 },
    image_url: DataTypes.STRING
  }, {
    tableName: 'cities',
    underscored: true
  });

  City.associate = (models) => {
    City.hasMany(models.Activity, { foreignKey: 'city_id' });
    City.hasMany(models.TripStop, { foreignKey: 'city_id' });
  };

  return City;
};