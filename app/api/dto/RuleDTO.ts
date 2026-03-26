export interface CreateRuleDTO {
  title: string;
  category?: string;
  content?: string;
  documentid?: string[];
  documentLinks?: string[];
}

export interface RuleResponseDTO {
  id: string;
  franchiseId?: string;
  title: string;
  category: string | null;
  documentLinks?: string[];
  content: string | null;
  createdAt: Date;
  updatedAt: Date;
  updatedById: string | null;
}
