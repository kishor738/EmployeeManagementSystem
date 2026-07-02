'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../../../services/api';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser } from '../../../redux/authSlice';
import type { AppDispatch, RootState } from '../../../redux/store';

interface PendingLeave {
  _id: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  managerComments?: string;
  employeeId: { name: string; email: string; department: string };
}

export default function PendingLeavesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
  const router = useRouter();
  const [leaves, setLeaves] = useState<PendingLeave[]>([]);
  const [comments, setComments] = useState<Record<string, string>>({});
  const [error, setError] = useState('');

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    if (!auth.user.id) {
      dispatch(fetchCurrentUser());
    }
    fetchLeaves();
  }, [auth.token, auth.user.id, dispatch, router]);

  const fetchLeaves = async () => {
    try {
      const response = await api.get('/manager/pending');
      setLeaves(response.data);
    } catch (err) {
      setError('Unable to load pending requests.');
    }
  };

  const handleApprove = async (id: string) => {
    try {
      await api.put(`/manager/approve/${id}`, { managerComments: comments[id] || 'Approved' });
      fetchLeaves();
    } catch {
      setError('Unable to approve request.');
    }
  };

  const handleReject = async (id: string) => {
    if (!comments[id]) {
      setError('Provide comments before rejecting a request.');
      return;
    }
    try {
      await api.put(`/manager/reject/${id}`, { managerComments: comments[id] });
      fetchLeaves();
    } catch {
      setError('Unable to reject request.');
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Pending Requests</p>
            <h1 className="mt-3 text-3xl font-semibold">Review leave requests</h1>
          </div>
          <button onClick={() => router.push('/manager/dashboard')} className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800">
            Dashboard
          </button>
        </div>
      </div>
      {error && <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-rose-700">{error}</div>}
      <div className="space-y-6">
        {leaves.map((leave) => (
          <div key={leave._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-500">{leave.employeeId.name} · {leave.employeeId.department}</p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">{leave.leaveType}</h2>
                <p className="mt-2 text-slate-600">{new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}</p>
              </div>
              <div className="flex gap-3">
                <button onClick={() => handleApprove(leave._id)} className="rounded-2xl bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">Approve</button>
                <button onClick={() => handleReject(leave._id)} className="rounded-2xl bg-rose-600 px-4 py-2 text-white hover:bg-rose-700">Reject</button>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-700">Reason</p>
                <p className="mt-2 text-slate-900">{leave.reason}</p>
              </div>
              <label className="block rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <span className="text-sm font-medium text-slate-700">Manager Comments</span>
                <textarea
                  value={comments[leave._id] || ''}
                  onChange={(e) => setComments((prev) => ({ ...prev, [leave._id]: e.target.value }))}
                  className="mt-3 w-full resize-none rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-sky-500"
                  rows={4}
                />
              </label>
            </div>
          </div>
        ))}
        {leaves.length === 0 && <p className="rounded-3xl border border-slate-200 bg-slate-50 p-8 text-slate-600">No pending requests at the moment.</p>}
      </div>
    </div>
  );
}
