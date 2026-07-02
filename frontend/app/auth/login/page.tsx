'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, fetchCurrentUser } from '../../../redux/authSlice';
import type { RootState, AppDispatch } from '../../../redux/store';

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (auth.token && auth.user.role) {
      const route = auth.user.role === 'manager' ? '/manager/dashboard' : '/employee/dashboard';
      router.push(route);
    }
  }, [auth.token, auth.user.role, router]);

  useEffect(() => {
    if (auth.token && !auth.user.id) {
      dispatch(fetchCurrentUser());
    }
  }, [auth.token, auth.user.id, dispatch]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await dispatch(loginUser({ email, password }));
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
        <div className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">ELMS Login</p>
            <h1 className="mt-4 text-3xl font-semibold">Sign in to your account</h1>
            <p className="mt-2 text-slate-600">Secure access for employees and managers.</p>
          </div>
          {auth.error && <p className="rounded-2xl bg-red-100 px-4 py-3 text-sm text-red-700">{auth.error}</p>}
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
                placeholder="Enter your password"
                required
                minLength={6}
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-2xl bg-sky-600 px-4 py-3 text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-70"
              disabled={auth.loading}
            >
              {auth.loading ? 'Signing in …' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
