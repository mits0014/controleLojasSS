import { prisma } from '../infra/prisma';
import { IContactRepository } from '../domain/IContactRepository';
import { CreateContactDTO, UpdateContactDTO, ContactResponseDTO } from '../dto/ContactDTO';

export class ContactRepository implements IContactRepository {
  async findByFranchiseId(franchiseId: number): Promise<ContactResponseDTO[]> {
    const records = await prisma.franchiseContact.findMany({
      where: { franchiseId },
      orderBy: { isMainContact: 'desc' },
    });

    return records.map(record => ({
      id: record.id,
      franchiseId: record.franchiseId,
      name: record.name,
      email: record.email,
      phone: record.phone,
      isMainContact: record.isMainContact,
      active: record.active,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      updatedById: record.updatedById,
    }));
  }

  async create(franchiseId: number, updatedById: number, data: CreateContactDTO): Promise<ContactResponseDTO> {
    const record = await prisma.franchiseContact.create({
      data: {
        franchiseId,
        updatedById,
        name: data.name,
        email: data.email,
        phone: data.phone,
        isMainContact: data.isMainContact ?? false,
        active: data.active ?? true,
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      name: record.name,
      email: record.email,
      phone: record.phone,
      isMainContact: record.isMainContact,
      active: record.active,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      updatedById: record.updatedById,
    };
  }

  async update(id: number, updatedById: number, data: UpdateContactDTO): Promise<ContactResponseDTO> {
    const record = await prisma.franchiseContact.update({
      where: { id },
      data: {
        ...data,
        updatedById,
      },
    });

    return {
      id: record.id,
      franchiseId: record.franchiseId,
      name: record.name,
      email: record.email,
      phone: record.phone,
      isMainContact: record.isMainContact,
      active: record.active,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      updatedById: record.updatedById,
    };
  }

  async delete(id: number): Promise<void> {
    await prisma.franchiseContact.delete({
      where: { id },
    });
  }
}
