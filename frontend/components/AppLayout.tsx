'use client';

import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import Sidebar from './Sidebar';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const auth = useSelector((state: RootState) => state.auth);

  // Employee navigation items
  const employeeNavItems = [
    { label: 'Dashboard', href: '/employee/dashboard' },
    { label: 'Apply Leave', href: '/employee/apply-leave' },
    { label: 'Leave History', href: '/employee/leave-history' },
    { label: 'Profile', href: '/employee/profile' },
  ];

  // Manager navigation items
  const managerNavItems = [
    { label: 'Dashboard', href: '/manager/dashboard' },
    { label: 'Pending Requests', href: '/manager/pending-leaves' },
    { label: 'Employee History', href: '/manager/employee-history' },
  ];

  const navItems = auth.user.role === 'manager' ? managerNavItems : employeeNavItems;

  return (
    <div className="flex gap-6 bg-slate-50 p-6">
      {auth.token && <Sidebar items={navItems} />}
      <main className="flex-1">{children}</main>
    </div>
  );
}
