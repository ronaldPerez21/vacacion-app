module.exports = app => {
	const administrador = require("../controllers/administrador.controller.js");
	var router = require("express").Router();

	router.post("/", administrador.create);
	router.get("/", administrador.findAll);

	app.use("/api/administradores", router);
};
