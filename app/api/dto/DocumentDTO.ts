export interface CreateDocumentDTO {
  franchiseId: string;
  ruleId?: string;
  customizationId?: string;
  integrationId?: string;
  filePath: string;
}

export interface DocumentResponseDTO {
  id: string;
  franchiseId: string;
  ruleId: string | null;
  customizationId: string | null;
  integrationId: string | null;
  filePath: string;
  version: number;
  uploadedAt: Date;
  updatedAt: Date;
  updatedById: string | null;
}
