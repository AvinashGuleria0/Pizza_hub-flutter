import { useParams, useNavigate } from 'react-router-dom';
import { SessionService } from '../services/storage';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { QuestionNode } from '../types';

export const SessionReport = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const session = SessionService.getSessionById(sessionId!);
  const [questions, setQuestions] = useState(SessionService.getQuestions(sessionId!));
  const [expanded, setExpanded] = useState<string[]>([]);

  if (!session) return <div className="p-8 text-center font-bold text-red-500">Session not found</div>;

  const totalPossible = questions.reduce((acc, q) => acc + (q.totalMarks || 0), 0);
  const totalObtained = questions.reduce((acc, q) => acc + (q.obtainedMarks || 0), 0);

  const getQuestionNumberLabel = (q: QuestionNode, allQuestions: QuestionNode[]): string => {
    if (!q.parentQuestionId) {
      const topLevel = allQuestions.filter(x => !x.parentQuestionId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      return (topLevel.findIndex(x => x.id === q.id) + 1).toString();
    }
    const parent = allQuestions.find(x => x.id === q.parentQuestionId);
    if (!parent) return "?";
    const siblings = allQuestions.filter(x => x.parentQuestionId === q.parentQuestionId).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    const index = siblings.findIndex(x => x.id === q.id) + 1;
    return `${getQuestionNumberLabel(parent, allQuestions)}.${index}`;
  };

  const toggleExpand = (id: string) => {
    setExpanded(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleUpdateMarks = (qId: string, total: number, obtained: number) => {
     SessionService.updateQuestionMarks(qId, total, obtained);
     setQuestions(SessionService.getQuestions(sessionId!));
  };

  const handleUpdateNotes = (qId: string, notes: string) => {
     SessionService.updateQuestionNotes(qId, notes);
     setQuestions(SessionService.getQuestions(sessionId!));
  }

  return (
    <div className="min-h-screen bg-white p-8 font-sans">
      <div className="max-w-4xl mx-auto border-2 border-black rounded-xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white">
        <h1 className="text-3xl font-black mb-8 italic tracking-tight">Student's Report</h1>

        {/* Global Stats */}
        <div className="flex border-2 border-black rounded-lg mb-8 bg-white overflow-hidden font-bold">
           <div className="flex-1 p-3 border-r-2 border-black text-center">
              Total marks: <span className="text-blue-600">{totalPossible}</span>
           </div>
           <div className="flex-1 p-3 text-center">
              Mark obtained: <span className="text-green-600">{totalObtained}</span>
           </div>
        </div>

        {/* Question List */}
        <div className="space-y-6">
          {questions.map((q) => (
             <div 
               key={q.id} 
               className={`border-2 border-black rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white ${q.parentQuestionId ? 'ml-8' : ''}`}
             >
                <div 
                   className="p-6 bg-white flex items-center justify-between cursor-pointer"
                   onClick={() => toggleExpand(q.id)}
                >
                   <div className="flex-1 pr-8">
                      <span className="font-bold text-gray-500 mr-2">Q. {getQuestionNumberLabel(q, questions)}</span>
                      <span className="font-bold text-lg">{q.questionText}</span>
                   </div>
                   
                   <div className="flex items-center gap-6" onClick={(e) => e.stopPropagation()}>
                      <div className="flex flex-col items-center">
                         <span className="text-[10px] uppercase font-black text-gray-400">Marks</span>
                         <input 
                            type="number"
                            className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center font-black text-center"
                            value={q.totalMarks || 0}
                            onChange={(e) => handleUpdateMarks(q.id, parseInt(e.target.value) || 0, q.obtainedMarks || 0)}
                         />
                      </div>
                      <div className="flex flex-col items-center">
                         <span className="text-[10px] uppercase font-black text-gray-400">Obtained</span>
                         <input 
                            type="number"
                            className="w-12 h-12 border-2 border-black rounded-lg flex items-center justify-center font-black bg-gray-50 text-center"
                            value={q.obtainedMarks || 0}
                            onChange={(e) => handleUpdateMarks(q.id, q.totalMarks || 0, parseInt(e.target.value) || 0)}
                         />
                      </div>
                      <div 
                         className="w-10 h-10 border-2 border-black rounded-full flex items-center justify-center cursor-pointer"
                         onClick={() => toggleExpand(q.id)}
                      >
                         {expanded.includes(q.id) ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
                      </div>
                   </div>
                </div>

                {expanded.includes(q.id) && (
                   <div className="p-6 bg-gray-50 border-t-2 border-black animate-in slide-in-from-top-2 duration-200">
                      <div className="grid grid-cols-2 gap-8">
                         <div>
                            <h4 className="text-xs font-black uppercase text-gray-400 mb-2 underline">Student Answer</h4>
                            <p className="font-mono text-sm leading-relaxed text-gray-700">
                               {SessionService.getAnswers(q.id)?.transcript || "N/A"}
                            </p>
                         </div>
                         <div>
                            <h4 className="text-xs font-black uppercase text-gray-400 mb-2 underline">Mentor Notes</h4>
                            <textarea 
                               className="w-full h-24 p-2 border-2 border-gray-200 rounded font-serif text-sm italic text-gray-600 bg-transparent resize-none focus:border-black outline-none"
                               value={q.notes || ""}
                               onChange={(e) => handleUpdateNotes(q.id, e.target.value)}
                               placeholder="Enter your notes here..."
                            />
                         </div>
                      </div>
                   </div>
                )}
             </div>
          ))}
        </div>

        <div className="mt-12 text-center">
           <button 
              onClick={() => navigate('/mentor/dashboard')}
              className="px-12 py-4 bg-black text-white font-black rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
           >
              Back to Dashboard
           </button>
        </div>
      </div>
    </div>
  );
};
