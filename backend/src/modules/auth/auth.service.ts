import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { User, IUser } from './user.model';
import { Employee, IEmployee } from '../employees/employee.model';
import { Organization } from '../organizations/organization.model';
import { AppError } from '../../middleware/errorHandler';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'default-refresh-secret';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '15m';
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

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

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  static async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  static generateTokens(payload: any): { accessToken: string; refreshToken: string } {
    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN as any });
    const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: JWT_REFRESH_EXPIRES_IN as any });
    return { accessToken, refreshToken };
  }

  static verifyToken(token: string, isRefresh = false): any {
    const secret = isRefresh ? JWT_REFRESH_SECRET : JWT_SECRET;
    return jwt.verify(token, secret);
  }

  static async employeeLogin(employeeCode: string, email: string, password: string): Promise<LoginResponse> {
    // Find employee by code and email
    const employee = await Employee.findOne({ employeeCode, email }).populate('userId');
    
    if (!employee) {
      throw new AppError('Invalid credentials', 401);
    }

    const user = await User.findById(employee.userId);
    if (!user) {
      throw new AppError('User account not found', 401);
    }

    if (user.status !== 'ACTIVE') {
      throw new AppError('Account is not active', 401);
    }

    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    const payload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId.toString(),
      employeeId: employee._id.toString(),
    };

    const tokens = this.generateTokens(payload);

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    return {
      ...tokens,
      user: payload,
    };
  }

  static async adminLogin(adminId: string, email: string, password: string, role: string): Promise<LoginResponse> {
    // Find user by email
    const user = await User.findOne({ email });
    
    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    if (user.status !== 'ACTIVE') {
      throw new AppError('Account is not active', 401);
    }

    const isPasswordValid = await this.comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', 401);
    }

    // Verify role matches
    if (role && user.role !== role) {
      throw new AppError('Role does not match account permissions', 403);
    }

    const payload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      organizationId: user.organizationId.toString(),
    };

    const tokens = this.generateTokens(payload);

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    return {
      ...tokens,
      user: payload,
    };
  }

  static async register(input: {
    organizationName: string;
    name: string;
    email: string;
    password: string;
  }): Promise<LoginResponse> {
    const email = input.email.toLowerCase().trim();
    const existing = await User.findOne({ email });
    if (existing) {
      throw new AppError('An account with this email already exists', 409);
    }

    const code =
      input.organizationName
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')
        .slice(0, 6) +
      Math.random().toString(36).slice(2, 6).toUpperCase();

    const organization = await Organization.create({
      name: input.organizationName.trim(),
      code,
      industry: 'Other',
      size: '1-50',
      address: { street: 'Not provided', city: 'Not provided', state: 'Not provided', country: 'Not provided', postalCode: '00000' },
      contact: { email, phone: 'Not provided' },
      settings: {
        timezone: 'UTC',
        workingHours: { start: '09:00', end: '17:00' },
        workingDays: [1, 2, 3, 4, 5],
      },
      subscription: { plan: 'STARTER', maxEmployees: 50, expiresAt: new Date(Date.now() + 30 * 864e5) },
    });

    const password = await this.hashPassword(input.password);
    const user = await User.create({
      organizationId: organization._id,
      email,
      password,
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
    });

    const payload = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      organizationId: organization._id.toString(),
    };
    const tokens = this.generateTokens(payload);
    return { ...tokens, user: payload };
  }

  static async refreshToken(refreshToken: string): Promise<{ accessToken: string }> {
    try {
      const decoded = this.verifyToken(refreshToken, true);
      
      const newAccessToken = jwt.sign(
        {
          id: decoded.id,
          email: decoded.email,
          role: decoded.role,
          organizationId: decoded.organizationId,
          employeeId: decoded.employeeId,
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN as any }
      );

      return { accessToken: newAccessToken };
    } catch (error) {
      throw new AppError('Invalid refresh token', 401);
    }
  }

  static async logout(userId: string): Promise<void> {
    // In a real implementation, you would add the token to a blacklist in Redis
    // For now, we'll just return success
    return;
  }
}
