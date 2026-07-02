'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createLeave } from '../../../redux/leaveSlice';
import { fetchCurrentUser } from '../../../redux/authSlice';
import type { AppDispatch, RootState } from '../../../redux/store';
import { useRouter } from 'next/navigation';

const leaveTypes = ['Casual', 'Sick', 'Paid', 'Emergency'];

export default function ApplyLeavePage() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
  const [leaveType, setLeaveType] = useState('Casual');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    if (!auth.user.id) {
      dispatch(fetchCurrentUser());
    }
  }, [auth.token, auth.user.id, dispatch, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!startDate || !endDate || !reason) {
      setMessage('Please complete all required fields.');
      return;
    }
    if (new Date(endDate) < new Date(startDate)) {
      setMessage('End date must be on or after start date.');
      return;
    }
    if (reason.length > 500) {
      setMessage('Reason cannot exceed 500 characters.');
      return;
    }

    const result = await dispatch(createLeave({ leaveType, startDate, endDate, reason }));
    if ((result as any).error) {
      setMessage((result as any).payload || 'Unable to submit leave request.');
      return;
    }
    setMessage('Leave request submitted successfully.');
    setLeaveType('Casual');
    setStartDate('');
    setEndDate('');
    setReason('');
    router.push('/employee/leave-history');
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Apply Leave</p>
            <h1 className="mt-3 text-3xl font-semibold">Submit a new leave request</h1>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        {message ? <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}
        <div className="grid gap-6 md:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Leave Type</span>
            <select value={leaveType} onChange={(e) => setLeaveType(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500">
              {leaveTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Start Date</span>
            <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500" required />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-700">End Date</span>
            <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500" required />
          </label>
          <label className="block md:col-span-2">
            <span className="text-sm font-medium text-slate-700">Reason</span>
            <textarea value={reason} onChange={(e) => setReason(e.target.value)} className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-4 outline-none focus:border-sky-500" rows={5} maxLength={500} placeholder="Explain why you need this leave." required />
          </label>
        </div>
        <div className="flex justify-end">
          <button type="submit" className="rounded-2xl bg-sky-600 px-6 py-3 text-white transition hover:bg-sky-700">
            Submit Request
          </button>
        </div>
      </form>
    </div>
  );
}
