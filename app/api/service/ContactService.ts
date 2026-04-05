import { IContactService } from '../domain/IContactService';
import { IContactRepository } from '../domain/IContactRepository';
import { CreateContactDTO, UpdateContactDTO, ContactResponseDTO } from '../dto/ContactDTO';
import { ValidationError } from '../domain/errors';

export class ContactService implements IContactService {
  constructor(private readonly contactRepository: IContactRepository) {}

  async getFranchiseContacts(franchiseId: number): Promise<ContactResponseDTO[]> {
    return this.contactRepository.findByFranchiseId(franchiseId);
  }

  async createContact(franchiseId: number, updatedById: number, data: CreateContactDTO): Promise<ContactResponseDTO> {
    if (!data.name) {
      throw new ValidationError('Contact name is required');
    }
    return this.contactRepository.create(franchiseId, updatedById, data);
  }

  async updateContact(id: number, updatedById: number, data: UpdateContactDTO): Promise<ContactResponseDTO> {
    return this.contactRepository.update(id, updatedById, data);
  }

  async deleteContact(id: number): Promise<void> {
    return this.contactRepository.delete(id);
  }
}
