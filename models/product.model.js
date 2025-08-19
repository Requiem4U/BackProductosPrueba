export default (sequelize, DataTypes) => {
    const Productos = sequelize.define('Productos', {
        nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        precio: {
            type: DataTypes.FLOAT,
            allowNull: false
        },
        descripcion: {
            type: DataTypes.TEXT,
            defaultValue: ''
        },
        cantidad: {
            type: DataTypes.INTEGER,
            defaultValue: 0
        }
    },
        { engine: 'InnoDB', timestamps: true });
    return Productos;
};