const express = require('express');
const user_routes = require('./routes/UserRoute');

const app = express();

// Middleware para recibir JSON
app.use(express.json());

// Rutas
app.use('/api', user_routes);

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});
