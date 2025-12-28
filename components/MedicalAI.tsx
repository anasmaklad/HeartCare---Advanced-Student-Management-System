
import React, { useState, useRef } from 'react';
import { FileUp, Search, BrainCircuit, CheckCircle2, AlertCircle, Loader2, Sparkles, User, History } from 'lucide-react';
import { Student, MedicalReport } from '../types';
import { analyzeMedicalReport } from '../services/geminiService';

interface MedicalAIProps {
  students: Student[];
  onMedicalUpdate: (id: string, info: MedicalReport) => void;
}

const MedicalAI: React.FC<MedicalAIProps> = ({ students, onMedicalUpdate }) => {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<MedicalReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!selectedStudentId) {
      setError("Please select a student first.");
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const result = await analyzeMedicalReport(base64);
        setAnalysisResult({
          ...result,
          id: Math.random().toString(36).substr(2, 9)
        });
        setIsAnalyzing(false);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setError(err.message || "Failed to process image.");
      setIsAnalyzing(false);
    }
  };

  const handleApply = () => {
    if (selectedStudentId && analysisResult) {
      onMedicalUpdate(selectedStudentId, analysisResult);
      setAnalysisResult(null);
      setSelectedStudentId('');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Selection & Upload Section */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-6 text-red-500">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-bold text-slate-900">AI Report Analyzer</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Target Student</label>
              <select 
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all text-sm"
              >
                <option value="">Select a student...</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.academicRecord.grade})</option>
                ))}
              </select>
            </div>

            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`
                mt-6 border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all
                ${selectedStudentId ? 'border-red-100 bg-red-50/30 hover:bg-red-50' : 'border-slate-100 bg-slate-50 cursor-not-allowed opacity-50'}
              `}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
                disabled={!selectedStudentId || isAnalyzing}
              />
              <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-red-500 mb-4">
                <FileUp className="w-6 h-6" />
              </div>
              <p className="text-sm font-bold text-slate-900">Upload Report</p>
              <p className="text-xs text-slate-500 mt-1">PNG or JPG Image</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden relative">
          <BrainCircuit className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5" />
          <h4 className="font-bold mb-2 flex items-center gap-2">
            <History className="w-4 h-4 text-red-400" />
            System Capabilities
          </h4>
          <ul className="text-xs text-slate-400 space-y-2 relative z-10">
            <li>• Extraction of physician terminology</li>
            <li>• Multi-frequency dB level analysis</li>
            <li>• Historical timeline appending</li>
            <li>• Automatic record updating</li>
          </ul>
        </div>
      </div>

      {/* Results View */}
      <div className="lg:col-span-2">
        <div className="bg-white min-h-[550px] rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
            <h3 className="font-bold text-slate-800">Analysis Preview</h3>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-red-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span className="text-[10px] font-black uppercase tracking-widest">Processing</span>
              </div>
            )}
          </div>

          <div className="flex-1 p-8">
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center h-full space-y-6">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-slate-100 border-t-red-500 animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-red-500" />
                </div>
                <div className="text-center">
                  <p className="text-lg font-black text-slate-900">Gemini AI Engine Active</p>
                  <p className="text-slate-500 text-sm max-w-xs mx-auto">Parsing medical linguistics and numerical hearing benchmarks...</p>
                </div>
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <div className="p-4 bg-red-50 rounded-full">
                  <AlertCircle className="w-10 h-10 text-red-500" />
                </div>
                <p className="text-red-600 font-bold">{error}</p>
                <button onClick={() => setError(null)} className="text-sm font-bold text-slate-500 underline underline-offset-4">Try again</button>
              </div>
            ) : analysisResult ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Physician / Doctor</p>
                    <p className="font-bold text-slate-900">{analysisResult.doctorName}</p>
                  </div>
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Report Date</p>
                    <p className="font-bold text-slate-900">{analysisResult.reportDate}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                  <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                    <p className="text-[10px] font-black text-red-400 uppercase mb-1 text-center">Left Ear Sensitivity</p>
                    <p className="text-4xl font-black text-red-600 text-center">{analysisResult.hearingLevelLeft}<span className="text-sm ml-1">dB</span></p>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-400 uppercase mb-1 text-center">Right Ear Sensitivity</p>
                    <p className="text-4xl font-black text-blue-600 text-center">{analysisResult.hearingLevelRight}<span className="text-sm ml-1">dB</span></p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-3">AI Extracted Diagnosis</p>
                    <p className="text-slate-900 font-semibold leading-relaxed">{analysisResult.diagnosis}</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-3">AI Treatment Roadmap</p>
                    <p className="text-slate-700 text-sm leading-relaxed italic">"{analysisResult.treatmentPlan}"</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-slate-100 flex justify-end">
                  <button 
                    onClick={handleApply}
                    className="flex items-center gap-2 bg-slate-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 uppercase tracking-widest text-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Archive & Update Record
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full space-y-4 opacity-30">
                <BrainCircuit className="w-16 h-16 text-slate-300" />
                <p className="font-bold text-slate-400 tracking-widest uppercase text-xs">Awaiting Source Document</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MedicalAI;
