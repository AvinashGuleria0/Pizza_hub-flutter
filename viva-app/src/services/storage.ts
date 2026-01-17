import { v4 as uuidv4 } from 'uuid';
import type { VivaSession, QuestionNode, Answer, MentorNotes } from '../types';

const STORAGE_KEYS = {
  SESSIONS: 'viva_sessions',
  QUESTIONS: 'viva_questions',
  ANSWERS: 'viva_answers',
  NOTES: 'viva_notes',
};

const getItems = <T>(key: string): T[] => {
  const data = localStorage.getItem(key);
  const items = data ? JSON.parse(data) : [];
  return items;
};

const saveItems = <T>(key: string, items: T[]) => {
  localStorage.setItem(key, JSON.stringify(items));
};

export const SessionService = {
  createSession: (
    title: string,
    studentName: string,
    context: string,
    submissionText: string,
    mentorId: string = 'mentor-1'
  ): VivaSession => {
    const sessions = getItems<VivaSession>(STORAGE_KEYS.SESSIONS);
    const newSession: VivaSession = {
      id: uuidv4(),
      title,
      studentName,
      context,
      submissionText,
      mentorId,
      studentOtp: Math.floor(100000 + Math.random() * 900000).toString(),
      status: 'WAITING',
      createdAt: new Date().toISOString(),
    };
    sessions.push(newSession);
    saveItems(STORAGE_KEYS.SESSIONS, sessions);
    return newSession;
  },

  getSessionById: (id: string): VivaSession | undefined => {
    const sessions = getItems<VivaSession>(STORAGE_KEYS.SESSIONS);
    return sessions.find((s) => s.id === id);
  },

  getSessionByOtp: (otp: string): VivaSession | undefined => {
    const sessions = getItems<VivaSession>(STORAGE_KEYS.SESSIONS);
    return sessions.find((s) => s.studentOtp === otp);
  },

  updateSessionStatus: (id: string, status: VivaSession['status']) => {
    const sessions = getItems<VivaSession>(STORAGE_KEYS.SESSIONS);
    const index = sessions.findIndex((s) => s.id === id);
    if (index !== -1) {
      sessions[index].status = status;
      if (status === 'COMPLETED') {
        sessions[index].completedAt = new Date().toISOString();
      }
      saveItems(STORAGE_KEYS.SESSIONS, sessions);
    }
  },

  addQuestion: (
    sessionId: string,
    text: string,
    topic: string,
    parentQuestionId: string | null = null,
    depth: number = 1,
    expectedKeyPoints: string[] = [],
    totalMarks: number = 10
  ): QuestionNode => {
    const questions = getItems<QuestionNode>(STORAGE_KEYS.QUESTIONS);
    const newQuestion: QuestionNode = {
      id: uuidv4(),
      sessionId,
      parentQuestionId,
      questionText: text,
      topic,
      depth,
      status: 'ASKED',
      createdAt: new Date().toISOString(),
      expectedKeyPoints,
      totalMarks
    };
    questions.push(newQuestion);
    saveItems(STORAGE_KEYS.QUESTIONS, questions);
    return newQuestion;
  },

  updateQuestionNotes: (id: string, notes: string) => {
    const questions = getItems<QuestionNode>(STORAGE_KEYS.QUESTIONS);
    const index = questions.findIndex(q => q.id === id);
    if(index !== -1) {
        questions[index].notes = notes;
        saveItems(STORAGE_KEYS.QUESTIONS, questions);
    }
  },

  updateQuestionMarks: (id: string, total: number, obtained: number) => {
    const questions = getItems<QuestionNode>(STORAGE_KEYS.QUESTIONS);
    const index = questions.findIndex(q => q.id === id);
    if(index !== -1) {
        questions[index].totalMarks = total;
        questions[index].obtainedMarks = obtained;
        saveItems(STORAGE_KEYS.QUESTIONS, questions);
    }
  },

  getQuestions: (sessionId: string): QuestionNode[] => {
    const questions = getItems<QuestionNode>(STORAGE_KEYS.QUESTIONS);
    return questions
      .filter((q) => q.sessionId === sessionId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  },
  
  updateQuestionStatus: (id: string, status: QuestionNode['status']) => {
      const questions = getItems<QuestionNode>(STORAGE_KEYS.QUESTIONS);
      const index = questions.findIndex(q => q.id === id);
      if(index !== -1) {
          questions[index].status = status;
          saveItems(STORAGE_KEYS.QUESTIONS, questions);
      }
  },

  saveAnswer: (questionId: string, transcript: string): Answer => {
    const answers = getItems<Answer>(STORAGE_KEYS.ANSWERS);
    // Check if an answer for this question already exists (upsert for streaming effect)
    const existingIndex = answers.findIndex(a => a.questionId === questionId);
    
    if (existingIndex !== -1) {
       answers[existingIndex].transcript = transcript;
       answers[existingIndex].endedAt = new Date().toISOString();
       saveItems(STORAGE_KEYS.ANSWERS, answers);
       
       // Ensure status is answered - we use this to trigger UI updates
       SessionService.updateQuestionStatus(questionId, 'ANSWERED');
       
       return answers[existingIndex];
    } else {
        const newAnswer: Answer = {
          id: uuidv4(),
          questionId,
          transcript,
          startedAt: new Date().toISOString(),
          endedAt: new Date().toISOString(),
        };
        answers.push(newAnswer);
        saveItems(STORAGE_KEYS.ANSWERS, answers);
        
        SessionService.updateQuestionStatus(questionId, 'ANSWERED');
        
        return newAnswer;
    }
  },

  getAnswers: (questionId: string): Answer | undefined => {
    const answers = getItems<Answer>(STORAGE_KEYS.ANSWERS);
    return answers.find((a) => a.questionId === questionId);
  },

  saveNotes: (sessionId: string, notes: string, score?: number, verdict?: string) => {
    const allNotes = getItems<MentorNotes>(STORAGE_KEYS.NOTES);
    const newNote: MentorNotes = { sessionId, notes, score, verdict };
    // Remove existing note for this session if any
    const filtered = allNotes.filter(n => n.sessionId !== sessionId);
    filtered.push(newNote);
    saveItems(STORAGE_KEYS.NOTES, filtered);
  },

  getNotes: (sessionId: string): MentorNotes | undefined => {
    const allNotes = getItems<MentorNotes>(STORAGE_KEYS.NOTES);
    return allNotes.find(n => n.sessionId === sessionId);
  },

  getAllSessions: (): VivaSession[] => {
    return getItems<VivaSession>(STORAGE_KEYS.SESSIONS).sort((a,b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  },
};
