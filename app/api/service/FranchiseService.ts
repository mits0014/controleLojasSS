import { IFranchiseService } from '../domain/IFranchiseService';
import { IFranchiseRepository } from '../domain/IFranchiseRepository';
import { CreateFranchiseDTO, UpdateFranchiseDTO, FranchiseResponseDTO } from '../dto/FranchiseDTO';
import { NotFoundError, ValidationError } from '../domain/errors';

export class FranchiseService implements IFranchiseService {
  constructor(private readonly franchiseRepository: IFranchiseRepository) {}

  async createFranchise(data: CreateFranchiseDTO, authorId: number): Promise<FranchiseResponseDTO> {
    if (!data.name || data.name.trim() === '') {
      throw new ValidationError('Franchise name is required');
    }

    const newFranchise = await this.franchiseRepository.create({
      ...data,
      updatedById: authorId,
    });

    return newFranchise as FranchiseResponseDTO;
  }

  async getAllFranchises(): Promise<FranchiseResponseDTO[]> {
    const franchises = await this.franchiseRepository.findAll();
    return franchises as FranchiseResponseDTO[];
  }

  async searchFranchisesByName(name: string): Promise<FranchiseResponseDTO[]> {
    if (!name || name.trim() === '') {
      return [];
    }
    const results = await this.franchiseRepository.findByName(name);
    return results;
  }

  async getFranchiseById(id: number): Promise<FranchiseResponseDTO> {
    const franchise = await this.franchiseRepository.findById(id);
    if (!franchise) {
      throw new NotFoundError(`Franchise with id ${id} not found`);
    }
    return franchise as FranchiseResponseDTO;
  }

  async updateFranchise(id: number, data: UpdateFranchiseDTO, authorId: number): Promise<FranchiseResponseDTO> {
    const existing = await this.franchiseRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`Franchise with id ${id} not found`);
    }

    const updated = await this.franchiseRepository.update(id, {
      ...data,
      updatedById: authorId,
    });

    return updated as FranchiseResponseDTO;
  }

  async toggleFranchiseStatus(id: number, authorId: number): Promise<FranchiseResponseDTO> {
    const existing = await this.franchiseRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`Franchise with id ${id} not found`);
    }

    const newStatus = !existing.active;
    const updated = await this.franchiseRepository.update(id, {
      active: newStatus,
      updatedById: authorId,
    });

    return updated as FranchiseResponseDTO;
  }

  async deleteFranchise(id: number, authorId: number): Promise<void> {
    const existing = await this.franchiseRepository.findById(id);
    if (!existing) {
      throw new NotFoundError(`Franchise with id ${id} not found`);
    }
    await this.franchiseRepository.delete(id);
  }
}
