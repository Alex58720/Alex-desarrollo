// Importar módulos necesarios
import express from 'express'; // Framework para crear el servidor
import path from 'path'; // Módulo para manejar rutas de archivos
import { fileURLToPath } from 'url'; // Para obtener el directorio actual

// Obtener el directorio actual del archivo
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Crear la aplicación Express
const app = express();
const port = 3000; // Puerto en el que correrá el servidor

// Servir archivos estáticos desde el directorio 'html'
app.use(express.static(path.join(__dirname, 'html')));

// Ruta principal que sirve el archivo index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'html', 'index.html'), (err) => {
        if (err) {
            // Manejar errores al enviar el archivo
            console.error('Error al enviar archivo:', err);
            res.status(404).send('Archivo no encontrado');
        }
    });
});

// Iniciar el servidor y escuchar en el puerto especificado
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
