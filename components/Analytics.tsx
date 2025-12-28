
import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { Student } from '../types';

interface AnalyticsProps {
  students: Student[];
}

const Analytics: React.FC<AnalyticsProps> = ({ students }) => {
  // Mock performance data over time (Academic Progress)
  const performanceData = [
    { month: 'Sep', average: 75, attendance: 90 },
    { month: 'Oct', average: 78, attendance: 92 },
    { month: 'Nov', average: 76, attendance: 88 },
    { month: 'Dec', average: 82, attendance: 85 },
    { month: 'Jan', average: 85, attendance: 95 },
  ];

  // Hearing level data (averaged for analytics)
  const hearingLossData = students.map(s => ({
    name: s.name.split(' ')[0],
    avgLoss: (s.medicalInfo.hearingLevelLeft + s.medicalInfo.hearingLevelRight) / 2
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trends */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900">Academic Progress Trends</h3>
            <p className="text-sm text-slate-500">Average grades and attendance over current semester</p>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Area type="monotone" dataKey="average" stroke="#ef4444" fillOpacity={1} fill="url(#colorAvg)" strokeWidth={3} />
                <Area type="monotone" dataKey="attendance" stroke="#3b82f6" fill="transparent" strokeWidth={3} strokeDasharray="5 5" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex gap-4 text-xs font-bold uppercase tracking-wider">
            <div className="flex items-center gap-1.5 text-red-500">
               <div className="w-2 h-2 rounded-full bg-red-500" /> Avg Grades
            </div>
            <div className="flex items-center gap-1.5 text-blue-500">
               <div className="w-2 h-2 rounded-full bg-blue-500" /> Attendance
            </div>
          </div>
        </div>

        {/* Severity of Loss distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900">Hearing Impairment Severity</h3>
            <p className="text-sm text-slate-500">Average Decibel (dB) loss per student</p>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hearingLossData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 10}} domain={[0, 120]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line type="step" dataKey="avgLoss" stroke="#10b981" strokeWidth={3} dot={{ r: 6, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-emerald-50 rounded-xl border border-emerald-100">
            <p className="text-xs text-emerald-800 leading-relaxed font-medium">
              * Note: Severity levels above 70dB are classified as severe hearing loss. These students may require intensive sign language support or surgical interventions.
            </p>
          </div>
        </div>
      </div>
      
      {/* Detailed Insights Table */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
         <h3 className="text-lg font-bold text-slate-900 mb-4">In-Depth Progress Metrics</h3>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
               <thead className="text-slate-400 font-bold border-b border-slate-50">
                  <tr>
                    <th className="py-3 px-2">Student</th>
                    <th className="py-3 px-2">Hearing Health</th>
                    <th className="py-3 px-2">Performance Index</th>
                    <th className="py-3 px-2">Retention Rate</th>
                    <th className="py-3 px-2 text-right">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-slate-50">
                  {students.map(s => (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="py-4 px-2 font-bold">{s.name}</td>
                      <td className="py-4 px-2">
                        <div className="flex items-center gap-1 text-red-500 font-bold">
                          {((s.medicalInfo.hearingLevelLeft + s.medicalInfo.hearingLevelRight)/2).toFixed(1)} <span className="text-[10px]">dB</span>
                        </div>
                      </td>
                      <td className="py-4 px-2">
                        <div className="w-full max-w-[100px] h-2 bg-slate-100 rounded-full">
                           <div className="h-full bg-blue-500 rounded-full" style={{ width: `${s.academicRecord.attendance}%` }} />
                        </div>
                      </td>
                      <td className="py-4 px-2 text-slate-500 font-medium">High</td>
                      <td className="py-4 px-2 text-right">
                        <span className="px-2 py-1 rounded-md bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase">On Track</span>
                      </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default Analytics;
