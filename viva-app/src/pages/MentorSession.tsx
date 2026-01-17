import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLiveSession } from '../hooks/useLiveSession';
import { SessionService } from '../services/storage';
import { AiService } from '../services/ai';
import { Mic, Square, Settings, Sparkles, Loader2, StopCircle } from 'lucide-react';
import { useSpeechToText } from '../hooks/useSpeechToText';
import type { QuestionNode } from '../types';

export const MentorSession = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { session, questions, activeQuestion, refresh } = useLiveSession(sessionId!);
  const [apiKey, setApiKey] = useState(localStorage.getItem('groq_api_key') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<{ question: string, keyPoints: string[] }[]>([]);
  const [currentTranscript, setCurrentTranscript] = useState('');

  const { isListening: isMentorListening, transcript: mentorTranscript, startListening: startMentorListening, stopListening: stopMentorListening, resetTranscript: resetMentorTranscript } = useSpeechToText();

  // Effect to pull the latest transcript for the active question
  useEffect(() => {
    if (activeQuestion) {
      const checkTranscript = () => {
        const answer = SessionService.getAnswers(activeQuestion.id);
        if (answer) {
          setCurrentTranscript(answer.transcript);
        }
      };
      // Increased frequency to 200ms for "instant" feel
      const interval = setInterval(checkTranscript, 200);
      return () => clearInterval(interval);
    } else {
      setCurrentTranscript('');
    }
  }, [activeQuestion]);

  if (!session) return <div>Loading...</div>;

  const handleStart = async () => {
    if (!apiKey) {
      alert("Please configure your Groq API Key in settings (top right) before starting.");
      setShowSettings(true);
      return;
    }
    console.log('[MentorSession] Starting Viva session:', session.id);
    SessionService.updateSessionStatus(session.id, 'ACTIVE');
    SessionService.addQuestion(session.id, "Please introduce yourself and explain your submission.", "Introduction", null, 1, [], 10);
    refresh();
  };

  const handleEndSession = () => {
    console.log('[MentorSession] Ending session:', session.id);
    SessionService.updateSessionStatus(session.id, 'COMPLETED');
    navigate(`/mentor/report/${session.id}`);
  };

  const handleAiFollowup = async () => {
    console.log('[MentorSession] handleAiFollowup triggered');
    if (!activeQuestion) {
      console.warn('[MentorSession] No active question found');
      return;
    }
    if (!currentTranscript) {
      console.warn('[MentorSession] No transcript found yet. Wait for student to speak.');
      alert("Wait for student to speak before generating follow-ups.");
      return;
    }
    if (!apiKey) {
      alert("Please configure your Groq API Key in settings first.");
      setShowSettings(true);
      return;
    }

    setIsGenerating(true);
    try {
      console.log('[MentorSession] Calling AiService.generateFollowups...');
      const { evaluation, suggestions } = await AiService.generateFollowups(apiKey, session, questions, activeQuestion, currentTranscript);
      console.log('[MentorSession] Follow-ups received:', suggestions.length);
      
      // Update marks for the current question based on AI evaluation
      SessionService.updateQuestionMarks(activeQuestion.id, evaluation.totalMarks, evaluation.marksObtained);
      if (evaluation.feedback) {
        SessionService.updateQuestionNotes(activeQuestion.id, evaluation.feedback);
      }
      
      setSuggestions(suggestions);
      refresh();
    } catch (err: unknown) {
      console.error('[MentorSession] Error generating follow-ups:', err);
      if (err instanceof Error) {
        alert("Error generating follow-ups: " + err.message);
      } else {
        alert("An unknown error occurred");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const askSuggestedQuestion = (suggestion: { question: string, keyPoints: string[] } | string) => {
    const text = typeof suggestion === 'string' ? suggestion : suggestion.question;
    const kps = typeof suggestion === 'string' ? [] : suggestion.keyPoints;

    console.log('[MentorSession] Asking suggested question:', text);
    if (activeQuestion) {
      SessionService.updateQuestionStatus(activeQuestion.id, 'EVALUATED');
    }
    SessionService.addQuestion(session.id, text, "AI Follow-up", activeQuestion?.id || null, (activeQuestion?.depth || 0) + 1, kps, 10);
    setSuggestions([]);
    refresh();
  };

  // Handle adding voice question
  const handleVoiceQuestion = () => {
    if (isMentorListening) {
      // Stop and add whatever was said
      stopMentorListening();
      if (mentorTranscript.trim()) {
           if (activeQuestion) {
             SessionService.updateQuestionStatus(activeQuestion.id, 'EVALUATED');
           }
           SessionService.addQuestion(session.id, mentorTranscript, "Manual Voice", activeQuestion?.id || null, (activeQuestion?.depth || 0) + 1, [], 10);
           resetMentorTranscript();
           refresh();
      }
    } else {
       resetMentorTranscript();
       startMentorListening();
    }
  };

  const handleSaveKey = () => {
    console.log('[MentorSession] Saving Groq API Key');
    localStorage.setItem('groq_api_key', apiKey);
    setShowSettings(false);
    alert('Groq API Key configured successfully!');
  };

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

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header - Only show if active */}
      {session.status !== 'WAITING' && (
      <header className="bg-white shadow p-4 flex justify-between items-center border-b">
        <div>
          <h1 className="text-xl font-bold">{session.title}</h1>
          <p className="text-sm text-gray-500">Student: {session.studentName} | OTP: <span className="font-mono">{session.studentOtp}</span></p>
        </div>
        <div className="flex gap-3">
           <button onClick={() => setShowSettings(!showSettings)} className="p-2 text-gray-600 hover:bg-gray-100 rounded">
            <Settings size={20} />
          </button>
          {session.status === 'ACTIVE' && (
            <button onClick={handleEndSession} className="flex items-center gap-2 bg-white border border-red-200 text-red-600 px-4 py-2 rounded hover:bg-red-50">
              <Square size={18} /> End Session
            </button>
          )}
        </div>
      </header>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="absolute top-16 right-4 bg-white p-4 shadow-xl rounded-lg border w-80 z-10">
          <h3 className="font-bold mb-2">Configuration</h3>
          <p className="text-xs text-gray-500 mb-2">Enter Groq API Key for AI suggestions</p>
          <input 
            type="password" 
            value={apiKey} 
            onChange={(e) => setApiKey(e.target.value)} 
            className="w-full border p-2 rounded mb-2"
          />
          <button onClick={handleSaveKey} className="w-full bg-blue-600 text-white py-1 rounded">Save</button>
        </div>
      )}

      {/* Waiting Room State - Matches Wireframe OTP Screen */}
      {session.status === 'WAITING' ? (
        <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white m-4 rounded-xl border shadow-sm">
           <h2 className="text-xl font-bold text-gray-500 mb-8 uppercase tracking-wide">Session Waiting Room</h2>
           
           <div className="bg-white border-2 border-black rounded-2xl p-12 text-center max-w-lg w-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <p className="text-gray-500 font-bold mb-4">OTP</p>
              <div className="text-6xl font-mono font-black tracking-widest mb-8">{session.studentOtp}</div>
              
              <div className="text-left space-y-2 mb-8 border-t border-b py-4">
                 <p><span className="font-bold">Name of Student:</span> {session.studentName}</p>
                 <p><span className="font-bold">Session ID:</span> {session.id.slice(0,8)}</p>
                 <p><span className="font-bold">Timing:</span> 30 Mins</p>
              </div>

              <div className="flex justify-center gap-4">
                  <button onClick={() => setShowSettings(true)} className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50">
                    Configure Key
                  </button>
                  <button 
                    onClick={handleStart}
                    className="px-8 py-3 bg-black text-white font-bold rounded hover:bg-gray-800 transition-transform active:scale-95"
                  >
                    Start Viva
                  </button>
              </div>
           </div>
        </div>
      ) : (
      <div className="flex flex-1 p-4 gap-4 overflow-hidden">
        {/* Left: Question Tree / History */}
        <div className="w-1/3 bg-white rounded-lg shadow flex flex-col">
          <div className="p-3 border-b font-semibold bg-gray-50">Question History</div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
             {questions.length === 0 && <div className="text-gray-400 text-center mt-10">No questions yet. Start the session.</div>}
             {questions.map((q) => (
               <div key={q.id} className={`p-3 rounded border bg-white ${q.status === 'ASKED' ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'} ${q.parentQuestionId ? 'ml-4 border-l-4' : ''}`}>
                 <div className="flex justify-between text-[10px] text-gray-400 mb-1 font-black uppercase tracking-widest">
                   <span>Q{getQuestionNumberLabel(q, questions)} • {q.topic}</span>
                   <span>{q.status}</span>
                 </div>
                 <p className="font-bold text-sm mb-3">{q.questionText}</p>
                 
                 {/* Scoring Inputs for Mentor */}
                 <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                    <span className="text-[10px] font-bold text-gray-400 uppercase">Score</span>
                    <input 
                      type="number" 
                      placeholder="Out of" 
                      className="w-10 p-1 text-xs border rounded text-center"
                      value={q.totalMarks || 0}
                      onChange={(e) => {
                        SessionService.updateQuestionMarks(q.id, parseInt(e.target.value) || 0, q.obtainedMarks || 0);
                        refresh();
                      }}
                    />
                    <span className="text-gray-300">/</span>
                    <input 
                      type="number" 
                      placeholder="Got" 
                      className="w-10 p-1 text-xs border rounded text-center bg-blue-50 font-bold"
                      value={q.obtainedMarks || 0}
                      onChange={(e) => {
                        SessionService.updateQuestionMarks(q.id, q.totalMarks || 0, parseInt(e.target.value) || 0);
                        refresh();
                      }}
                    />
                 </div>
               </div>
             ))}
          </div>
          <div className="p-3 border-t bg-gray-50">
            <button 
              onClick={handleVoiceQuestion}
              disabled={session.status !== 'ACTIVE'}
              className={`w-full py-3 rounded flex justify-center items-center gap-2 font-bold transition-all ${isMentorListening ? 'bg-red-600 text-white animate-pulse shadow-lg' : 'bg-black text-white hover:bg-gray-800'}`}
            >
              {isMentorListening ? <><StopCircle size={18} /> Stop & Ask (Voice)</> : <><Mic size={18} /> Ask Verbally</>}
            </button>
            {isMentorListening && (
                <div className="p-2 mt-2 text-xs bg-gray-100 rounded border border-gray-200">
                    <span className="font-bold text-gray-500">Transcribing:</span><br/>
                    {mentorTranscript || "Listening..."}
                </div>
            )}
          </div>
        </div>

        {/* Center: Live Transcript & Active State */}
        <div className="flex-1 bg-white rounded-lg shadow flex flex-col">
          <div className="p-3 border-b font-semibold bg-gray-50 flex justify-between">
            <span>Live Transcript & Active Question</span>
            {activeQuestion && <span className="text-red-500 animate-pulse flex items-center gap-1"><Mic size={14} /> Student Speaking...</span>}
          </div>
          
          <div className="flex-1 p-6 flex flex-col">
            {activeQuestion ? (
              <>
                 <h2 className="text-2xl font-bold text-gray-800 mb-2">{activeQuestion.questionText}</h2>
                 
                 {/* Expected Answer Key Points */}
                 {(activeQuestion.expectedKeyPoints && activeQuestion.expectedKeyPoints.length > 0) && (
                     <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
                        <span className="font-bold uppercase text-xs mb-1 block">Expected Key Points:</span>
                        <ul className="list-disc pl-4 space-y-1">
                            {activeQuestion.expectedKeyPoints.map((pt, i) => <li key={i}>{pt}</li>)}
                        </ul>
                     </div>
                 )}
                 
                 <div className="flex-1 bg-gray-50 rounded-lg p-4 border border-dashed border-gray-300 relative">
                    {/* Notes Area Overlay */}
                    <div className="absolute top-2 right-2 z-10">
                        <textarea 
                           className="text-xs p-2 border rounded bg-white/90 shadow-sm w-48 h-24 placeholder:text-gray-400 focus:w-64 transition-all"
                           placeholder="Mentor Notes..."
                           defaultValue={activeQuestion.notes || ''}
                           onBlur={(e) => SessionService.updateQuestionNotes(activeQuestion.id, e.target.value)}
                        />
                    </div>

                    {currentTranscript ? (
                      <p className="text-lg text-gray-700 leading-relaxed font-mono whitespace-pre-wrap">{currentTranscript}</p>
                    ) : (
                      <p className="text-gray-400 italic">Waiting for student answer...</p>
                    )}
                 </div>

                 {/* AI Suggestions section */}
                 <div className="mt-6 border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-sm font-bold text-gray-500 uppercase">Mentoring Actions</h3>
                        {activeQuestion.status === 'ANSWERED' && (
                            <button 
                                onClick={handleAiFollowup}
                                disabled={isGenerating}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                            >
                                {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}
                                Generate AI Follow-ups
                            </button>
                        )}
                    </div>

                    {suggestions.length > 0 && (
                        <div className="grid gap-2 mb-4 animate-in fade-in slide-in-from-top-2">
                           <p className="text-xs font-semibold text-indigo-600 uppercase mb-2">Suggested Follow-ups:</p>
                           {suggestions.map((s, i) => (
                               <button 
                                 key={i}
                                 onClick={() => askSuggestedQuestion(s)}
                                 className="text-left p-3 text-sm border border-indigo-100 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors w-full group"
                               >
                                 <span className="font-medium text-indigo-900 block mb-1">{s.question}</span>
                                 {s.keyPoints.length > 0 && <span className="text-xs text-indigo-500 truncate block opacity-70 group-hover:opacity-100">Expects: {s.keyPoints.join(', ')}</span>}
                               </button>
                           ))}
                        </div>
                    )}

                    <div className="flex gap-2">
                      <button 
                         onClick={() => {
                           SessionService.updateQuestionStatus(activeQuestion.id, 'EVALUATED'); 
                           refresh();
                         }}
                         className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
                      >
                        Mark as Done (End Topic)
                      </button>
                    </div>
                 </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-gray-400">
                {session.status === 'ACTIVE' 
                  ? "Select an action or ask a new question."
                  : "Session hasn't started yet."}
              </div>
            )}
          </div>
        </div>
      </div>
      )}
    </div>
  );
};
