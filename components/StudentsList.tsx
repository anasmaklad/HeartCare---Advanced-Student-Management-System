
import React, { useState } from 'react';
import { 
  Search, Plus, MoreVertical, Trash2, Edit2, ChevronRight, User, X, Info, Calendar, 
  Activity, GraduationCap, Download, History, Clock, UserCircle2, ClipboardPlus, UserCheck,
  Stethoscope, Thermometer
} from 'lucide-react';
import { Student, UserRole, MedicalReport } from '../types';

interface StudentsListProps {
  students: Student[];
  onAdd: (student: Student) => void;
  onUpdate: (student: Student) => void;
  onDelete: (id: string) => void;
  onMedicalUpdate: (id: string, info: MedicalReport) => void;
  userRole: UserRole;
}

const getHearingStatus = (left: number, right: number) => {
  const avg = (left + right) / 2;
  if (avg <= 25) return { label: 'Normal', color: 'bg-emerald-100 text-emerald-700' };
  if (avg <= 40) return { label: 'Mild', color: 'bg-green-100 text-green-700' };
  if (avg <= 55) return { label: 'Moderate', color: 'bg-yellow-100 text-yellow-700' };
  if (avg <= 70) return { label: 'Mod. Severe', color: 'bg-orange-100 text-orange-700' };
  if (avg <= 90) return { label: 'Severe', color: 'bg-red-100 text-red-700' };
  return { label: 'Profound', color: 'bg-purple-100 text-purple-700' };
};

const StudentsList: React.FC<StudentsListProps> = ({ students, onAdd, onUpdate, onDelete, onMedicalUpdate, userRole }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  const [isManualMedicalModalOpen, setIsManualMedicalModalOpen] = useState(false);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.academicRecord.grade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportData = () => {
    const dataStr = JSON.stringify(students, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = 'heartcare_students_export.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleAddSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const hLeft = parseInt(formData.get('hLeft') as string) || 0;
    const hRight = parseInt(formData.get('hRight') as string) || 0;

    const newStudent: Student = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      age: parseInt(formData.get('age') as string),
      gender: formData.get('gender') as any,
      medicalInfo: {
        diagnosis: formData.get('diagnosis') as string || 'General Assessment',
        doctorName: formData.get('doctorName') as string || 'Staff Physician',
        reportDate: formData.get('reportDate') as string || new Date().toISOString().split('T')[0],
        treatmentPlan: formData.get('treatmentPlan') as string || 'Standard observation',
        hearingLevelLeft: hLeft,
        hearingLevelRight: hRight
      },
      medicalHistory: [],
      academicRecord: {
        grade: formData.get('grade') as string,
        attendance: 100,
        progressNotes: 'Newly enrolled.'
      },
      enrollmentDate: new Date().toISOString().split('T')[0]
    };

    onAdd(newStudent);
    setIsAddModalOpen(false);
  };

  const handleManualMedicalSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!viewingStudent) return;
    
    const formData = new FormData(e.currentTarget);
    const newReport: MedicalReport = {
      id: Math.random().toString(36).substr(2, 9),
      diagnosis: formData.get('diagnosis') as string,
      doctorName: formData.get('doctorName') as string,
      reportDate: formData.get('reportDate') as string,
      treatmentPlan: formData.get('treatmentPlan') as string,
      hearingLevelLeft: parseInt(formData.get('hLeft') as string),
      hearingLevelRight: parseInt(formData.get('hRight') as string),
    };

    onMedicalUpdate(viewingStudent.id, newReport);
    setIsManualMedicalModalOpen(false);
    setViewingStudent(prev => prev ? {
      ...prev,
      medicalInfo: newReport,
      medicalHistory: [newReport, ...prev.medicalHistory]
    } : null);
  };

  const handleSubmitEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingStudent) return;
    const formData = new FormData(e.currentTarget);
    const updated: Student = {
      ...editingStudent,
      name: formData.get('name') as string,
      age: parseInt(formData.get('age') as string),
      gender: formData.get('gender') as any,
      academicRecord: {
        ...editingStudent.academicRecord,
        grade: formData.get('grade') as string,
        attendance: parseInt(formData.get('attendance') as string),
        progressNotes: formData.get('notes') as string
      },
      medicalInfo: {
        ...editingStudent.medicalInfo,
        hearingLevelLeft: parseInt(formData.get('hLeft') as string),
        hearingLevelRight: parseInt(formData.get('hRight') as string),
        diagnosis: formData.get('diagnosis') as string
      }
    };
    onUpdate(updated);
    setEditingStudent(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {/* List Header */}
      <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search students or grades..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-red-500/20 focus:bg-white transition-all text-sm outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={exportData}
            className="flex items-center justify-center gap-2 bg-slate-100 text-slate-600 px-5 py-2.5 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>
          {(userRole === UserRole.ADMIN || userRole === UserRole.TEACHER) && (
            <button 
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-red-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20"
            >
              <Plus className="w-4 h-4" />
              Add Student
            </button>
          )}
        </div>
      </div>

      {/* List Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 text-slate-500 text-xs uppercase tracking-wider font-bold">
            <tr>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">Grade</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Attendance</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredStudents.map(student => {
              const status = getHearingStatus(student.medicalInfo.hearingLevelLeft, student.medicalInfo.hearingLevelRight);
              const isAtRisk = student.academicRecord.attendance < 80;
              
              return (
                <tr 
                  key={student.id} 
                  className="hover:bg-slate-50/50 transition-colors group cursor-pointer"
                  onClick={() => setViewingStudent(student)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-white transition-colors">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{student.name}</p>
                        <p className="text-xs text-slate-500">{student.age} years • {student.gender}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold">
                      {student.academicRecord.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${status.color}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden max-w-[80px]">
                        <div 
                          className={`h-full ${isAtRisk ? 'bg-red-500' : 'bg-emerald-500'}`} 
                          style={{ width: `${student.academicRecord.attendance}%` }}
                        />
                      </div>
                      <span className={`text-xs font-bold ${isAtRisk ? 'text-red-600' : 'text-slate-700'}`}>
                        {student.academicRecord.attendance}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      {(userRole === UserRole.ADMIN || userRole === UserRole.TEACHER) && (
                        <button 
                          onClick={() => setEditingStudent(student)}
                          className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                      )}
                      {(userRole === UserRole.ADMIN) && (
                        <button 
                          onClick={() => onDelete(student.id)}
                          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                      <button className="p-2 text-slate-400 hover:text-slate-900 transition-all">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Edit Modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] w-full max-w-2xl p-8 shadow-2xl overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Edit Student Profile</h2>
              <button onClick={() => setEditingStudent(null)} className="p-2 hover:bg-slate-100 rounded-full transition-colors"><X/></button>
            </div>
            <form onSubmit={handleSubmitEdit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                  <input name="name" defaultValue={editingStudent.name} required className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-red-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Age</label>
                  <input name="age" type="number" defaultValue={editingStudent.age} required className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-red-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Gender</label>
                  <select name="gender" defaultValue={editingStudent.gender} className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 outline-none bg-white">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Grade</label>
                  <input name="grade" defaultValue={editingStudent.academicRecord.grade} required className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-red-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Attendance %</label>
                  <input name="attendance" type="number" defaultValue={editingStudent.academicRecord.attendance} className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 focus:border-red-500 outline-none" />
                </div>
              </div>
              
              <div className="p-6 bg-slate-50 rounded-2xl space-y-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2"><Activity className="w-4 h-4 text-red-500"/> Medical Data</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Left Ear (dB)</label>
                    <input name="hLeft" type="number" defaultValue={editingStudent.medicalInfo.hearingLevelLeft} className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Right Ear (dB)</label>
                    <input name="hRight" type="number" defaultValue={editingStudent.medicalInfo.hearingLevelRight} className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 outline-none" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Diagnosis</label>
                  <textarea name="diagnosis" defaultValue={editingStudent.medicalInfo.diagnosis} className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 outline-none h-20" />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setEditingStudent(null)} className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors">Discard</button>
                <button type="submit" className="flex-1 py-4 bg-red-500 text-white font-bold rounded-2xl hover:bg-red-600 shadow-xl shadow-red-500/20 transition-all">Update Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail View Modal */}
      {viewingStudent && (
        <div className="fixed inset-0 z-[60] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col md:flex-row min-h-[600px]">
            <div className="md:w-1/4 bg-slate-50 p-8 flex flex-col items-center border-r border-slate-100">
               <div className="w-24 h-24 rounded-3xl bg-white shadow-lg flex items-center justify-center text-slate-400 mb-6">
                 <User className="w-12 h-12" />
               </div>
               <h2 className="text-xl font-black text-slate-900 text-center mb-1">{viewingStudent.name}</h2>
               <p className="text-slate-500 font-medium mb-6 text-sm">{viewingStudent.academicRecord.grade}</p>
               
               <div className="w-full space-y-3 mb-8">
                 <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                   <div className="flex items-center gap-2 text-slate-500"><Calendar className="w-4 h-4"/> <span className="text-xs font-bold">Age</span></div>
                   <span className="text-xs font-bold text-slate-900">{viewingStudent.age}</span>
                 </div>
                 <div className="flex items-center justify-between p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                   <div className="flex items-center gap-2 text-slate-500"><Info className="w-4 h-4"/> <span className="text-xs font-bold">Gender</span></div>
                   <span className="text-xs font-bold text-slate-900">{viewingStudent.gender}</span>
                 </div>
               </div>

               {(userRole === UserRole.ADMIN || userRole === UserRole.TEACHER) && (
                 <button 
                  onClick={() => setIsManualMedicalModalOpen(true)}
                  className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-bold text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 mb-3 border border-red-100 hover:bg-red-100 transition-colors"
                >
                  <ClipboardPlus className="w-3.5 h-3.5" />
                  Update Medical Status
                </button>
               )}
               
               <button onClick={() => setViewingStudent(null)} className="mt-auto w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-xs uppercase tracking-wider">Close Profile</button>
            </div>
            
            <div className="flex-1 p-10 overflow-y-auto max-h-[85vh]">
               <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-50">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <Activity className="w-4 h-4 text-red-500" /> Medical & History
                  </h3>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  {/* Left Column: Current Status */}
                  <div className="space-y-8">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-red-50 rounded-2xl border border-red-100 text-center relative overflow-hidden">
                        <p className="text-[10px] font-black text-red-400 uppercase mb-1">Left Ear</p>
                        <p className="text-3xl font-black text-red-600">{viewingStudent.medicalInfo.hearingLevelLeft}<span className="text-xs ml-1 opacity-50">dB</span></p>
                      </div>
                      <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100 text-center relative overflow-hidden">
                        <p className="text-[10px] font-black text-blue-400 uppercase mb-1">Right Ear</p>
                        <p className="text-3xl font-black text-blue-600">{viewingStudent.medicalInfo.hearingLevelRight}<span className="text-xs ml-1 opacity-50">dB</span></p>
                      </div>
                    </div>

                    <div className="space-y-4">
                       <div className="bg-slate-50 p-5 rounded-2xl">
                          <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Latest Diagnosis</h4>
                          <p className="text-sm text-slate-800 font-semibold leading-relaxed">{viewingStudent.medicalInfo.diagnosis}</p>
                       </div>
                       <div className="bg-slate-50 p-5 rounded-2xl">
                          <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Treatment Strategy</h4>
                          <p className="text-sm text-slate-700 leading-relaxed italic">{viewingStudent.medicalInfo.treatmentPlan}</p>
                       </div>
                    </div>
                  </div>

                  {/* Right Column: Timeline */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase mb-4 flex items-center gap-2">
                      <History className="w-3.5 h-3.5" /> Medical History Timeline
                    </h4>
                    <div className="space-y-6 relative before:absolute before:inset-0 before:left-[11px] before:w-0.5 before:bg-slate-100">
                      {[viewingStudent.medicalInfo, ...(viewingStudent.medicalHistory || [])].map((report, idx) => (
                        <div key={idx} className="relative pl-8 group">
                          <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-white border-4 border-slate-100 group-first:border-red-100 group-first:bg-red-50 flex items-center justify-center">
                            <Clock className={`w-2.5 h-2.5 ${idx === 0 ? 'text-red-500' : 'text-slate-300'}`} />
                          </div>
                          <div className={`p-4 rounded-2xl border transition-all ${idx === 0 ? 'bg-white border-slate-200 shadow-sm' : 'bg-transparent border-transparent opacity-60'}`}>
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-xs font-bold text-slate-900">{report.reportDate}</span>
                              <span className="text-[10px] text-slate-400 font-medium">Dr. {report.doctorName}</span>
                            </div>
                            <p className="text-xs text-slate-600 line-clamp-2">{report.diagnosis}</p>
                            <div className="mt-2 flex gap-2">
                               <span className="text-[10px] font-bold text-slate-400 px-1.5 py-0.5 bg-slate-50 rounded">L: {report.hearingLevelLeft}dB</span>
                               <span className="text-[10px] font-bold text-slate-400 px-1.5 py-0.5 bg-slate-50 rounded">R: {report.hearingLevelRight}dB</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
               </div>
               
               <div className="mt-12 pt-8 border-t border-slate-50">
                 <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                   <GraduationCap className="w-4 h-4 text-blue-500" /> Academic Performance
                 </h3>
                 <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 flex flex-col md:flex-row gap-10">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-bold text-slate-600">Attendance (Semester Average)</span>
                        <span className="text-lg font-black text-slate-900">{viewingStudent.academicRecord.attendance}%</span>
                      </div>
                      <div className="w-full h-4 bg-slate-200 rounded-full overflow-hidden">
                         <div className="h-full bg-emerald-500 rounded-full transition-all duration-500" style={{ width: `${viewingStudent.academicRecord.attendance}%` }} />
                      </div>
                    </div>
                    <div className="md:w-1/2">
                       <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Teacher Assessment</p>
                       <p className="text-sm text-slate-600 leading-relaxed bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                         {viewingStudent.academicRecord.progressNotes || 'No specific progress comments have been recorded for the current observation period.'}
                       </p>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl p-8 shadow-2xl relative overflow-y-auto max-h-[95vh]">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500"></div>
            
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-black text-slate-900">New Admission</h2>
                <p className="text-slate-500 text-sm mt-1">Complete admission file including initial medical data.</p>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)} 
                className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-900"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-8">
              {/* Section: Basic Information */}
              <div className="space-y-4">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <UserCircle2 className="w-4 h-4 text-red-500" /> Identity & Academic Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Full Legal Name</label>
                    <input name="name" required placeholder="Full Name" className="w-full px-5 py-3.5 rounded-2xl border-2 border-slate-100 focus:border-red-500 outline-none transition-all font-medium" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Age</label>
                    <input name="age" type="number" required placeholder="Age" className="w-full px-5 py-3.5 rounded-2xl border-2 border-slate-100 focus:border-red-500 outline-none transition-all font-medium" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Gender</label>
                    <select name="gender" className="w-full px-5 py-3.5 rounded-2xl border-2 border-slate-100 outline-none font-medium bg-white">
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Assigned Grade</label>
                    <input name="grade" required placeholder="e.g. 4th Grade" className="w-full px-5 py-3.5 rounded-2xl border-2 border-slate-100 focus:border-red-500 outline-none transition-all font-medium" />
                  </div>
                </div>
              </div>

              {/* Section: Initial Medical Data */}
              <div className="space-y-4 p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Stethoscope className="w-4 h-4 text-blue-500" /> Initial Medical Screening
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Screening Date</label>
                    <input name="reportDate" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-all font-medium bg-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Screening Doctor</label>
                    <input name="doctorName" required placeholder="Dr. Name" className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-all font-medium bg-white" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                   <div className="p-3 bg-red-50 rounded-2xl border border-red-100">
                      <label className="block text-[9px] font-black text-red-400 uppercase mb-1">Left Ear (dB)</label>
                      <input name="hLeft" type="number" required placeholder="dB" className="w-full px-3 py-2 rounded-lg border border-red-200 focus:ring-2 focus:ring-red-500/20 outline-none" />
                   </div>
                   <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100">
                      <label className="block text-[9px] font-black text-blue-400 uppercase mb-1">Right Ear (dB)</label>
                      <input name="hRight" type="number" required placeholder="dB" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-500/20 outline-none" />
                   </div>
                </div>

                <div>
                   <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Diagnosis Summary</label>
                   <textarea name="diagnosis" required placeholder="Initial medical findings..." className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-all font-medium bg-white h-20 resize-none" />
                </div>
                <div>
                   <label className="block text-[10px] font-bold text-slate-500 mb-1.5 ml-1">Recommended Treatment Plan</label>
                   <textarea name="treatmentPlan" required placeholder="Steps for therapy or device support..." className="w-full px-5 py-3 rounded-xl border border-slate-200 outline-none focus:border-blue-500 transition-all font-medium bg-white h-20 resize-none" />
                </div>
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)} 
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors uppercase tracking-widest text-[10px]"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-4 bg-slate-900 text-white font-black rounded-2xl hover:bg-slate-800 shadow-2xl shadow-slate-900/20 transition-all uppercase tracking-widest text-[10px] flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Confirm Admission
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual Medical Status Update Modal */}
      {isManualMedicalModalOpen && viewingStudent && (
        <div className="fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] w-full max-w-xl p-10 shadow-2xl relative">
             <div className="flex justify-between items-center mb-8">
               <div>
                 <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
                   <Activity className="w-6 h-6 text-red-500" />
                   New Medical Assessment
                 </h2>
                 <p className="text-slate-500 text-sm mt-1">Record a manual clinical update for {viewingStudent.name}.</p>
               </div>
               <button 
                 onClick={() => setIsManualMedicalModalOpen(false)} 
                 className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
               >
                 <X className="w-6 h-6" />
               </button>
             </div>

             <form onSubmit={handleManualMedicalSubmit} className="space-y-6">
               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Report Date</label>
                   <input name="reportDate" type="date" required defaultValue={new Date().toISOString().split('T')[0]} className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 outline-none focus:border-red-500 transition-all" />
                 </div>
                 <div>
                   <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Physician Name</label>
                   <input name="doctorName" required placeholder="Dr. John Smith" className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 outline-none focus:border-red-500 transition-all" />
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div className="bg-red-50/50 p-4 rounded-2xl">
                   <label className="block text-[10px] font-black text-red-400 uppercase tracking-widest mb-2">Left Ear (dB)</label>
                   <input name="hLeft" type="number" required placeholder="0-120" className="w-full px-4 py-2 bg-white rounded-xl border border-red-100 outline-none focus:ring-2 focus:ring-red-500/20" />
                 </div>
                 <div className="bg-blue-50/50 p-4 rounded-2xl">
                   <label className="block text-[10px] font-black text-blue-400 uppercase tracking-widest mb-2">Right Ear (dB)</label>
                   <input name="hRight" type="number" required placeholder="0-120" className="w-full px-4 py-2 bg-white rounded-xl border border-blue-100 outline-none focus:ring-2 focus:ring-blue-500/20" />
                 </div>
               </div>

               <div>
                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Primary Diagnosis</label>
                 <textarea name="diagnosis" required placeholder="Clinical findings..." className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 outline-none focus:border-red-500 transition-all h-24" />
               </div>

               <div>
                 <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Treatment Roadmap</label>
                 <textarea name="treatmentPlan" required placeholder="Next steps and therapy plan..." className="w-full px-5 py-3 rounded-2xl border-2 border-slate-100 outline-none focus:border-red-500 transition-all h-24" />
               </div>

               <div className="flex gap-4 pt-4">
                 <button 
                  type="button" 
                  onClick={() => setIsManualMedicalModalOpen(false)} 
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors uppercase tracking-widest text-xs"
                >
                  Discard
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-4 bg-red-500 text-white font-black rounded-2xl hover:bg-red-600 shadow-xl shadow-red-500/20 transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                >
                  <UserCheck className="w-4 h-4" />
                  Save Assessment
                </button>
               </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentsList;
