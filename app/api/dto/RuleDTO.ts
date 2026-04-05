export interface CreateRuleDTO {
  title: string;
  category?: string;
  content?: string;
  documentIds?: number[];
}

export interface RuleDocumentDTO {
  id: number;
  nameFile: string;
  filePath: string;
}

export interface RuleResponseDTO {
  id: number;
  title: string;
  category: string | null;
  content: string | null;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  authorId: number;
  documentLinks?: RuleDocumentDTO[] | null;
}

export interface FranchiseRuleDTO {
  id: number;
  franchiseId: number;
  franchiseName: string;
  ruleId: number;
  ruleTitle: string;
  ruleDocuments?: RuleDocumentDTO[];
  active: boolean;
  activatedAt: Date;
  deactivatedAt: Date | null;
  updatedAt: Date;
}
