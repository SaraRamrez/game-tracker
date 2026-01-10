import { getGames } from "./getGames.js";

async function test() {
    const games = await getGames();
    console.log(games);
}

test();
