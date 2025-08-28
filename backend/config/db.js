// backend/config/db.js
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.MYSQL_DB,    // Database name
  process.env.MYSQL_USER,  // Database username
  process.env.MYSQL_PASS,  // Database password
  {
    host: process.env.MYSQL_HOST,  // MySQL host (localhost or IP)
    dialect: 'mysql',
  }
);

const authenticateDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection to MySQL has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

module.exports = { sequelize, authenticateDatabase };
