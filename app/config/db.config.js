module.exports = {
  HOST: "localhost",
  USER: "postgres",
  PASSWORD: "ronaldps",
  DB: "db_vacacion_tekov",
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
