module.exports = app => {
	const politicaVacacion = require("../controllers/politica-vacacion.controller.js");
	var router = require("express").Router();

	router.post("/", politicaVacacion.create);
	router.get("/", politicaVacacion.findAll);

	app.use("/api/politica-vacaciones", router);
};