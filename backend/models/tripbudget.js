module.exports = (sequelize, DataTypes) => {
  const TripBudget = sequelize.define('TripBudget', {
    transport_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    accommodation_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    activity_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    meal_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    total_cost: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    trip_id: {
      type: DataTypes.INTEGER,
      unique: true          // ← added: lets upsert() find the right row
    }
  }, { tableName: 'trip_budget', underscored: true });

  TripBudget.associate = (models) => {
    TripBudget.belongsTo(models.Trip, { foreignKey: 'trip_id' });
  };
  return TripBudget;
};