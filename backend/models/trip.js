module.exports = (sequelize, DataTypes) => {
  const Trip = sequelize.define('Trip', {
    name: { type: DataTypes.STRING, allowNull: false },
    description: DataTypes.TEXT,
    start_date: { type: DataTypes.DATEONLY, allowNull: false },
    end_date: { type: DataTypes.DATEONLY, allowNull: false },
    is_public: { type: DataTypes.BOOLEAN, defaultValue: false },
    public_share_id: { type: DataTypes.STRING, unique: true }
  }, { tableName: 'trips', underscored: true });

  Trip.associate = (models) => {
    Trip.belongsTo(models.User, { foreignKey: 'user_id' });
    Trip.hasMany(models.TripStop, { foreignKey: 'trip_id', onDelete: 'CASCADE' });
    Trip.hasOne(models.TripBudget, { foreignKey: 'trip_id', onDelete: 'CASCADE' });
  };
  return Trip;
};