-- CreateTable
CREATE TABLE "Game" (
    "id" SERIAL NOT NULL,
    "gamebrainId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "year" INTEGER,
    "genre" TEXT,
    "platforms" TEXT,
    "rating" DOUBLE PRECISION,
    "image" TEXT,
    "description" TEXT,
    "isFavorite" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Game_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Game_gamebrainId_key" ON "Game"("gamebrainId");
