import { AnalystResponseDTO, CreateAnalystDTO, UpdateAnalystDTO } from '../dto/AnalystDTO';

export interface IAnalystService {
  getAllAnalysts(): Promise<AnalystResponseDTO[]>;
  getAnalystById(id: number): Promise<AnalystResponseDTO>;
  createAnalyst(data: CreateAnalystDTO): Promise<AnalystResponseDTO>;
  updateAnalyst(id: number, data: UpdateAnalystDTO): Promise<AnalystResponseDTO>;
}
