/*
  Warnings:

  - Added the required column `nameFile` to the `Document` table without a default value. This is not possible if the table is not empty.
  - Added the required column `uploadedById` to the `Document` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Document" ADD COLUMN     "nameFile" TEXT NOT NULL,
ADD COLUMN     "uploadedById" TEXT NOT NULL;
