-- AddForeignKey
ALTER TABLE "Document" ADD CONSTRAINT "Document_uploadedById_fkey" FOREIGN KEY ("uploadedById") REFERENCES "Analyst"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
