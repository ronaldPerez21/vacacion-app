const db = require("../models");
const moment = require("moment-timezone");
const Vacacion = db.vacacion;
const Trabajador = db.trabajador;
const Administrador = db.administrador;

exports.create = async (req, res) => {
	if (!req.body.fecha_inicio) {
		res.status(400).send({
			message: "'fecha_inicio' can not be empty!"
		});
		return;
	}
	
	if (!req.body.fecha_fin) {
		res.status(400).send({
			message: "'fecha_fin' can not be empty!"
		});
		return;
	}

	if (!req.body.motivo) {
		res.status(400).send({
			message: "'motivo' can not be empty!"
		});
		return;
	}

	const trabajador = await Trabajador.findByPk(req.body.trabajadorId);
	const administrador = await Administrador.findByPk(req.body.adminId);

	if(!trabajador) {
		res.status(400).send({
			message: `'trabajadorId: ${req.body.trabajadorId} does not exist!`
		});
		return;
	}

	if(!administrador) {
		res.status(400).send({
			message: `'adminId: ${req.body.adminId} does not exist!`
		});
		return;
	}

	const vacacion = {
		fecha_solicitud:	moment().tz("America/La_Paz").format("YYYY-MM-DD HH:mm:ss"),
		fecha_inicio: 		req.body.fecha_inicio,
		fecha_fin: 			req.body.fecha_fin,
		motivo: 			req.body.motivo,
		estado: 			"pendiente",
		trabajadorId: 		req.body.trabajadorId,
		adminId: 			req.body.adminId,
	};

	Vacacion.create(vacacion)
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while creating the Vacacion."
			});
		});
};

exports.update = (req, res) => {
	const id = req.params.id;

	if (!req.body.estado) {
		res.status(400).send({
			message: "'estado' can not be empty!"
		});
		return;
	}
	
	Vacacion.update(req.body, {
		where: { id: id }
	})
	.then(num => {
		if (num == 1) {
			res.send({
			message: "Vacacion was updated successfully."
			});
		} else {
			res.send({
			message: `Cannot update Vacacion with id=${id}. Maybe Vacacion was not found or req.body is empty!`
			});
		}
		})
		.catch(err => {
		res.status(500).send({
			message: "Error updating Vacacion with id=" + id
		});
	});
};

exports.findAll = (req, res) => {
	Vacacion.findAll()
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while retrieving vacaciones."
			});
		});
};