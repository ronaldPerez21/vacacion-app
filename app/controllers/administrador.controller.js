const db = require("../models");
const Administrador = db.administrador;

exports.create = (req, res) => {
	if (!req.body.nombre) {
		res.status(400).send({
			message: "'nombre' can not be empty!"
		});
		return;
	}
	
	if (!req.body.mail) {
		res.status(400).send({
			message: "'mail' can not be empty!"
		});
		return;
	}

	if (!req.body.password) {
		res.status(400).send({
			message: "'password' can not be empty!"
		});
		return;
	}

	const administrador = {
		nombre: 	req.body.nombre,
		mail: 		req.body.mail,
		password: 	req.body.password
	};

	Administrador.create(administrador)
		.then(data => {
			const admin = data.toJSON();
			delete admin.password;
			res.send(admin);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while creating the Administrador."
			});
		});
};

exports.findAll = (req, res) => {
	Administrador.findAll({ attributes: { exclude: ['password'] } })
		.then(data => {
			res.send(data);
		})
		.catch(err => {
			res.status(500).send({
				message:
					err.message || "Some error occurred while retrieving administradores."
			});
		});
};