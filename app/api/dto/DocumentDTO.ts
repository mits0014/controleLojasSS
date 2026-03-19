export interface CreateDocumentDTO {
  ruleId?: string;
  customizationId?: string;
  integrationId?: string;
  filePath: string;
  nameFile: string;
  version?: number;
  uploadedById: string;
  uploadedAt: Date;
  updatedAt: Date;
  updatedById: string | null;
}

export interface DocumentResponseDTO {
  filePath: string;
  nameFile?: string;
  version: number | null;
  uploadedById: string;
  uploadedAt: Date;
  updatedAt: Date;
  updatedById: string | null;
}
