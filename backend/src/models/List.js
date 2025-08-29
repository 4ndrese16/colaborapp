const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const List = sequelize.define('List', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  position: {
    type: DataTypes.INTEGER, // para ordenar las listas
    allowNull: false,
    defaultValue: 0
  }
}, {
  timestamps: true,
});

module.exports = List;
