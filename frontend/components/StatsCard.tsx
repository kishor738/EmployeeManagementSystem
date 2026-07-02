'use client';

interface StatsCardProps {
  title: string;
  value: string | number;
  description: string;
  colorClass?: string;
}

export default function StatsCard({ title, value, description, colorClass = 'bg-sky-500' }: StatsCardProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
        </div>
        <div className={`rounded-2xl px-4 py-3 text-white ${colorClass}`}>✓</div>
      </div>
      <p className="mt-4 text-sm text-slate-500">{description}</p>
    </div>
  );
}
