export interface CreateIntegrationDTO {
  name: string;
  description?: string;
}

export interface IntegrationResponseDTO {
  id: string;
  name: string;
  description: string | null;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}
