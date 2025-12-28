
import React from 'react';
import { Shield, Mail, Clock, MoreVertical, Search, UserPlus } from 'lucide-react';
import { UserRole, AppUser } from '../types';

const MOCK_USERS: AppUser[] = [
  { id: '1', username: 'admin_user', email: 'admin@heartcare.edu', role: UserRole.ADMIN, lastActive: '2024-05-20T10:00:00Z' },
  { id: '2', username: 'sarah_smith', email: 'ssmith@heartcare.edu', role: UserRole.TEACHER, lastActive: '2024-05-19T14:30:00Z' },
  { id: '3', username: 'james_wilson', email: 'jwilson@heartcare.edu', role: UserRole.TEACHER, lastActive: '2024-05-20T08:15:00Z' },
];

const UserManagement: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search team members..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-red-500/20"
          />
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
          <UserPlus className="w-4 h-4" />
          Invite Member
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-widest font-bold">
            <tr>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Last Activity</th>
              <th className="px-6 py-4 text-right">Settings</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {MOCK_USERS.map(user => (
              <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{user.username}</p>
                      <div className="flex items-center gap-1.5 text-slate-400">
                        <Mail className="w-3 h-3" />
                        <span className="text-[10px]">{user.email}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Shield className={`w-3.5 h-3.5 ${user.role === UserRole.ADMIN ? 'text-red-500' : 'text-blue-500'}`} />
                    <span className="text-xs font-bold text-slate-700">{user.role}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-black uppercase">Active</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-3 h-3" />
                    <span className="text-xs">{new Date(user.lastActive).toLocaleDateString()}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-slate-300 hover:text-slate-600">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-red-500 p-6 rounded-3xl text-white relative overflow-hidden">
          <Shield className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10" />
          <h4 className="font-black text-xl mb-1">System Security</h4>
          <p className="text-red-100 text-xs font-medium">Configure global access tokens and encryption layers for medical data.</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
           <h4 className="font-bold text-slate-800 mb-2">Audit Logs</h4>
           <p className="text-slate-500 text-xs">View detailed logs of all student profile modifications and medical analysis requests.</p>
           <button className="mt-4 text-xs font-black text-red-500 uppercase tracking-widest border-b-2 border-red-500/20">Open Logs</button>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
           <h4 className="font-bold text-slate-800 mb-2">Role Permissions</h4>
           <p className="text-slate-500 text-xs">Customize what data fields teachers and student guardians can visualize.</p>
           <button className="mt-4 text-xs font-black text-blue-500 uppercase tracking-widest border-b-2 border-blue-500/20">Edit Roles</button>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
