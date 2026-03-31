export interface CreateIntegrationDTO {
  name: string;
  description?: string;
  documentIds?: number[];
}

export interface IntegrationDocumentDTO {
  id: number;
  nameFile: string;
  filePath: string;
}

export interface IntegrationResponseDTO {
  id: number;
  name: string;
  description: string | null;
  authorId: number;
  createdAt: Date;
  updatedAt: Date;
  integrationDocuments?: IntegrationDocumentDTO[] | null;
}

export interface FranchiseIntegrationDTO {
  id: number;
  franchiseId: number;
  franchiseName: string;
  integrationId: number;
  integrationName: string;
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
  integrationDocuments?: IntegrationDocumentDTO[] | null;
}