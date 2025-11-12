const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
	const politicaVacacion = sequelize.define('politicaVacacion', {
		anios_antiguedad: { type: DataTypes.INTEGER, allowNull: false },
		dias_vacacion: { type: DataTypes.INTEGER, allowNull: false }
	}, {
		tableName: 'politicas_vacacion'
	});

	return politicaVacacion;
};
