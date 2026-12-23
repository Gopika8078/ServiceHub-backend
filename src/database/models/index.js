const fs = require('node:fs');
const path = require('node:path');
const { sequelize, Sequelize } = require('../../config/database');

/**
 * Loads every model file in this folder, registers it on the db object, and
 * runs associate(db) hooks. Models are added with their migrations per phase.
 */
const db = { sequelize, Sequelize };

for (const file of fs.readdirSync(__dirname)) {
  if (file === 'index.js' || file.startsWith('.') || !file.endsWith('.js')) continue;

  const defineModel = require(path.join(__dirname, file));
  if (typeof defineModel !== 'function') continue;

  const model = defineModel(sequelize, Sequelize.DataTypes);
  db[model.name] = model;
}

for (const value of Object.values(db)) {
  if (value && typeof value.associate === 'function') {
    value.associate(db);
  }
}

module.exports = db;
