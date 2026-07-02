export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16">
      <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-600">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900">Page not found</h1>
        <p className="mt-4 text-slate-600">The page you are looking for does not exist.</p>
        <div className="mt-8">
          <a href="/" className="rounded-2xl bg-slate-900 px-6 py-3 text-white transition hover:bg-slate-700">
            Back to home
          </a>
        </div>
      </div>
    </main>
  );
}
