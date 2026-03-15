export interface CreateCustomizationDTO {
  name: string;
  description?: string;
}

export interface CustomizationResponseDTO {
  id: string;
  name: string;
  description: string | null;
  active: boolean;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
}
