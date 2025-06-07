const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Board = sequelize.define('Board', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
  }
}, {
  timestamps: true,
});

module.exports = Board;

const List = require('./List');

Board.hasMany(List, { foreignKey: 'boardId', onDelete: 'CASCADE' });
List.belongsTo(Board, { foreignKey: 'boardId' });
