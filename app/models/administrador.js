const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
	const administrador = sequelize.define('administrador', {
		nombre: { type: DataTypes.STRING, allowNull: false },
		mail: { type: DataTypes.STRING, allowNull: false, unique: true },
		password: { type: DataTypes.STRING, allowNull: false }
	}, {
		tableName: 'administradores'
	});

	return administrador;
};
