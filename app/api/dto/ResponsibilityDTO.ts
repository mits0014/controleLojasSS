export interface CreateResponsibilityDTO {
  mainAnalystId: number;
  backupAnalystId?: number;
}

export interface ResponsibilityResponseDTO {
  id: number;
  franchiseId: number;
  mainAnalystId: number;
  backupAnalystId: number | null;
  startDate: Date;
  endDate: Date | null;
  active: boolean;
  updatedAt: Date;
}
