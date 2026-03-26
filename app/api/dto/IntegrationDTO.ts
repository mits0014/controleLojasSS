export interface CreateIntegrationDTO {
  name: string;
  description?: string;
  documentIds?: string[];
}

export interface IntegrationResponseDTO {
  id: string;
  name: string;
  description: string | null;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  integrationDocuments?: string[] | null;
}

export interface FranchiseIntegrationDTO {
  id: string;
  franchiseId: string;
  franchiseName: string;
  integrationId: string;
  integrationName: string;
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
  integrationDocuments?: string[] | null;
}