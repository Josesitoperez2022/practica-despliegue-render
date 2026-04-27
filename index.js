const express = require('express');
const app = express();
const port = process.env.PORT || 10000;

app.get('/', (req, res) => {
  res.send('<h1>¡hola mundo!</h1>');
});

app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});
