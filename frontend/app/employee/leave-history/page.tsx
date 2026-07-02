'use client';

import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLeaves } from '../../../redux/leaveSlice';
import type { RootState, AppDispatch } from '../../../redux/store';
import { useRouter } from 'next/navigation';

export default function LeaveHistoryPage() {
  const dispatch = useDispatch<AppDispatch>();
  const leaveState = useSelector((state: RootState) => state.leave);
  const auth = useSelector((state: RootState) => state.auth);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const router = useRouter();

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    dispatch(fetchLeaves());
  }, [auth.token, dispatch, router]);

  const filteredLeaves = useMemo(() => {
    return leaveState.items.filter((item) => {
      const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchesSearch = item.leaveType.toLowerCase().includes(query.toLowerCase()) || item.reason.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [leaveState.items, query, statusFilter]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Leave History</p>
            <h1 className="mt-3 text-3xl font-semibold">Your leave requests</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search requests"
              className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500"
            />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500">
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-4 py-4">Leave Type</th>
                <th className="px-4 py-4">Dates</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Reason</th>
                <th className="px-4 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredLeaves.map((item) => (
                <tr key={item._id}>
                  <td className="px-4 py-4">{item.leaveType}</td>
                  <td className="px-4 py-4">{new Date(item.startDate).toLocaleDateString()} - {new Date(item.endDate).toLocaleDateString()}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : item.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{item.reason}</td>
                  <td className="px-4 py-4">
                    <button onClick={() => router.push(`/employee/leave-details/${item._id}`)} className="rounded-2xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800">
                      View
                    </button>
                  </td>
                </tr>
              ))}
              {filteredLeaves.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                    No leave requests match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
