const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
	const trabajador = sequelize.define('trabajador', {
		cod: { type: DataTypes.INTEGER, allowNull: false, unique: true },
		ci: { type: DataTypes.INTEGER, allowNull: false },
		nombre_completo: { type: DataTypes.STRING, allowNull: false },
		fecha_ingreso: { type: DataTypes.DATEONLY, allowNull: false },
		area_trabajo: { type: DataTypes.STRING },
		cargo: { type: DataTypes.STRING }
	}, {
		tableName: 'trabajadores'
	});

	return trabajador;
};
