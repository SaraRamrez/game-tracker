import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
// Driver de Postgres para Node.js; gestiona conexiones y pooling
import { Pool } from 'pg';
// Adapter oficial de Prisma para el driver pg; traduce operaciones del ORM a SQL
import { PrismaPg } from '@prisma/adapter-pg';

// Crea un pool de conexiones a Postgres usando DATABASE_URL (cargado por dotenv)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// Envuelve el pool en el adapter para que Prisma pueda ejecutar SQL sobre pg
const adapter = new PrismaPg(pool);
// Inicializa Prisma Client con el adapter (requisito en Prisma v7)
const prisma = new PrismaClient({ adapter });

// Cargar las variables de entorno del archivo .env
dotenv.config();

// Crear la aplicación Express
const app = express();

// Habilitar CORS para permitir que el frontend (otro puerto) se comunique con el backend
app.use(cors());

// Middleware para parsear JSON automáticamente en las peticiones
app.use(express.json());

// Endpoint GET para traer los juegos guardados en la base de datos
app.get("/api/db/games", async (req, res) => {
    try {
        const games = await prisma.game.findMany()
        res.json(games)
    } catch (err) {
        res.status(500).json({ error: "DB error" });
    }
})

// Endpoint GET para buscar juegos en la API de GameBrain
app.get('/api/games/search', async (req, res) => {
    // Obtener el parámetro 'query' de la URL (ej: ?query=minecraft)
    const { query } = req.query;

    // Validar que el query no esté vacío
    if (!query || query.trim() === "") {
        return res.status(400).json({ error: "Parámetro 'query' requerido" });
    }

    try {
        // Hacer petición a la API de GameBrain
        const response = await axios.get("https://api.gamebrain.co/v1/games", {
            params: { query, limit: 10 }, // Buscar el juego y limitar a 10 resultados
            headers: { "x-api-key": process.env.GAMEBRAIN_API_KEY }, // Autenticación con API key
        });

        // Recorrer los resultados y mostrar información en la consola (para debug)
        response.data.results.forEach((game, index) => {
            console.log(`\n🎮 Juego ${index + 1}: ${game.name}`);
            console.log("ID:", game.id);
            console.log("Año:", game.year || "Desconocido");
            console.log("Género:", game.genre || "Desconocido");
            
            // Mostrar plataformas si existen
            if (game.platforms && game.platforms.length > 0) {
                console.log("Plataformas:", game.platforms.join(", "));
            } else {
                console.log("Plataformas: Desconocidas");
            }

            // Mostrar rating si existe
            if (game.rating && game.rating.mean != null) {
                console.log("Rating:", game.rating.mean, `(votos: ${game.rating.count || 0})`);
            } else {
                console.log("Rating: Desconocido");
            }

            // Mostrar imagen si existe
            console.log("Imagen:", game.image || "No disponible");

            // Mostrar screenshots si existen
            if (game.screenshots && game.screenshots.length > 0) {
                console.log("Screenshots:", game.screenshots.join(", "));
            } else {
                console.log("Screenshots: No disponibles");
            }

            // Mostrar enlace a GameBrain
            console.log("Link:", game.link || "No disponible");
        });

        // Enviar los resultados al frontend en formato JSON
        res.json(response.data);

    } catch (error) {
        // Si hay error, registrarlo en la consola
        console.error("Error al buscar juegos:", error.response?.data || error.message);
        // Enviar error al cliente
        res.status(500).json({ error: "Error al buscar juegos" });
    }
});

// Iniciar el servidor en el puerto 5000
app.listen(5000, () => {
    console.log("✅ Backend funcionando en http://localhost:5000");
});