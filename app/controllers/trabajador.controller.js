const db = require("../models");
const politicaVacacion = require("../controllers/politica-vacacion.controller.js");
const Trabajador = db.trabajador;

exports.create = async (req, res) => {
	if (!req.body.cod) {
		res.status(400).send({
			message: "'cod' can not be empty!"
		});
		return;
	}
	
	if (!req.body.ci) {
		res.status(400).send({
			message: "'ci' can not be empty!"
		});
		return;
	}

	if (!req.body.nombre_completo) {
		res.status(400).send({
			message: "'nombre_completo' can not be empty!"
		});
		return;
	}

	if (!req.body.fecha_ingreso) {
		res.status(400).send({
			message: "'fecha_ingreso' can not be empty!"
		});
		return;
	}

	if (!req.body.area_trabajo) {
		res.status(400).send({
			message: "'area_trabajo' can not be empty!"
		});
		return;
	}

	if (!req.body.cargo) {
		res.status(400).send({
			message: "'cargo' can not be empty!"
		});
		return;
	}
	
	if (!req.body.politicaVacacionId) {
		res.status(400).send({
			message: "'politicaVacacionId' can not be empty!"
		});
		return;
	}

	const politicaVacaca = await politicaVacacion.findOneById(req.body.politicaVacacionId);
	if(!politicaVacaca) {
		res.status(400).send({
			message: `politicaVacacionId': ${req.body.politicaVacacionId} does not exist!`
		});
		return;
	}

	const trabajadorByCod = await Trabajador.findOne({ where:  {cod: req.body.cod} });
	const trabajadorByCI = await Trabajador.findOne({ where:  {ci: req.body.ci} });

	if(trabajadorByCod) {
		res.status(400).send({
			message: `Cod': ${req.body.cod} already exists!`
		});
		return;
	}

	if(trabajadorByCI) {
		res.status(400).send({
			message: `CI': ${req.body.ci} already exists!`
		});
		return;
	}

	const trabajador = {
		cod: 				req.body.cod,
		ci: 				req.body.ci,
		nombre_completo: 	req.body.nombre_completo,
		fecha_ingreso: 		req.body.fecha_ingreso,
		area_trabajo: 		req.body.area_trabajo,
		cargo: 				req.body.cargo,
		politicaVacacionId: req.body.politicaVacacionId,
	};

	Trabajador.create(trabajador)
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while creating the Trabajador."
			});
		});
};

exports.findOne = (req, res) => {
	const cod = req.params.cod;

	Trabajador.findOne({
		where:  {cod}
	})
	.then(data => {
		res.send(data);
	})
	.catch(err => {
		res.status(500).send({
			message: "Error retrieving Trabajador with cod=" + cod
		});
	});
};

exports.findAll = (req, res) => {
	Trabajador.findAll()
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while retrieving trabajadores."
			});
		});
};