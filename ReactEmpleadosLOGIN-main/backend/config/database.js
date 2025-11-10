const mysql = require('mysql2');

const db = mysql.createConnection({
   host: 'localhost',
   user: 'root',
   password: '123456789',
   database: 'usuarios_app'
});

db.connect(err => {
   if (err) console.error('Error al conectar a MySQL:', err);
   else console.log(' Conectado a MySQL');
});

module.exports = db;