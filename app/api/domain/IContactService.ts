import { CreateContactDTO, UpdateContactDTO, ContactResponseDTO } from '../dto/ContactDTO';

export interface IContactService {
  getFranchiseContacts(franchiseId: number): Promise<ContactResponseDTO[]>;
  createContact(franchiseId: number, updatedById: number, data: CreateContactDTO): Promise<ContactResponseDTO>;
  updateContact(id: number, updatedById: number, data: UpdateContactDTO): Promise<ContactResponseDTO>;
  deleteContact(id: number): Promise<void>;
}
