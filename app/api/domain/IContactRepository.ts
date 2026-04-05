import { CreateContactDTO, UpdateContactDTO, ContactResponseDTO } from '../dto/ContactDTO';

export interface IContactRepository {
  findByFranchiseId(franchiseId: number): Promise<ContactResponseDTO[]>;
  create(franchiseId: number, updatedById: number, data: CreateContactDTO): Promise<ContactResponseDTO>;
  update(id: number, updatedById: number, data: UpdateContactDTO): Promise<ContactResponseDTO>;
  delete(id: number): Promise<void>;
}
