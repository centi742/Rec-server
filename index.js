const express = require('express');
const promiseconection = require('./db/conection'); // Importa la conexión a la base de datos

const app = express();
const port = 3000;

app.get('/users', async (req, res) => {
  try {
    const [rows, fields] = await promiseconection.query('SELECT LastName,FirstName,pass FROM users');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al obtener usuarios');
  }
});



app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});

//