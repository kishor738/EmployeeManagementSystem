import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import connectDB from './src/config/db';
import User from './src/models/User';
import Leave from './src/models/Leave';

dotenv.config();

const seed = async () => {
  await connectDB();

  const users = [
    {
      name: 'Alice Employee',
      email: 'alice.employee@example.com',
      password: 'Password123!',
      department: 'Sales',
      role: 'employee',
    },
    {
      name: 'Bob Employee',
      email: 'bob.employee@example.com',
      password: 'Password123!',
      department: 'Support',
      role: 'employee',
    },
    {
      name: 'Carol Manager',
      email: 'carol.manager@example.com',
      password: 'Password123!',
      department: 'Human Resources',
      role: 'manager',
    },
  ];

  for (const userData of users) {
    const existing = await User.findOne({ email: userData.email });
    if (!existing) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      await User.create({
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        department: userData.department,
        role: userData.role as 'employee' | 'manager',
      });
    }
  }

  const alice = await User.findOne({ email: 'alice.employee@example.com' });
  const bob = await User.findOne({ email: 'bob.employee@example.com' });

  if (alice) {
    const existingLeaves = await Leave.find({ employeeId: alice._id });
    if (existingLeaves.length === 0) {
      await Leave.create({
        employeeId: alice._id,
        leaveType: 'Casual',
        startDate: new Date(new Date().setDate(new Date().getDate() + 7)),
        endDate: new Date(new Date().setDate(new Date().getDate() + 9)),
        reason: 'Family event and personal time off.',
        status: 'pending',
      });
    }
  }

  if (bob) {
    const existingLeaves = await Leave.find({ employeeId: bob._id });
    if (existingLeaves.length === 0) {
      await Leave.create({
        employeeId: bob._id,
        leaveType: 'Sick',
        startDate: new Date(new Date().setDate(new Date().getDate() - 2)),
        endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
        reason: 'Medical recovery and doctor's appointment.',
        status: 'approved',
        managerComments: 'Take care and submit medical certificate if needed.',
      });
    }
  }

  console.log('Seed completed: Employee and manager accounts created.');
  process.exit(0);
};

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
