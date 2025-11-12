const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
	const vacacion = sequelize.define('vacacion', {
		fecha_solicitud: { type: DataTypes.DATE, allowNull: false },
		fecha_inicio: { type: DataTypes.DATE, allowNull: false },
		fecha_fin: { type: DataTypes.DATE, allowNull: false },
		motivo: { type: DataTypes.STRING },
		estado: { type: DataTypes.STRING }
	}, {
		tableName: 'vacaciones'
	});

	return vacacion;
};