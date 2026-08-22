module.exports = (sequelize, DataTypes) => {
  const TripStop = sequelize.define('TripStop', {
    stop_order: { type: DataTypes.INTEGER, allowNull: false },
    start_date: { type: DataTypes.DATEONLY, allowNull: false },
    end_date: { type: DataTypes.DATEONLY, allowNull: false }
  }, { tableName: 'trip_stops', underscored: true });

  TripStop.associate = (models) => {
    TripStop.belongsTo(models.Trip, { foreignKey: 'trip_id' });
    TripStop.belongsTo(models.City, { foreignKey: 'city_id' });
    TripStop.belongsToMany(models.Activity, {
      through: models.StopActivity,
      foreignKey: 'stop_id'
    });
    TripStop.hasMany(models.StopActivity, { foreignKey: 'stop_id', onDelete: 'CASCADE' });
  };
  return TripStop;
};