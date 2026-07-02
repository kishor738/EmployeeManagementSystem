'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../services/api';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser, logout } from '../../../redux/authSlice';
import type { RootState, AppDispatch } from '../../../redux/store';
import StatsCard from '../../../components/StatsCard';

interface PendingLeave {
  _id: string;
  status: string;
}

export default function ManagerDashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const [pendingCount, setPendingCount] = useState(0);
  const [approvedCount, setApprovedCount] = useState(0);
  const [rejectedCount, setRejectedCount] = useState(0);

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    if (!auth.user.role) {
      dispatch(fetchCurrentUser());
    }
  }, [auth.token, auth.user.role, dispatch, router]);

  useEffect(() => {
    const loadPending = async () => {
      try {
        const response = await api.get('/manager/pending');
        const leaves: PendingLeave[] = response.data;
        setPendingCount(leaves.length);
        setApprovedCount(leaves.filter((item) => item.status === 'approved').length);
        setRejectedCount(leaves.filter((item) => item.status === 'rejected').length);
      } catch {
        setPendingCount(0);
        setApprovedCount(0);
        setRejectedCount(0);
      }
    };
    loadPending();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    router.push('/auth/login');
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Manager Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold">Welcome back, {auth.user.name || 'Manager'}</h1>
            <p className="mt-2 text-slate-600">Review pending leave requests and employee summaries.</p>
          </div>
          <button onClick={handleLogout} className="rounded-2xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-800">
            Logout
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <StatsCard title="Pending Approvals" value={pendingCount} description="Requests awaiting review." colorClass="bg-amber-500" />
          <StatsCard title="Approved" value={approvedCount} description="Requests approved recently." colorClass="bg-emerald-500" />
          <StatsCard title="Rejected" value={rejectedCount} description="Requests rejected recently." colorClass="bg-rose-500" />
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold">Quick Actions</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <button onClick={() => router.push('/manager/pending-leaves')} className="rounded-2xl border border-slate-200 bg-sky-600 px-5 py-4 text-left text-white hover:bg-sky-700">
              View Pending Requests
            </button>
            <button onClick={() => router.push('/manager/employee-history')} className="rounded-2xl border border-slate-200 bg-slate-900 px-5 py-4 text-left text-white hover:bg-slate-800">
              Employee History
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
