import { prisma } from "./prismaClient.js";

/**
 * Guarda un juego en la base de datos si no existe todavía
 * @param {Object} game - Objeto con info del juego de GameBrain
 */

export async function saveGame(game) {

    const existing = await prisma.game.findUnique({
        where: { gamebrainId: game.id.toString() },
    });

    if (existing) {
        console.log(`Juego ${game.name} ya existe en la base de datos`);
        return existing;
    }

    // Inserta el juego
    const newGame = await prisma.game.create({
        data: {
            gamebrainId: game.id.toString(),
            name: game.name,
            year: game.year,
            genre: game.genre,
            platforms: game.platforms ? JSON.stringify(game.platforms) : null,
            image: game.image || null,
            description: game.description || null,
            ratingMean: game.rating.mean || null,
            ratingCount: game.rating.count || null,
        },
    });
    console.log(`Juego ${game.name} guardado en la base de datos`);
    return newGame;
}
