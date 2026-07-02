'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser, logout } from '../../../redux/authSlice';
import type { AppDispatch, RootState } from '../../../redux/store';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const dispatch = useDispatch<AppDispatch>();
  const auth = useSelector((state: RootState) => state.auth);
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

  const handleLogout = () => {
    dispatch(logout());
    router.push('/auth/login');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Your Account</p>
            <h1 className="mt-3 text-3xl font-semibold">Employee Profile</h1>
            <p className="mt-2 text-slate-600">Manage your account details and preferences.</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-2xl bg-red-600 px-5 py-3 text-white hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Avatar and Basic Info */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-6 mb-8">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-sky-600 text-white text-4xl font-semibold">
            {auth.user.name?.charAt(0).toUpperCase() || 'E'}
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">{auth.user.name || 'Employee'}</h2>
            <p className="text-slate-600 mt-1">{auth.user.email || 'No email'}</p>
            <span className="inline-flex items-center mt-3 rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
              {auth.user.role === 'manager' ? 'Manager' : 'Employee'}
            </span>
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-600">Full Name</p>
              <p className="mt-2 text-lg font-medium text-slate-900">{auth.user.name || 'Not Available'}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-600">Email Address</p>
              <p className="mt-2 text-lg font-medium text-slate-900 break-all">{auth.user.email || 'Not Available'}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-600">Department</p>
              <p className="mt-2 text-lg font-medium text-slate-900">{auth.user.department || 'Not Available'}</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold mb-6">Account Details</h2>
          <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-medium text-slate-600">Role</p>
              <p className="mt-2 text-lg font-medium text-slate-900 capitalize">
                {auth.user.role === 'manager' ? 'Manager' : 'Employee'}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-emerald-50 p-4">
              <p className="text-sm font-medium text-slate-600">Account Status</p>
              <p className="mt-2 text-lg font-medium text-emerald-700">Active</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-sky-50 p-4">
              <p className="text-sm font-medium text-slate-600">Authentication</p>
              <p className="mt-2 text-lg font-medium text-sky-700">JWT Verified</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Actions */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold mb-6">Security</h2>
        <div className="space-y-4">
          <button className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 transition">
            <span className="font-medium">Change Password</span>
            <p className="text-sm text-slate-500 mt-1">Update your password regularly for better security</p>
          </button>
          <button className="w-full rounded-2xl border border-slate-300 px-4 py-3 text-left text-slate-700 hover:bg-slate-50 transition">
            <span className="font-medium">Two-Factor Authentication</span>
            <p className="text-sm text-slate-500 mt-1">Add an extra layer of security to your account</p>
          </button>
        </div>
      </div>
    </div>
  );
}
