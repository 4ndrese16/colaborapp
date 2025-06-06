const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  password_hash: {
    type: DataTypes.TEXT,
    allowNull: false
  }
}, {
  timestamps: true
});

module.exports = User;

const Board = require('./Board');

User.hasMany(Board, { foreignKey: 'userId', onDelete: 'CASCADE' });
Board.belongsTo(User, { foreignKey: 'userId' });
