export interface FranchiseEntity {
  id: string;
  name: string;
  specialService: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  updatedById?: string | null;
  notes?: any[];
  documents?: any[];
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
  create(data: CreateFranchiseInput): Promise<FranchiseEntity>;
  findAll(): Promise<FranchiseEntity[]>;
  findById(id: string): Promise<FranchiseEntity | null>;
  update(id: string, data: UpdateFranchiseInput): Promise<FranchiseEntity>;
  deactivate(id: string, updatedById: string): Promise<FranchiseEntity>;
}
