import { useState, useEffect } from 'react';
import { SessionService } from '../services/storage';
import type { VivaSession, QuestionNode } from '../types';

export const useLiveSession = (sessionId: string) => {
  const [session, setSession] = useState<VivaSession | undefined>();
  const [questions, setQuestions] = useState<QuestionNode[]>([]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const fetch = () => {
      // Reduced noise for CLI: only log when status changes or on initial load
      const s = SessionService.getSessionById(sessionId);
      const q = SessionService.getQuestions(sessionId);
      
      setSession(prev => {
        if (s && prev?.status !== s.status) {
           console.log(`[useLiveSession] Session status changed to: ${s.status}`);
        }
        return s;
      });
      setQuestions(q);
    };

    fetch();

    // Poll every 1 second to simulate live socket
    const interval = setInterval(() => {
      fetch();
    }, 1000);

    return () => clearInterval(interval);
  }, [sessionId, tick]);


  // Active question is either just asked or currently being answered
  const activeQuestion = questions.find(q => q.status === 'ASKED' || q.status === 'ANSWERED');
  
  return { session, questions, activeQuestion, refresh: () => setTick(t => t + 1) };
};
