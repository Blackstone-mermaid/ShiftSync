import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { connectDatabase } from './config/database';
import { Organization } from './modules/organizations/organization.model';
import { User } from './modules/auth/user.model';
import { Department } from './modules/departments/department.model';
import { Skill } from './modules/skills/skill.model';
import { Employee } from './modules/employees/employee.model';
import { Project } from './modules/projects/project.model';
import { WorkItem } from './modules/work/work.model';

dotenv.config();

export async function runSeed(disconnect = true) {
  await connectDatabase();

  const existing = await Organization.findOne({ code: 'ACME' });
  if (existing) {
    console.log('✅ Seed data already exists — skipping.');
    if (disconnect) await mongoose.disconnect();
    return;
  }

  console.log('🌱 Seeding database…');

  // Organization
  const org = await Organization.create({
    name: 'Acme Corporation',
    code: 'ACME',
    industry: 'IT',
    size: '201-500',
    address: {
      street: '100 Innovation Drive',
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      postalCode: '94105',
    },
    contact: { email: 'hr@acme.com', phone: '+1-555-0100' },
    settings: {
      timezone: 'America/Los_Angeles',
      workingHours: { start: '09:00', end: '17:00' },
      workingDays: [1, 2, 3, 4, 5],
    },
    status: 'ACTIVE',
    subscription: { plan: 'PROFESSIONAL', maxEmployees: 500 },
  });
  const orgId = org._id;

  // Admin user (login: admin@acme.com / Admin123!)
  const adminPassword = await bcrypt.hash('Admin123!', 12);
  const adminUser = await User.create({
    organizationId: orgId,
    email: 'admin@acme.com',
    password: adminPassword,
    role: 'SUPER_ADMIN',
    status: 'ACTIVE',
  });

  // Departments
  const [eng, design, ops] = await Promise.all([
    Department.create({ organizationId: orgId, name: 'Engineering', code: 'ENG', description: 'Software engineering' }),
    Department.create({ organizationId: orgId, name: 'Design', code: 'DES', description: 'Product design' }),
    Department.create({ organizationId: orgId, name: 'Operations', code: 'OPS', description: 'Business operations' }),
  ]);

  // Skills
  const skills = await Promise.all(
    [
      { name: 'React', category: 'TECHNICAL' },
      { name: 'Node.js', category: 'TECHNICAL' },
      { name: 'MongoDB', category: 'TECHNICAL' },
      { name: 'TypeScript', category: 'TECHNICAL' },
      { name: 'Figma', category: 'TECHNICAL' },
      { name: 'SQL', category: 'TECHNICAL' },
      { name: 'Communication', category: 'SOFT_SKILL' },
      { name: 'Project Management', category: 'SOFT_SKILL' },
    ].map((s) => Skill.create({ organizationId: orgId, ...s }))
  );
  const skill = (name: string) => skills.find((s) => s.name === name)!._id;

  // Employees (login: EMP-001 / employee1@acme.com / Password123!)
  const employeeDefs = [
    { code: 'EMP-001', firstName: 'Sarah', lastName: 'Chen', email: 'sarah@acme.com', dept: eng, desig: 'Senior Developer', skills: ['React', 'Node.js', 'TypeScript'] },
    { code: 'EMP-002', firstName: 'Mike', lastName: 'Johnson', email: 'mike@acme.com', dept: eng, desig: 'Backend Developer', skills: ['Node.js', 'MongoDB', 'SQL'] },
    { code: 'EMP-003', firstName: 'Emily', lastName: 'Davis', email: 'emily@acme.com', dept: design, desig: 'UI Designer', skills: ['Figma', 'Communication'] },
    { code: 'EMP-004', firstName: 'Alex', lastName: 'Turner', email: 'alex@acme.com', dept: ops, desig: 'Operations Analyst', skills: ['SQL', 'Project Management'] },
  ];

  const employees = [];
  for (const def of employeeDefs) {
    const password = await bcrypt.hash('Password123!', 12);
    const user = await User.create({
      organizationId: orgId,
      email: def.email,
      password,
      role: 'EMPLOYEE',
      status: 'ACTIVE',
    });
    const emp = await Employee.create({
      organizationId: orgId,
      userId: user._id,
      employeeCode: def.code,
      firstName: def.firstName,
      lastName: def.lastName,
      email: def.email,
      departmentId: def.dept._id,
      designation: def.desig,
      employmentType: 'FULL_TIME',
      skills: def.skills.map(skill),
      status: 'ACTIVE',
      joiningDate: new Date('2024-01-15'),
    });
    employees.push(emp);
  }

  // Project
  const project = await Project.create({
    organizationId: orgId,
    name: 'Platform Modernization',
    code: 'PRJ-001',
    description: 'Modernize the core platform',
    departmentId: eng._id,
    managerId: employees[0]._id,
    priority: 'HIGH',
    status: 'ACTIVE',
    startDate: new Date('2025-01-01'),
    endDate: new Date('2026-03-31'),
    progress: 45,
    industryType: 'IT',
  });

  // Work items
  const tasks = [
    { title: 'Implement authentication API', description: 'JWT auth with refresh tokens', priority: 'CRITICAL', estimatedDuration: 16, deadline: new Date('2026-01-15'), skills: ['Node.js', 'MongoDB'] },
    { title: 'Design user dashboard', description: 'New admin dashboard UI', priority: 'HIGH', estimatedDuration: 12, deadline: new Date('2026-01-20'), skills: ['Figma'] },
    { title: 'Migrate database schema', description: 'Migrate to new schema version', priority: 'MEDIUM', estimatedDuration: 10, deadline: new Date('2026-02-01'), skills: ['MongoDB', 'SQL'] },
    { title: 'Write API documentation', description: 'OpenAPI docs for all endpoints', priority: 'LOW', estimatedDuration: 6, deadline: new Date('2026-02-10'), skills: ['Communication'] },
  ];

  for (const t of tasks) {
    await WorkItem.create({
      organizationId: orgId,
      projectId: project._id,
      title: t.title,
      description: t.description,
      priority: t.priority,
      status: 'PENDING',
      requiredSkills: t.skills.map(skill),
      estimatedDuration: t.estimatedDuration,
      deadline: t.deadline,
      dependencies: [],
      requiredEmployees: 1,
      progress: 0,
    });
  }

  console.log('\n✅ Seed complete!\n');
  console.log('Login credentials:');
  console.log('  Admin portal  → admin@acme.com / Admin123!  (Admin ID: any value, role: Super Admin)');
  console.log('  Employee portal → EMP-001 + sarah@acme.com / Password123!');
  console.log('                 → EMP-002 + mike@acme.com / Password123!');
  console.log('                 → EMP-003 + emily@acme.com / Password123!');
  console.log('                 → EMP-004 + alex@acme.com / Password123!\n');

  if (disconnect) await mongoose.disconnect();
}

if (require.main === module) {
  runSeed().catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  });
}
