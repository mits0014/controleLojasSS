export interface CreateContactDTO {
  name: string;
  email?: string;
  phone?: string;
  isMainContact?: boolean;
  active?: boolean;
}

export interface UpdateContactDTO {
  name?: string;
  email?: string;
  phone?: string;
  isMainContact?: boolean;
  active?: boolean;
}

export interface ContactResponseDTO {
  id: number;
  franchiseId: number;
  name: string;
  email: string | null;
  phone: string | null;
  isMainContact: boolean;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
  updatedById: number | null;
}
