import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

async function test () {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASS,
            database: process.env.DB_NAME,
        });
        console.log("¡Conexión exitosa!");
        await connection.end();
    } catch (err) {
        console.error(err);
    }
}

test();
