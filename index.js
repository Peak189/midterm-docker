const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// create a MySQL connection pool
const pool = mysql.createPool({
  connectionLimit: 10,
  host: process.env.MYSQL_HOST || 'db', // ชื่อ service ของ MySQL ใน docker-compose
  user: process.env.MYSQL_USER || 'user',
  password: process.env.MYSQL_PASSWORD || 'password',
  database: process.env.MYSQL_DATABASE || 'testdb'
});

// Create a new Express app
const app = express();
app.use(cors()); 
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Route: ตรวจสอบการเชื่อมต่อ
app.get('/', (req, res) => {
  res.send('Node.js + MySQL running in Docker Compose!');
});

// Route: ดึงข้อมูลสถานที่ท่องเที่ยวทั้งหมด
app.get('/attractions', (req, res) => {
  pool.query('SELECT * FROM attraction', (error, results) => {
    if (error) {
      console.error(error);
      res.status(500).send('Internal Server Error');
    } else {
      res.json(results);
    }
  });
});

// start the server
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`✅ Server listening on port ${port}`);
});
