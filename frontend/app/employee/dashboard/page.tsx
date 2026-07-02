'use client';

import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser, logout } from '../../../redux/authSlice';
import { fetchLeaves } from '../../../redux/leaveSlice';
import type { RootState, AppDispatch } from '../../../redux/store';
import StatsCard from '../../../components/StatsCard';
import { useRouter } from 'next/navigation';

export default function EmployeeDashboardPage() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
  const leaveState = useSelector((state: RootState) => state.leave);
  const router = useRouter();

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    if (!auth.user.id) {
      dispatch(fetchCurrentUser());
    }
    dispatch(fetchLeaves());
  }, [auth.token, auth.user.id, dispatch, router]);

  const stats = useMemo(() => {
    const total = leaveState.items.length;
    const approved = leaveState.items.filter((item) => item.status === 'approved').length;
    const pending = leaveState.items.filter((item) => item.status === 'pending').length;
    const rejected = leaveState.items.filter((item) => item.status === 'rejected').length;
    return { total, approved, pending, rejected };
  }, [leaveState.items]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Employee Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold">Hello, {auth.user.name || 'Employee'}</h1>
            <p className="mt-2 text-slate-600">Track your leave requests, status updates, and recent activity.</p>
          </div>
          <button onClick={() => { dispatch(logout()); router.push('/auth/login'); }} className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800">
            Logout
          </button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <StatsCard title="Total Requests" value={stats.total} description="All leave requests created." />
        <StatsCard title="Approved" value={stats.approved} description="Leaves approved by manager." colorClass="bg-emerald-500" />
        <StatsCard title="Pending" value={stats.pending} description="Requests waiting for review." colorClass="bg-amber-500" />
        <StatsCard title="Rejected" value={stats.rejected} description="Requests rejected by manager." colorClass="bg-rose-500" />
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold">Recent Activity</h2>
        <div className="mt-6 space-y-4">
          {leaveState.items.slice(0, 3).map((request) => (
            <div key={request._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-medium text-slate-900">{request.leaveType}</p>
                <span className="rounded-full bg-slate-200 px-3 py-1 text-sm text-slate-700">{request.status}</span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}</p>
            </div>
          ))}
          {leaveState.items.length === 0 && <p className="text-slate-600">No recent activity yet. Apply for leave to get started.</p>}
        </div>
      </div>
    </div>
  );
}
