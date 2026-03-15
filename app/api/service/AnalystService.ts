import { IAnalystService } from '../domain/IAnalystService';
import { IAnalystRepository } from '../domain/IAnalystRepository';
import { AnalystResponseDTO, CreateAnalystDTO, UpdateAnalystDTO } from '../dto/AnalystDTO';
import { NotFoundError, ValidationError } from '../domain/errors';
import bcrypt from 'bcryptjs';

export class AnalystService implements IAnalystService {
  constructor(private readonly analystRepository: IAnalystRepository) {}

  async getAllAnalysts(): Promise<AnalystResponseDTO[]> {
    return this.analystRepository.findAll();
  }

  async getAnalystById(id: string): Promise<AnalystResponseDTO> {
    const analyst = await this.analystRepository.findById(id);
    if (!analyst) {
      throw new NotFoundError(`Analyst with ID ${id} not found`);
    }
    return analyst;
  }

  async createAnalyst(data: CreateAnalystDTO): Promise<AnalystResponseDTO> {
    if (!data.name || !data.email || !data.password) {
      throw new ValidationError('Name, email, and password are required to create an analyst');
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(data.password, salt);
    
    return this.analystRepository.create({
      ...data,
      password: hashedPassword,
    });
  }

  async updateAnalyst(id: string, data: UpdateAnalystDTO): Promise<AnalystResponseDTO> {
    await this.getAnalystById(id); // Ensure exists
    
    let updateData = { ...data };
    if (data.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(data.password, salt);
    }
    
    return this.analystRepository.update(id, updateData);
  }
}
