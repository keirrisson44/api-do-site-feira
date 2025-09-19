import mysql from "mysql2";

const db = mysql.createPool({
  host: "localhost",
  user: "root",   // ajuste conforme seu MySQL
  password: "1234",
  database: "feira"
});

export default db;
