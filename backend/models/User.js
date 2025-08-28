// backend/models/User.js
const { Sequelize, DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  // Disable automatic createdAt/updatedAt columns to match existing table schema
  timestamps: false
});

// Hook to hash the password before saving it to the database
User.beforeCreate(async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
});

// Method to check if password matches
User.prototype.matchPassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

module.exports = User;
