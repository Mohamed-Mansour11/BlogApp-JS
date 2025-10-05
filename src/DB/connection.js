import mysql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

const DBconnection = mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

DBconnection.connect((err) => {
    if (err) {
        console.error("Fail to connect to DB");
    } else {
        console.log("DB connection established successfully");
    }
});

export default DBconnection;