-- AlterTable
ALTER TABLE "Analyst" ADD COLUMN     "password" TEXT NOT NULL DEFAULT '';

-- AlterTable
ALTER TABLE "Customization" ADD COLUMN     "authorId" TEXT NOT NULL DEFAULT 'system-user';

-- AlterTable
ALTER TABLE "Document" ADD COLUMN     "customizationId" TEXT,
ADD COLUMN     "integrationId" TEXT;

-- AlterTable
ALTER TABLE "Integration" ADD COLUMN     "authorId" TEXT NOT NULL DEFAULT 'system-user';

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_customizationId_fkey" FOREIGN KEY ("customizationId") REFERENCES "Customization"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "Integration"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Customization" ADD CONSTRAINT "Customization_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Analyst"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Integration" ADD CONSTRAINT "Integration_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "Analyst"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
