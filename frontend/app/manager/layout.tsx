import Sidebar from '../../components/Sidebar';
import type { ReactNode } from 'react';

const navItems = [
  { label: 'Dashboard', href: '/manager/dashboard' },
  { label: 'Pending Leaves', href: '/manager/pending-leaves' },
  { label: 'Employee History', href: '/manager/employee-history' },
];

export default function ManagerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto flex max-w-7xl gap-6 lg:gap-8">
        <Sidebar items={navItems} />
        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
