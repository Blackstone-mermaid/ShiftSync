import { IOrganization } from './organization.model';
export declare class OrganizationService {
    static createOrganization(data: any): Promise<IOrganization>;
    static getOrganization(id: string): Promise<IOrganization | null>;
    static updateOrganization(id: string, data: any): Promise<IOrganization | null>;
    static listOrganizations(): Promise<IOrganization[]>;
}
//# sourceMappingURL=organization.service.d.ts.map