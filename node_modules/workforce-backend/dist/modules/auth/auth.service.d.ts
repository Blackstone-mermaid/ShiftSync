export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    user: {
        id: string;
        email: string;
        role: string;
        organizationId: string;
        employeeId?: string;
    };
}
export declare class AuthService {
    static hashPassword(password: string): Promise<string>;
    static comparePassword(password: string, hashedPassword: string): Promise<boolean>;
    static generateTokens(payload: any): {
        accessToken: string;
        refreshToken: string;
    };
    static verifyToken(token: string, isRefresh?: boolean): any;
    static employeeLogin(employeeCode: string, email: string, password: string): Promise<LoginResponse>;
    static adminLogin(adminId: string, email: string, password: string, role: string): Promise<LoginResponse>;
    static refreshToken(refreshToken: string): Promise<{
        accessToken: string;
    }>;
    static logout(userId: string): Promise<void>;
}
//# sourceMappingURL=auth.service.d.ts.map