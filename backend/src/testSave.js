import { saveGame } from "./saveGame.js";


// Ejemplo: juego simulado que traería de GameBrain
const sampleGame = {
  id: 912855,
  name: "The Witcher 2: Assassins of Kings",
  year: 2011,
  genre: "Action",
  platforms: ["PC", "Xbox 360"],
  image: "https://img.gamebrain.co/games/912855.jpg",
  short_description: "Segunda entrega de The Witcher...",
  rating: { mean: 0.79, count: 1200 },
};

async function test() {
  await saveGame(sampleGame);
}

test();
