
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BarChart3, 
  Stethoscope, 
  Settings, 
  LogOut, 
  Bell, 
  Menu, 
  X,
  Heart,
  ShieldCheck
} from 'lucide-react';
import { UserRole, ViewMode, Student, AppUser, Notification as AppNotification, MedicalReport } from './types';
import Dashboard from './components/Dashboard';
import StudentsList from './components/StudentsList';
import Analytics from './components/Analytics';
import MedicalAI from './components/MedicalAI';
import Login from './components/Login';
import UserManagement from './components/UserManagement';

const INITIAL_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Ahmed Hassan',
    age: 10,
    gender: 'Male',
    medicalInfo: {
      diagnosis: 'Severe Bilateral Sensorineural Hearing Loss',
      doctorName: 'Dr. Sarah Smith',
      reportDate: '2024-01-15',
      treatmentPlan: 'Cochlear implant maintenance and speech therapy',
      hearingLevelLeft: 85,
      hearingLevelRight: 90
    },
    medicalHistory: [
      {
        id: 'h1',
        diagnosis: 'Initial Assessment: Severe Hearing Loss',
        doctorName: 'Dr. Sarah Smith',
        reportDate: '2023-09-05',
        treatmentPlan: 'Begin sign language training',
        hearingLevelLeft: 80,
        hearingLevelRight: 82
      }
    ],
    academicRecord: {
      grade: '4th Grade',
      attendance: 95,
      progressNotes: 'Showing great improvement in sign language vocabulary.'
    },
    enrollmentDate: '2023-09-01'
  },
  {
    id: '2',
    name: 'Layla Mahmoud',
    age: 8,
    gender: 'Female',
    medicalInfo: {
      diagnosis: 'Moderate Conductive Hearing Loss',
      doctorName: 'Dr. James Wilson',
      reportDate: '2023-11-20',
      treatmentPlan: 'Hearing aid amplification and FM system usage',
      hearingLevelLeft: 55,
      hearingLevelRight: 60
    },
    medicalHistory: [],
    academicRecord: {
      grade: '2nd Grade',
      attendance: 75,
      progressNotes: 'Needs support with phonemic awareness.'
    },
    enrollmentDate: '2023-09-01'
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.DASHBOARD);
  const [students, setStudents] = useState<Student[]>(() => {
    const saved = localStorage.getItem('heartcare_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('heartcare_students', JSON.stringify(students));
  }, [students]);

  const addNotification = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const newNote: AppNotification = {
      id: Math.random().toString(36).substr(2, 9),
      message,
      type,
      timestamp: Date.now()
    };
    setNotifications(prev => [newNote, ...prev].slice(0, 5));
  }, []);

  const handleLogin = (username: string, role: UserRole) => {
    setUser({ 
      id: '1', 
      username, 
      role, 
      email: `${username.toLowerCase()}@heartcare.edu`, 
      lastActive: new Date().toISOString() 
    });
    addNotification(`Welcome back, ${username}!`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setViewMode(ViewMode.DASHBOARD);
    addNotification('Logged out successfully', 'info');
  };

  const handleAddStudent = (student: Student) => {
    setStudents(prev => [...prev, student]);
    addNotification(`Student ${student.name} added successfully`, 'success');
  };

  const handleUpdateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
    addNotification(`Profile for ${updatedStudent.name} updated`, 'success');
  };

  const handleDeleteStudent = (id: string) => {
    const student = students.find(s => s.id === id);
    if (window.confirm(`Are you sure you want to remove ${student?.name}?`)) {
      setStudents(prev => prev.filter(s => s.id !== id));
      addNotification('Student record removed', 'info');
    }
  };

  const handleMedicalHistoryUpdate = (id: string, newReport: MedicalReport) => {
    setStudents(prev => prev.map(s => {
      if (s.id === id) {
        return {
          ...s,
          medicalInfo: {
            diagnosis: newReport.diagnosis,
            doctorName: newReport.doctorName,
            reportDate: newReport.reportDate,
            treatmentPlan: newReport.treatmentPlan,
            hearingLevelLeft: newReport.hearingLevelLeft,
            hearingLevelRight: newReport.hearingLevelRight,
          },
          medicalHistory: [newReport, ...s.medicalHistory]
        };
      }
      return s;
    }));
    addNotification('Medical record and history updated', 'success');
  };

  const renderContent = () => {
    if (!user) return <Login onLogin={handleLogin} />;

    switch (viewMode) {
      case ViewMode.DASHBOARD:
        return <Dashboard students={students} />;
      case ViewMode.STUDENTS_LIST:
        return (
          <StudentsList 
            students={students} 
            onAdd={handleAddStudent} 
            onUpdate={handleUpdateStudent}
            onDelete={handleDeleteStudent} 
            onMedicalUpdate={handleMedicalHistoryUpdate}
            userRole={user.role} 
          />
        );
      case ViewMode.ANALYTICS:
        return <Analytics students={students} />;
      case ViewMode.MEDICAL_AI:
        return <MedicalAI onMedicalUpdate={handleMedicalHistoryUpdate} students={students} />;
      case ViewMode.USER_MANAGEMENT:
        return <UserManagement />;
      default:
        return <Dashboard students={students} />;
    }
  };

  const menuItems = [
    { mode: ViewMode.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.TEACHER] },
    { mode: ViewMode.STUDENTS_LIST, label: 'Students', icon: Users, roles: [UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT] },
    { mode: ViewMode.ANALYTICS, label: 'Analytics', icon: BarChart3, roles: [UserRole.ADMIN] },
    { mode: ViewMode.MEDICAL_AI, label: 'Medical AI', icon: Stethoscope, roles: [UserRole.ADMIN, UserRole.TEACHER] },
    { mode: ViewMode.USER_MANAGEMENT, label: 'Admin Panel', icon: ShieldCheck, roles: [UserRole.ADMIN] },
  ];

  const filteredMenuItems = useMemo(() => {
    if (!user) return [];
    return menuItems.filter(item => item.roles.includes(user.role));
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {user && (
        <>
          {/* Mobile Header */}
          <div className="md:hidden bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-2">
              <div className="bg-red-500 p-1.5 rounded-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg text-slate-800 tracking-tight">HeartCare</span>
            </div>
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-600">
              {isSidebarOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Sidebar */}
          <aside className={`
            fixed inset-0 z-40 bg-slate-900 text-white w-64 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <div className="h-full flex flex-col p-4">
              <div className="hidden md:flex items-center gap-3 mb-10 px-2">
                <div className="bg-red-500 p-2 rounded-xl">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="font-bold text-xl tracking-tight">HeartCare</span>
              </div>

              <nav className="flex-1 space-y-1">
                {filteredMenuItems.map(item => (
                  <button
                    key={item.mode}
                    onClick={() => {
                      setViewMode(item.mode);
                      setIsSidebarOpen(false);
                    }}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                      ${viewMode === item.mode 
                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' 
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                    `}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-auto pt-6 border-t border-slate-800">
                <div className="flex items-center gap-3 px-2 mb-6">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-red-400 border border-slate-700">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-semibold truncate">{user.username}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">{user.role}</p>
                  </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Sign Out</span>
                </button>
              </div>
            </div>
          </aside>
        </>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {user && (
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {filteredMenuItems.find(m => m.mode === viewMode)?.label}
                </h1>
                <p className="text-slate-500 text-sm mt-1">Special Education Management System</p>
              </div>
              <div className="flex items-center gap-4">
                <button className="relative p-2 text-slate-500 hover:bg-white hover:shadow-sm rounded-lg transition-all">
                  <Bell className="w-5 h-5" />
                  {notifications.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
                  )}
                </button>
              </div>
            </div>
          )}
          {renderContent()}
        </div>

        {/* Notifications Toast */}
        <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
          {notifications.map(note => (
            <div 
              key={note.id}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl border animate-slide-in-right max-w-sm
                ${note.type === 'success' ? 'bg-emerald-50 border-emerald-100 text-emerald-800' : 
                  note.type === 'error' ? 'bg-red-50 border-red-100 text-red-800' : 
                  'bg-blue-50 border-blue-100 text-blue-800'}
              `}
            >
              <div className={`w-2 h-2 rounded-full ${note.type === 'success' ? 'bg-emerald-500' : note.type === 'error' ? 'bg-red-500' : 'bg-blue-500'}`} />
              <p className="text-sm font-medium">{note.message}</p>
            </div>
          ))}
        </div>
      </main>

      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
