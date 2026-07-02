'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { loadLeaveById, clearSelected } from '../../../../redux/leaveSlice';
import type { AppDispatch, RootState } from '../../../../redux/store';
import { fetchCurrentUser } from '../../../../redux/authSlice';

export default function LeaveDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const leaveState = useSelector((state: RootState) => state.leave);
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    if (!auth.user.id) {
      dispatch(fetchCurrentUser());
    }
    if (typeof id === 'string') {
      dispatch(loadLeaveById(id));
    }
    return () => {
      dispatch(clearSelected());
    };
  }, [auth.token, auth.user.id, dispatch, id, router]);

  const leave = leaveState.selected;

  if (!leave) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-slate-600">Loading leave details…</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Leave Details</p>
            <h1 className="mt-3 text-3xl font-semibold">{leave.leaveType}</h1>
          </div>
          <button onClick={() => router.back()} className="rounded-2xl bg-slate-900 px-4 py-2 text-white hover:bg-slate-800">
            Back
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-medium text-slate-700">Request Period</p>
            <p className="mt-4 text-slate-900">{new Date(leave.startDate).toLocaleDateString()} to {new Date(leave.endDate).toLocaleDateString()}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-medium text-slate-700">Status</p>
            <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${leave.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : leave.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
              {leave.status}
            </span>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6">
          <p className="font-medium text-slate-700">Reason</p>
          <p className="mt-4 text-slate-900">{leave.reason}</p>
        </div>

        {leave.managerComments && (
          <div className="mt-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <p className="font-medium text-slate-700">Manager Comments</p>
            <p className="mt-4 text-slate-900">{leave.managerComments}</p>
          </div>
        )}
      </div>
    </div>
  );
}
