export interface CreateResponsibilityDTO {
  mainAnalystId: string;
  backupAnalystId?: string;
}

export interface ResponsibilityResponseDTO {
  id: string;
  franchiseId: string;
  mainAnalystId: string;
  backupAnalystId: string | null;
  startDate: Date;
  endDate: Date | null;
  active: boolean;
  updatedAt: Date;
}
