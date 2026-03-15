export interface CreateRuleDTO {
  title: string;
  category?: string;
  content?: string;
}

export interface RuleResponseDTO {
  id: string;
  franchiseId: string;
  title: string;
  category: string | null;
  content: string | null;
  createdAt: Date;
  updatedAt: Date;
  updatedById: string | null;
}
