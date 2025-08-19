import mysql from "mysql2/promise";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";
import Sequelize from "sequelize";
import configFile from "../config/config.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const basename = path.basename(__filename);

const env = process.env.NODE_ENV || "development";
const config = configFile[env];

const connection = await mysql.createConnection({
    host: config.host,
    user: config.username,
    password: config.password,
});

// Crear la base de datos si no existe
await connection.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\`;`);
await connection.end();

const db = {};

let sequelize;
sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
        ...config,
        dialect: 'mysql',
        dialectOptions: {
            supportBigNumbers: true,
            bigNumberStrings: true
        },
    }
);

// Obtener todos los archivos de modelos
const files = fs
    .readdirSync(__dirname)
    .filter(
        (file) =>
            file.indexOf(".") !== 0 &&
            file !== basename &&
            file.slice(-3) === ".js"
    );

// Importar todos los modelos con Promise.all
await Promise.all(
    files.map(async (file) => {
        const { default: modelDefiner } = await import(
            pathToFileURL(path.join(__dirname, file)).href
        );
        const model = modelDefiner(sequelize, Sequelize.DataTypes);
        db[model.name] = model;
    })
);

Object.keys(db).forEach((modelName) => {
    if (db[modelName].associate) {
        db[modelName].associate(db);
    }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

export default db;