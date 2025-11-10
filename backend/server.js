const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./routes/usuarios');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/usuarios', usuariosRoutes);

app.listen(5001, () => {
   console.log('🚀 Servidor en http://localhost:5001');
});