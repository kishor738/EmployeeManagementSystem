'use client';

import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser } from '../../../redux/authSlice';
import { fetchEmployees, fetchEmployeeHistory, clearSelectedHistory } from '../../../redux/employeeSlice';
import type { AppDispatch, RootState } from '../../../redux/store';
import { useRouter } from 'next/navigation';

export default function EmployeeHistoryPage() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
  const employeeState = useSelector((state: RootState) => state.employee);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    if (!auth.token) {
      router.push('/auth/login');
      return;
    }
    if (!auth.user.id) {
      dispatch(fetchCurrentUser());
    }
    dispatch(fetchEmployees());
    return () => {
      dispatch(clearSelectedHistory());
    };
  }, [auth.token, auth.user.id, dispatch, router]);

  useEffect(() => {
    if (selectedEmployeeId) {
      dispatch(fetchEmployeeHistory(selectedEmployeeId));
    }
  }, [dispatch, selectedEmployeeId]);

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Employee Leave History</p>
            <h1 className="mt-3 text-3xl font-semibold">Search employee leave records</h1>
          </div>
          <button onClick={() => router.push('/manager/dashboard')} className="rounded-2xl bg-slate-900 px-5 py-3 text-white hover:bg-slate-800">
            Dashboard
          </button>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Select Employee</span>
          <select value={selectedEmployeeId} onChange={(e) => setSelectedEmployeeId(e.target.value)} className="mt-3 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 outline-none focus:border-sky-500">
            <option value="">Choose an employee</option>
            {employeeState.employees.map((employee) => (
              <option key={employee.id} value={employee.id}>
                {employee.name} — {employee.department}
              </option>
            ))}
          </select>
        </label>
      </div>

      {selectedEmployeeId && (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Leave History</h2>
          <div className="mt-6 space-y-4">
            {employeeState.selectedHistory.length > 0 ? (
              employeeState.selectedHistory.map((leave: any) => (
                <div key={leave._id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
                    <div>
                      <p className="font-semibold text-slate-900">{leave.leaveType}</p>
                      <p className="text-sm text-slate-600">{new Date(leave.startDate).toLocaleDateString()} - {new Date(leave.endDate).toLocaleDateString()}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${leave.status === 'approved' ? 'bg-emerald-100 text-emerald-700' : leave.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                      {leave.status}
                    </span>
                  </div>
                  <p className="mt-3 text-slate-700">{leave.reason}</p>
                  {leave.managerComments && <p className="mt-3 text-sm text-slate-500">Manager Comment: {leave.managerComments}</p>}
                </div>
              ))
            ) : (
              <p className="text-slate-600">No leave records found for this employee.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
