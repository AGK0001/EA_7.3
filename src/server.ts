import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import * as mysql from 'mysql';

//Interfaz que coincide EXACTAMENTE con tu tabla en MariaDB
interface Juego {
  id: number;
  nombre: string;
  año: number;
  estado: string;
}

const app = express();
const port = parseInt(process.env.PORT || '3000', 10);

//Configura la conexión a MariaDB
const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || 'registros',
});

connection.connect((err) => {
  if (err) {
    console.error('❌ Error conectando a HeidiSQL:', err);
    return;
  }
  console.log('✅ Conectado a HeidiSQL');
});

//Ruta raíz
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>API de Ejemplo</title></head>
      <body>
        <h1>🎉 ¡Bienvenido a mi API en TypeScript!</h1>
        <p>Esta API está construida con:</p>
        <ul>
          <li>Express.js</li>
          <li>TypeScript</li>
          <li>HeidiSQL (con variables de entorno)</li>
        </ul>
        <p>Usa el puerto <strong>${port}</strong> para acceder a esta API.</p>
      </body>
    </html>
  `);
});

//Ruta /api/datos — Devuelve los registros de tu tabla en JSON
app.get('/api/datos', (req, res) => {
  const query = 'SELECT * FROM registro_juegos'; // Asegúrate de que la tabla se llama "usuarios"

  connection.query(query, (error, results: any[]) => {
    if (error) {
      return res.status(500).json({ error: 'Error al consultar la base de datos' });
    }

    //Convertimos los resultados a tipo Usuario[]
    const usuarios: Juego[] = results as Juego[];

    res.json(usuarios);
  });
});

//Inicia el servidor
app.listen(port, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});