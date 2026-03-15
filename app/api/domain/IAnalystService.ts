import { AnalystResponseDTO, CreateAnalystDTO, UpdateAnalystDTO } from '../dto/AnalystDTO';

export interface IAnalystService {
  getAllAnalysts(): Promise<AnalystResponseDTO[]>;
  getAnalystById(id: string): Promise<AnalystResponseDTO>;
  createAnalyst(data: CreateAnalystDTO): Promise<AnalystResponseDTO>;
  updateAnalyst(id: string, data: UpdateAnalystDTO): Promise<AnalystResponseDTO>;
}
