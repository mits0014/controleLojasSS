import { CreateFranchiseDTO, UpdateFranchiseDTO, FranchiseResponseDTO } from '../dto/FranchiseDTO';

export interface IFranchiseService {
  createFranchise(data: CreateFranchiseDTO, authorId: string): Promise<FranchiseResponseDTO>;
  getAllFranchises(): Promise<FranchiseResponseDTO[]>;
  getFranchiseById(id: string): Promise<FranchiseResponseDTO>;
  updateFranchise(id: string, data: UpdateFranchiseDTO, authorId: string): Promise<FranchiseResponseDTO>;
  toggleFranchiseStatus(id: string, authorId: string): Promise<FranchiseResponseDTO>;
}
