module.exports = (sequelize, DataTypes) => {
  const Activity = sequelize.define('Activity', {
    name: { type: DataTypes.STRING, allowNull: false },
    category: DataTypes.STRING,
    description: DataTypes.TEXT,
    cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    duration_hours: DataTypes.DECIMAL(4, 2),
    image_url: DataTypes.STRING
  }, { tableName: 'activities', underscored: true });

  Activity.associate = (models) => {
    Activity.belongsTo(models.City, { foreignKey: 'city_id' });
    Activity.belongsToMany(models.TripStop, {
      through: models.StopActivity,
      foreignKey: 'activity_id'
    });
  };
  return Activity;
};