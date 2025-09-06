const { DataTypes } = require('sequelize');
const { sequelize } = require('../database');

const Invitation = sequelize.define('Invitation', {
    status: {
      type: DataTypes.ENUM('pending', 'accepted', 'rejected'),
      defaultValue: 'pending'
    }
  });

module.exports = Invitation;