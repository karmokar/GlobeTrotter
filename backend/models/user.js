module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    mobile_number: { type: DataTypes.STRING, allowNull: false, unique: true },  
    profile_photo: DataTypes.STRING,
  }, { tableName: 'users', underscored: true });

  User.associate = (models) => {
    User.hasMany(models.Trip, { foreignKey: 'user_id' });
  };
  return User;
};