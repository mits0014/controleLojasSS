/*
  Warnings:

  - You are about to drop the column `franchiseId` on the `BusinessRule` table. All the data in the column will be lost.
  - You are about to drop the column `updatedById` on the `BusinessRule` table. All the data in the column will be lost.
  - Added the required column `authorId` to the `BusinessRule` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "BusinessRule" DROP CONSTRAINT "BusinessRule_franchiseId_fkey";

-- DropForeignKey
ALTER TABLE "BusinessRule" DROP CONSTRAINT "BusinessRule_updatedById_fkey";

-- AlterTable
ALTER TABLE "BusinessRule" DROP COLUMN "franchiseId",
DROP COLUMN "updatedById",
ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "authorId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "FranchiseRule" (
    "id" SERIAL NOT NULL,
    "franchiseId" INTEGER NOT NULL,
    "ruleId" INTEGER NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "activatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deactivatedAt" TIMESTAMP(3),
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FranchiseRule_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "BusinessRule" ADD CONSTRAINT "BusinessRule_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Analyst"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FranchiseRule" ADD CONSTRAINT "FranchiseRule_franchiseId_fkey" FOREIGN KEY ("franchiseId") REFERENCES "Franchise"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FranchiseRule" ADD CONSTRAINT "FranchiseRule_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "BusinessRule"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
