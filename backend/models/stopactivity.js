module.exports = (sequelize, DataTypes) => {
  const StopActivity = sequelize.define('StopActivity', {
    stop_activity_id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    scheduled_date: DataTypes.DATEONLY,
    scheduled_time: DataTypes.TIME,
    custom_cost: DataTypes.DECIMAL(10, 2)
  }, { tableName: 'stop_activities', underscored: true });

  StopActivity.associate = (models) => {
    StopActivity.belongsTo(models.TripStop, { foreignKey: 'stop_id', onDelete: 'CASCADE' });
    StopActivity.belongsTo(models.Activity, { foreignKey: 'activity_id', onDelete: 'CASCADE' });
  };
  return StopActivity;
};