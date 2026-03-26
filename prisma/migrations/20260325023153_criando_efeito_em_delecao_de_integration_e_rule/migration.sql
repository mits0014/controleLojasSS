-- DropForeignKey
ALTER TABLE "IntegrationDocument" DROP CONSTRAINT "IntegrationDocument_integrationId_fkey";

-- DropForeignKey
ALTER TABLE "RuleDocument" DROP CONSTRAINT "RuleDocument_ruleId_fkey";

-- AddForeignKey
ALTER TABLE "RuleDocument" ADD CONSTRAINT "RuleDocument_ruleId_fkey" FOREIGN KEY ("ruleId") REFERENCES "BusinessRule"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "IntegrationDocument" ADD CONSTRAINT "IntegrationDocument_integrationId_fkey" FOREIGN KEY ("integrationId") REFERENCES "Integration"("id") ON DELETE CASCADE ON UPDATE CASCADE;
