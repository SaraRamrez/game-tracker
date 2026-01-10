import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function test() {
  const games = await prisma.game.findMany();
  console.log(games);
}

test();
