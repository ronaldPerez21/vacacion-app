module.exports = app => {
	const vacacion = require("../controllers/vacacion.controller.js");
	var router = require("express").Router();

	router.post("/", vacacion.create);
	router.get("/", vacacion.findAll);
	router.put("/:id", vacacion.update);

	app.use("/api/vacaciones", router);
};
