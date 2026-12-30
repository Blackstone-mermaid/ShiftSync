import { Organization, IOrganization } from './organization.model';
import { AppError } from '../../middleware/errorHandler';

export class OrganizationService {
  static async createOrganization(data: any): Promise<IOrganization> {
    const existing = await Organization.findOne({ code: data.code.toUpperCase() });
    if (existing) throw new AppError('Organization code already exists', 409);
    return Organization.create({ ...data, code: data.code.toUpperCase() });
  }

  static async getOrganization(id: string): Promise<IOrganization | null> {
    return Organization.findById(id);
  }

  static async updateOrganization(id: string, data: any): Promise<IOrganization | null> {
    return Organization.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  static async listOrganizations(): Promise<IOrganization[]> {
    return Organization.find().sort({ createdAt: -1 });
  }
}
