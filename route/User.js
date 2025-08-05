app.get('/users', async (req, res) => {
  try {
    const [rows, fields] = await promiseconection.query('SELECT LastName,FirstName,pass FROM users');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al obtener usuarios');
  }
});

module.exports = app;