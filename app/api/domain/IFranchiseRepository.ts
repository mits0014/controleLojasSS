import { FranchiseResponseDTO } from "../dto/FranchiseDTO";

export interface FranchiseEntity {
  id: string;
  name: string;
  specialService: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  updatedById?: string | null;
  notes?: any[];
  responsibilities?: any[];
}

export interface CreateFranchiseInput {
  name: string;
  specialService?: boolean;
  updatedById?: string;
}

export interface UpdateFranchiseInput {
  name?: string;
  specialService?: boolean;
  active?: boolean;
  updatedById?: string;
}

export interface IFranchiseRepository {
  create(data: CreateFranchiseInput): Promise<FranchiseResponseDTO>;
  findAll(): Promise<FranchiseResponseDTO[]>;
  findById(id: string): Promise<FranchiseResponseDTO | null>;
  findByName(name: string): Promise<FranchiseResponseDTO[]>;
  update(id: string, data: UpdateFranchiseInput): Promise<FranchiseResponseDTO>;
  deactivate(id: string, updatedById: string): Promise<FranchiseResponseDTO>;
}
