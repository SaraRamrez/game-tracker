import { prisma } from "./prismaClient.js";

/**
 * Obtiene todos los juegos de la base de datos
 * @returns {Array} - Lista de juegos
 */

export async function getGames() {
    const games = await prisma.game.findMany({
        orderBy: {
            createdAt: 'desc' 
        } 
    });
    return games;
}
