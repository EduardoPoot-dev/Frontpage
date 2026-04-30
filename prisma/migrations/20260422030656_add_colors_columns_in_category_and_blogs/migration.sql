/*
  Warnings:

  - Added the required column `color` to the `Blog` table without a default value. This is not possible if the table is not empty.
  - Added the required column `primaryColor` to the `Categoy` table without a default value. This is not possible if the table is not empty.
  - Added the required column `secondaryColor` to the `Categoy` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Blog" ADD COLUMN     "color" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Categoy" ADD COLUMN     "primaryColor" TEXT NOT NULL,
ADD COLUMN     "secondaryColor" TEXT NOT NULL;
