export interface CreateCustomizationDTO {
  name: string;
  description?: string;
  documentIds?: string[] | null;
}

export interface CustomizationResponseDTO {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  documentLinks?: string[] | null;
}

export interface FranchiseCustomizationDTO {
  id: string;
  franchiseId: string;
  franchiseName: string;
  customizationId: string;
  customizationName: string;
  customizationDocuments?: string[];
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
}
