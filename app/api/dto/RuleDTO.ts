export interface CreateRuleDTO {
  title: string;
  category?: string;
  content?: string;
  documentid?: string[];
  documentLinks?: number[];
}

export interface RuleDocumentDTO {
  id: number;
  nameFile: string;
  filePath: string;
}

export interface RuleResponseDTO {
  id: number;
  franchiseId?: number;
  title: string;
  category: string | null;
  documentLinks?: RuleDocumentDTO[];
  content: string | null;
  createdAt: Date;
  updatedAt: Date;
  updatedById: number | null;
}
