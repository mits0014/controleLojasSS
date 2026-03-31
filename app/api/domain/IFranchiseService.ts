import { CreateFranchiseDTO, UpdateFranchiseDTO, FranchiseResponseDTO } from '../dto/FranchiseDTO';

export interface IFranchiseService {
  createFranchise(data: CreateFranchiseDTO, authorId: number): Promise<FranchiseResponseDTO>;
  getAllFranchises(): Promise<FranchiseResponseDTO[]>;
  getFranchiseById(id: number): Promise<FranchiseResponseDTO>;
  updateFranchise(id: number, data: UpdateFranchiseDTO, authorId: number): Promise<FranchiseResponseDTO>;
  toggleFranchiseStatus(id: number, authorId: number): Promise<FranchiseResponseDTO>;
  deleteFranchise(id: number, authorId: number): Promise<void>;
}
