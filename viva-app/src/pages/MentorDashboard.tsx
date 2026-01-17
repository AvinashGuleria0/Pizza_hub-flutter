import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SessionService } from '../services/storage';

export const MentorDashboard = () => {
  const navigate = useNavigate();
  const sessions = SessionService.getAllSessions();
  const [formData, setFormData] = useState({
    studentName: '',
    context: '',
    submission: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[MentorDashboard] Creating new session for:', formData.studentName);
    const session = SessionService.createSession(
      formData.context || 'Untitled Session',
      formData.studentName,
      formData.context,
      formData.submission
    );
    console.log('[MentorDashboard] Session created with ID:', session.id);
    navigate(`/mentor/session/${session.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - mimicking wireframe session history */}
      <div className="w-80 bg-gray-50 border-r p-6 hidden md:flex flex-col h-screen overflow-hidden">
         <h1 className="text-2xl font-black mb-8 tracking-tighter">Session History</h1>
         <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {sessions.length === 0 && <p className="text-gray-400 italic text-sm text-center mt-20">No sessions yet</p>}
            {sessions.map(s => (
                <div key={s.id} className="p-4 bg-white border-2 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                    <div className="flex justify-between items-start mb-2">
                       <h4 className="font-black text-sm uppercase truncate pr-4">{s.title}</h4>
                       <span className="text-[10px] font-bold text-gray-400 whitespace-nowrap">
                          {new Date(s.createdAt).toLocaleDateString()}
                       </span>
                    </div>
                    <p className="text-xs text-gray-500 mb-4 font-bold">{s.studentName}</p>
                    <button 
                       onClick={() => navigate(s.status === 'COMPLETED' ? `/mentor/report/${s.id}` : `/mentor/session/${s.id}`)}
                       className="w-full py-2 bg-white border-2 border-black rounded-lg text-xs font-black hover:bg-black hover:text-white transition-colors"
                    >
                       {s.status === 'COMPLETED' ? 'View Report' : 'Resume Session'}
                    </button>
                </div>
            ))}
         </div>
      </div>

      <div className="flex-1 p-8 bg-white overflow-hidden scroll-y-auto">
        <div className="max-w-xl mx-auto bg-white p-10 rounded-2xl border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
            <h1 className="text-4xl font-black mb-8 text-black italic tracking-tight">Viva Tool</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                   <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Student Name</label>
                   <input
                     required
                     type="text"
                     className="w-full p-3 border-2 border-black rounded-lg focus:ring-0 focus:scale-[1.01] transition-transform outline-none font-bold"
                     placeholder="e.g. Rahul Sharma"
                     value={formData.studentName}
                     onChange={e => setFormData({ ...formData, studentName: e.target.value })}
                   />
                </div>
                <div>
                   <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Viva Context</label>
                   <input
                     required
                     type="text"
                     className="w-full p-3 border-2 border-black rounded-lg focus:ring-0 outline-none font-bold"
                     placeholder="e.g. System Design Interview"
                     value={formData.context}
                     onChange={e => setFormData({ ...formData, context: e.target.value })}
                   />
                </div>
                <div>
                   <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Student Submission</label>
                   <textarea
                     required
                     className="w-full p-3 border-2 border-black rounded-lg h-32 focus:ring-0 outline-none font-bold resize-none"
                     placeholder="Paste abstract or description..."
                     value={formData.submission}
                     onChange={e => setFormData({ ...formData, submission: e.target.value })}
                   />
                </div>
                <div className="grid grid-cols-2 gap-4 items-end">
                   <div>
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-1 ml-1">Timing</label>
                      <input
                        type="text"
                        readOnly
                        className="w-full p-3 border-2 border-black rounded-lg bg-gray-50 text-gray-400 font-bold"
                        value="30 Mins"
                      />
                   </div>
                   <button
                       type="submit"
                       className="py-3 bg-black text-white rounded-lg font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:scale-95 transition-all"
                   >
                       Start Session
                   </button>
                </div>
          </form>
        </div>
      </div>
    </div>
  );
};
