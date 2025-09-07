const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const BoardMember = sequelize.define('BoardMember', {
  role: {
    type: DataTypes.ENUM('owner', 'member'),
    defaultValue: 'member'
  }
});

module.exports = BoardMember;
