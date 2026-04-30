/*
  Warnings:

  - A unique constraint covering the columns `[postId,userId]` on the table `Saved` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "PostRead" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "postId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "PostRead_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "PostRead_userId_postId_key" ON "PostRead"("userId", "postId");

-- CreateIndex
CREATE UNIQUE INDEX "Saved_postId_userId_key" ON "Saved"("postId", "userId");

-- AddForeignKey
ALTER TABLE "PostRead" ADD CONSTRAINT "PostRead_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PostRead" ADD CONSTRAINT "PostRead_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
