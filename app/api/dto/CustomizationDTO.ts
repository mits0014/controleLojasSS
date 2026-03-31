export interface CreateCustomizationDTO {
  name: string;
  description?: string;
  documentIds?: number[] | null;
}

export interface CustomizationDocumentDTO {
  id: number;
  nameFile: string;
  filePath: string;
}

export interface CustomizationResponseDTO {
  id: number;
  name: string;
  description: string | null;
  active: boolean;
  authorId: number;
  createdAt: Date;
  updatedAt: Date;
  documentLinks?: CustomizationDocumentDTO[] | null;
}

export interface FranchiseCustomizationDTO {
  id: number;
  franchiseId: number;
  franchiseName: string;
  customizationId: number;
  customizationName: string;
  customizationDocuments?: CustomizationDocumentDTO[];
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
}
