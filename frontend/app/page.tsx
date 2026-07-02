import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <div className="space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Employee Leave Management</p>
          <h1 className="text-4xl font-semibold text-slate-900">Welcome to ELMS</h1>
          <p className="mx-auto max-w-2xl text-slate-600">
            A modern MVP for leave requests, approvals, and employee self-service.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link href="/auth/login" className="rounded-2xl bg-slate-900 px-6 py-4 text-white transition hover:bg-slate-800">
              Login
            </Link>
            <Link href="/employee/dashboard" className="rounded-2xl border border-slate-200 px-6 py-4 text-slate-900 transition hover:bg-slate-100">
              Employee Dashboard
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
