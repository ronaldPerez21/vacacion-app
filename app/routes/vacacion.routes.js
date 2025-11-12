module.exports = app => {
	const vacacion = require("../controllers/vacacion.controller.js");
	var router = require("express").Router();

	router.post("/", vacacion.create);
	router.get("/", vacacion.findAll); //Solicitud de vacaciones por parte del trabajador
	router.put("/:id", vacacion.update); //Aprobación/rechazo de la solicitud del trabajador. estados: (pendiente, aprobada o rechazada.)

	app.use("/api/vacaciones", router);
};
