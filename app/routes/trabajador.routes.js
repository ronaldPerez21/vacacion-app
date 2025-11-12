module.exports = app => {
	const trabajador = require("../controllers/trabajador.controller.js");
	var router = require("express").Router();

	router.post("/", trabajador.create);
	router.get("/", trabajador.findAll);
	router.get("/:cod", trabajador.findOne);

	app.use("/api/trabajadores", router);
};
