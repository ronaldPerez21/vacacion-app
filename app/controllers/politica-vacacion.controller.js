const db = require("../models");
const PoliticaVacacion = db.politicaVacacion;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
	if (!req.body.anios_antiguedad) {
		res.status(400).send({
			message: "'anios_antiguedad' can not be empty!"
		});
		return;
	}
	
	if (!req.body.dias_vacacion) {
		res.status(400).send({
			message: "'dias_vacacion' can not be empty!"
		});
		return;
	}

	const politicaVacacion = {
		anios_antiguedad: 	req.body.anios_antiguedad,
		dias_vacacion: 		req.body.dias_vacacion
	};

	PoliticaVacacion.create(politicaVacacion)
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while creating the PoliticaVacacion."
			});
		});
};

exports.findOne = (req, res) => {
	const id = req.params.id;

	PoliticaVacacion.findByPk(id)
	.then(data => {
		res.send(data);
	})
	.catch(err => {
		res.status(500).send({
			message: "Error retrieving PoliticaVacacion with cod=" + cod
		});
	});
};

exports.findOneById = (id) => {
	return PoliticaVacacion.findByPk(id);
};

exports.findAll = (req, res) => {
	PoliticaVacacion.findAll()
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while retrieving politica vacaciones."
			});
		});
};