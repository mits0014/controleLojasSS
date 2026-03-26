-- DropForeignKey
ALTER TABLE "CustomizationDocument" DROP CONSTRAINT "CustomizationDocument_customizationId_fkey";

-- AddForeignKey
ALTER TABLE "CustomizationDocument" ADD CONSTRAINT "CustomizationDocument_customizationId_fkey" FOREIGN KEY ("customizationId") REFERENCES "Customization"("id") ON DELETE CASCADE ON UPDATE CASCADE;
