'use client';

import Link from 'next/link';

interface NavItem {
  label: string;
  href: string;
}

interface SidebarProps {
  items: NavItem[];
}

export default function Sidebar({ items }: SidebarProps) {
  return (
    <aside className="hidden w-72 shrink-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:block">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-sky-600">ELMS</p>
        <h2 className="mt-3 text-xl font-semibold">Navigation</h2>
      </div>
      <nav className="space-y-3">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 text-slate-700 transition hover:bg-slate-100 hover:text-slate-900">
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
