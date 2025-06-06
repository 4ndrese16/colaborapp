const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    port: process.env.DB_PORT,
    logging: false,
  }
);

async function connectToDatabase() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado a PostgreSQL correctamente');
  } catch (error) {
    console.error('❌ Error al conectar con PostgreSQL:', error);
  }
}

module.exports = {
  sequelize,
  connectToDatabase
};