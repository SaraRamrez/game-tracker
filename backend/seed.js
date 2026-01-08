import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const prisma = new PrismaClient();

async function main() {
    const searchQuery = "The Witcher";

    const response = await axios.get("https://api.gamebrain.co/v1/games",{
        params: { query: searchQuery },
        headers: {
            "x-api-key": process.env.GAMEBRAIN_API_KEY,
    },
    });

    // Tomamos el primer juego de la búsqueda
    const gameData = response.data.results[0];

    // Lo guardamos en la BBDD usando Prisma (ajustado a tu schema actual)
    const game = await prisma.game.upsert({
        where: { gamebrainId: gameData.id.toString() },
        update: {},
        create: {
            gamebrainId: gameData.id.toString(),
            name: gameData.name,
            year: typeof gameData.year === "number" ? gameData.year : null,
            genre: gameData.genre,
            // En tu schema `platforms` es String? -> guardamos como JSON stringificado
            platforms: Array.isArray(gameData.platforms) ? JSON.stringify(gameData.platforms) : null,
            image: gameData.image,
            description: gameData.description || gameData.short_description || null,
            // Tu schema usa ratingMean/ratingCount
            ratingMean: gameData?.rating?.mean != null ? Number(gameData.rating.mean) : null,
            ratingCount: gameData?.rating?.count != null ? Number(gameData.rating.count) : null,
        },
    });

    console.log("Game guardado:", game);
}

// Ejecutamos y cerramos Prisma
main()
    .catch((e) => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });