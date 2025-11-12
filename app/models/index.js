const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.trabajador = require("./trabajador.js")(sequelize, Sequelize);
db.vacacion = require("./vacacion.js")(sequelize, Sequelize);
db.politicaVacacion = require("./politica-vacacion.js")(sequelize, Sequelize);
db.administrador = require("./administrador.js")(sequelize, Sequelize);

db.politicaVacacion.hasMany(db.trabajador, { foreignKey: 'politicaVacacionId' });
db.trabajador.belongsTo(db.politicaVacacion, { foreignKey: 'politicaVacacionId' });

db.trabajador.hasMany(db.vacacion, { foreignKey: 'trabajadorId' });
db.vacacion.belongsTo(db.trabajador, { foreignKey: 'trabajadorId' });

db.administrador.hasMany(db.vacacion, { foreignKey: 'adminId' });
db.vacacion.belongsTo(db.administrador, { foreignKey: 'adminId' });

module.exports = db;