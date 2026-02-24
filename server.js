// Importamos Express
const express = require('express');
const app = express();
const path = require('path');

// Definimos el puerto
const PORT = process.env.PORT || 3000;

// Middleware para servir los archivos estáticos de tu Frontend (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

// Ruta principal para cargar la página
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`Servidor de Naturals HN corriendo en http://localhost:${PORT}`);
});