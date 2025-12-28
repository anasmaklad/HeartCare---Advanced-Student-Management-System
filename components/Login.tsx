
import React, { useState } from 'react';
import { UserRole } from '../types';
import { Heart, ShieldCheck, School, GraduationCap, ArrowRight, Eye, EyeOff, Lock, AlertCircle } from 'lucide-react';

interface LoginProps {
  onLogin: (username: string, role: UserRole) => void;
}

const MOCK_CREDENTIALS: Record<UserRole, { user: string; pass: string }> = {
  [UserRole.ADMIN]: { user: 'admin', pass: 'admin123' },
  [UserRole.TEACHER]: { user: 'teacher', pass: 'teacher123' },
  [UserRole.STUDENT]: { user: 'student', pass: 'student123' },
};

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const creds = MOCK_CREDENTIALS[role];
    
    if (username === creds.user && password === creds.pass) {
      onLogin(username, role);
    } else {
      setError(`Invalid credentials for ${role} access. Please check your username and password.`);
    }
  };

  const roleOptions = [
    { type: UserRole.ADMIN, icon: ShieldCheck, desc: 'Full system management and analytics access.' },
    { type: UserRole.TEACHER, icon: School, desc: 'Student monitoring and report management.' },
    { type: UserRole.STUDENT, icon: GraduationCap, desc: 'View own progress and medical status.' },
  ];

  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        {/* Left Branding Panel */}
        <div className="md:w-5/12 bg-red-500 p-12 text-white flex flex-col relative overflow-hidden">
          <Heart className="absolute -right-16 -top-16 w-64 h-64 text-red-400/30" />
          
          <div className="relative z-10">
            <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-8">
              <Heart className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-black mb-6 leading-tight">Empowering Special Education.</h1>
            <p className="text-red-100 font-medium leading-relaxed">
              HeartCare provides an intelligent ecosystem for tracking student health and academic progress in inclusive environments.
            </p>
          </div>

          <div className="mt-auto relative z-10">
            <div className="flex -space-x-3 mb-4">
              {[1,2,3,4].map(i => (
                <img key={i} src={`https://picsum.photos/seed/${i+10}/100`} className="w-10 h-10 rounded-full border-2 border-red-500" alt="user" />
              ))}
            </div>
            <p className="text-sm font-bold text-red-200 uppercase tracking-widest">Graduation Project 2024</p>
          </div>
        </div>

        {/* Right Auth Panel */}
        <div className="md:w-7/12 p-12 bg-white flex flex-col justify-center">
          <div className="max-w-md mx-auto w-full">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Login Portal</h2>
              <p className="text-slate-500 text-sm">Select your role and enter credentials to continue</p>
              <div className="mt-2 flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                <span>Try: admin/admin123</span>
                <span>teacher/teacher123</span>
              </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              {error && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-600 animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <p className="text-xs font-semibold leading-relaxed">{error}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {roleOptions.map(opt => (
                  <label 
                    key={opt.type}
                    className={`
                      flex items-start gap-3 p-3 rounded-2xl border-2 cursor-pointer transition-all duration-300
                      ${role === opt.type 
                        ? 'border-red-500 bg-red-50/30 shadow-sm' 
                        : 'border-slate-100 bg-white hover:border-slate-200'}
                    `}
                  >
                    <input 
                      type="radio" 
                      name="role" 
                      className="hidden" 
                      checked={role === opt.type}
                      onChange={() => {
                        setRole(opt.type);
                        setError(null);
                      }}
                    />
                    <div className={`
                      p-2 rounded-xl transition-colors
                      ${role === opt.type ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-400'}
                    `}>
                      <opt.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className={`text-sm font-bold ${role === opt.type ? 'text-red-600' : 'text-slate-700'}`}>{opt.type}</p>
                      <p className="text-[10px] text-slate-500 font-medium leading-none">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Username" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-12 pr-5 py-3.5 rounded-2xl border-2 border-slate-100 focus:border-red-500 outline-none transition-all font-medium text-slate-900 text-sm"
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                </div>

                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-12 py-3.5 rounded-2xl border-2 border-slate-100 focus:border-red-500 outline-none transition-all font-medium text-slate-900 text-sm"
                    required
                  />
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-slate-900 text-white py-4 mt-2 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10"
                >
                  Enter Dashboard
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
