
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend 
} from 'recharts';
import { Users, GraduationCap, Activity, Calendar, AlertTriangle } from 'lucide-react';
import { Student } from '../types';

interface DashboardProps {
  students: Student[];
}

const Dashboard: React.FC<DashboardProps> = ({ students }) => {
  if (students.length === 0) {
    return (
      <div className="h-[60vh] flex flex-col items-center justify-center text-center p-8 bg-white rounded-3xl border border-dashed border-slate-200">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
          <Users className="w-10 h-10 text-slate-300" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 mb-2">No Student Records</h2>
        <p className="text-slate-500 max-w-xs">Start by adding students in the Students tab to see advanced analytics and dashboard summaries.</p>
      </div>
    );
  }

  const genderData = [
    { name: 'Male', value: students.filter(s => s.gender === 'Male').length },
    { name: 'Female', value: students.filter(s => s.gender === 'Female').length },
    { name: 'Other', value: students.filter(s => s.gender === 'Other').length },
  ].filter(d => d.value > 0);

  const ageGroups = students.reduce((acc: any, student) => {
    const age = student.age;
    acc[age] = (acc[age] || 0) + 1;
    return acc;
  }, {});

  const ageData = Object.keys(ageGroups).map(age => ({
    age: `Age ${age}`,
    count: ageGroups[age]
  })).sort((a, b) => parseInt(a.age.split(' ')[1]) - parseInt(b.age.split(' ')[1]));

  const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b'];

  const avgAttendance = Math.round(students.reduce((a, b) => a + b.academicRecord.attendance, 0) / students.length);
  const atRiskCount = students.filter(s => s.academicRecord.attendance < 80).length;

  const stats = [
    { label: 'Total Students', value: students.length, icon: Users, color: 'bg-blue-500' },
    { label: 'Avg Attendance', value: `${avgAttendance}%`, icon: Calendar, color: 'bg-emerald-500' },
    { label: 'Cochlear Implants', value: students.filter(s => s.medicalInfo.diagnosis.toLowerCase().includes('implant')).length, icon: Activity, color: 'bg-red-500' },
    { label: 'Attendance Alert', value: atRiskCount, icon: AlertTriangle, color: atRiskCount > 0 ? 'bg-orange-500' : 'bg-slate-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-2.5 rounded-xl text-white`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gender Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-500" /> Gender Diversity
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="40%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle"/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Age Distribution */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-red-500" /> Demographic Clusters
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="age" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} barSize={45} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
