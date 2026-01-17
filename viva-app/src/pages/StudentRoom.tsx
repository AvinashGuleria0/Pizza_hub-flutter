import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useLiveSession } from '../hooks/useLiveSession';
import { useSpeechToText } from '../hooks/useSpeechToText';
import { SessionService } from '../services/storage';
import { Mic } from 'lucide-react';

export const StudentRoom = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { session, activeQuestion } = useLiveSession(sessionId!);
  const { isListening, isSupported, transcript, startListening, stopListening } = useSpeechToText();
  // const [micError, setMicError] = useState(false);
  
  // Sync transcript to backend/storage
  useEffect(() => {
    if (activeQuestion && transcript) {
       SessionService.saveAnswer(activeQuestion.id, transcript);
    }
  }, [transcript, activeQuestion]);

  // Auto-stop if question changes or becomes null
  useEffect(() => {
     if (!activeQuestion && isListening) {
         stopListening();
     }
  }, [activeQuestion, isListening, stopListening]);

  const getQuestionLabel = () => {
    if (!activeQuestion) return "";
    const allQuestions = SessionService.getQuestions(sessionId!);
    
    const computeLabel = (q: any): string => {
      if (!q.parentQuestionId) {
        const topLevelIndex = allQuestions.filter(x => !x.parentQuestionId)
          .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
          .findIndex(x => x.id === q.id) + 1;
        return `${topLevelIndex}`;
      }
      const parent = allQuestions.find(x => x.id === q.parentQuestionId);
      const siblings = allQuestions.filter(x => x.parentQuestionId === q.parentQuestionId)
        .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      const siblingIndex = siblings.findIndex(x => x.id === q.id) + 1;
      return parent ? `${computeLabel(parent)}.${siblingIndex}` : `${siblingIndex}`;
    };

    return computeLabel(activeQuestion);
  };

  if (!session) return <div className="p-8 text-center">Loading session...</div>;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      {!isSupported && (
        <div className="mb-4 p-4 bg-red-100 text-red-800 rounded-lg max-w-2xl w-full text-center font-bold">
           ⚠️ Your browser does not support Speech Recognition. Please use Chrome or Edge.
        </div>
      )}
      
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg overflow-hidden min-h-[600px] flex flex-col">
         <div className="bg-blue-900 text-white p-6 text-center">
            <h1 className="text-2xl font-bold">{session.title}</h1>
            <p className="opacity-80 mt-2">Candidate View</p>
         </div>

         <div className="flex-1 p-8 flex flex-col justify-center items-center text-center">
            {session.status === 'WAITING' && (
                <div className="text-gray-500 animate-pulse">
                   <h2 className="text-2xl font-semibold mb-2">Waiting for Mentor...</h2>
                   <p>Please stay on this screen.</p>
                </div>
            )}

            {session.status === 'COMPLETED' && (
                <div className="w-full max-w-lg border-2 border-black rounded-xl p-16 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white text-center animate-in zoom-in duration-300">
                   <h2 className="text-3xl font-black mb-4 tracking-tighter uppercase">Viva Completed</h2>
                   <div className="w-20 h-2px bg-black mx-auto mb-6"></div>
                   <p className="text-xl font-bold text-gray-800">Your Response is Recorded</p>
                   <p className="text-sm text-gray-400 mt-8 font-mono">You may now close this window safely.</p>
                </div>
            )}

            {session.status === 'ACTIVE' && !activeQuestion && (
                <div className="text-gray-500">
                   <p className="text-xl">Mentor is preparing the next question...</p>
                </div>
            )}

            {session.status === 'ACTIVE' && activeQuestion && (
                <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-500 text-left">
                    <div className="bg-white border-2 border-black rounded-xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative">
                        <div className="absolute top-4 right-4 text-xs font-bold bg-gray-100 px-2 py-1 rounded">
                            {session.status === 'ACTIVE' && activeQuestion ? `Question ${getQuestionLabel()}` : ''}
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-6 leading-tigher font-serif">
                            Q: {activeQuestion.questionText}
                        </h2>

                        <div className="mb-6">
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Student Response</label>
                            <div className="w-full p-4 bg-gray-50 rounded-lg border border-gray-200 min-h-[160px] font-mono text-sm leading-relaxed">
                                {transcript || <span className="text-gray-400 italic">Listening...</span>}
                            </div>
                        </div>

                        <div className="flex justify-center mt-8">
                             {!isListening ? (
                                <button 
                                  onClick={() => {
                                    startListening();
                                    // setMicError(false);
                                  }}
                                  disabled={!isSupported}
                                  className="flex flex-col items-center gap-2 group"
                                >
                                    <div className="w-16 h-16 rounded-full bg-white border-2 border-black flex items-center justify-center shadow-md group-hover:bg-gray-50 transition-colors">
                                        <Mic size={32} className="text-black" />
                                    </div>
                                    <span className="text-sm font-bold">Answer</span>
                                </button>
                            ) : (
                                <div className="flex gap-8 items-center">
                                    <div className="flex flex-col items-center gap-2">
                                         <div className="w-16 h-16 rounded-full bg-red-50 border-2 border-red-500 flex items-center justify-center animate-pulse">
                                            <Mic size={32} className="text-red-500" />
                                         </div>
                                         <span className="text-sm font-bold text-red-500">Recording...</span>
                                    </div>

                                    <button 
                                      onClick={stopListening}
                                      className="px-8 py-3 bg-black text-white font-bold rounded-lg shadow-lg hover:bg-gray-800 transition-transform active:scale-95"
                                    >
                                        Submit Answer
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    
                    {transcript && !isListening && (
                         <div className="mt-8 text-center p-6 bg-green-50 border border-green-200 rounded-xl">
                            <h3 className="text-xl font-bold text-green-800 mb-2">Your Response is Recorded</h3>
                            <p className="text-green-700">Waiting for next question...</p>
                         </div>
                    )}
                </div>
            )}
         </div>
      </div>
    </div>
  );
};
