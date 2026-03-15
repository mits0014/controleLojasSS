export interface CreateFranchiseDTO {
  name: string;
  specialService?: boolean;
}

export interface UpdateFranchiseDTO {
  name?: string;
  specialService?: boolean;
  active?: boolean;
}

export interface FranchiseResponseDTO {
  id: string;
  name: string;
  specialService: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}
