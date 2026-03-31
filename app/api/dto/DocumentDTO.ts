export interface CreateDocumentDTO {
  ruleId?: number;
  customizationId?: number;
  integrationId?: number;
  filePath: string;
  nameFile: string;
  version?: number;
  uploadedById: number;
  uploadedAt: Date;
  updatedAt: Date;
  updatedById: number | null;
}

export interface DocumentResponseDTO {
  filePath: string;
  nameFile?: string;
  version: number | null;
  uploadedById: number;
  uploadedAt: Date;
  updatedAt: Date;
  updatedById: number | null;
}
