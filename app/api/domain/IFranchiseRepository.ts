import { FranchiseResponseDTO } from "../dto/FranchiseDTO";

export interface FranchiseEntity {
  id: number;
  name: string;
  specialService: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  updatedById?: number | null;
  notes?: any[];
  responsibilities?: any[];
}

export interface CreateFranchiseInput {
  name: string;
  specialService?: boolean;
  updatedById?: number;
}

export interface UpdateFranchiseInput {
  name?: string;
  specialService?: boolean;
  active?: boolean;
  updatedById?: number;
}

export interface IFranchiseRepository {
  create(data: CreateFranchiseInput): Promise<FranchiseResponseDTO>;
  findAll(): Promise<FranchiseResponseDTO[]>;
  findById(id: number): Promise<FranchiseResponseDTO | null>;
  findByName(name: string): Promise<FranchiseResponseDTO[]>;
  update(id: number, data: UpdateFranchiseInput): Promise<FranchiseResponseDTO>;
  deactivate(id: number, updatedById: number): Promise<FranchiseResponseDTO>;
  delete(id: number): Promise<void>;
}
