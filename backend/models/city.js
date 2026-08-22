module.exports = (sequelize, DataTypes) => {
  const City = sequelize.define('City', {
    name: { type: DataTypes.STRING, allowNull: false },
    country: { type: DataTypes.STRING, allowNull: false },
    latitude: DataTypes.DECIMAL(9, 6),
    longitude: DataTypes.DECIMAL(9, 6),
    cost_index: DataTypes.DECIMAL(5, 2),
    popularity_score: { type: DataTypes.INTEGER, defaultValue: 0 },
    image_url: DataTypes.STRING
  }, { tableName: 'cities', underscored: true });

  City.associate = (models) => {
    City.hasMany(models.Activity, { foreignKey: 'city_id' });
    City.hasMany(models.TripStop, { foreignKey: 'city_id' });
  };
  return City;
};