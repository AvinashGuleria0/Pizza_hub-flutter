export interface VivaSession {
  id: string;
  title: string;
  studentName: string; // Added field
  context: string;
  submissionText: string;
  mentorId: string;
  studentOtp: string;
  status: "CREATED" | "WAITING" | "ACTIVE" | "COMPLETED";
  createdAt: string; // ISO Date string
  completedAt?: string; // ISO Date string
}

export interface QuestionNode {
  id: string;
  sessionId: string;
  parentQuestionId: string | null;
  questionText: string;
  topic: string;
  depth: number;
  expectedKeyPoints?: string[];
  notes?: string;
  displayId?: string; // New field for tree-like labeling (1.1.2)
  totalMarks?: number;    // Added field
  obtainedMarks?: number; // Added field
  status: "ASKED" | "ANSWERED" | "EVALUATED";
  createdAt: string;
}

export interface Answer {
  id: string;
  questionId: string;
  transcript: string;
  audioBlobUrl?: string; // Not storing blob in local storage, just url if kept in memory or mock
  startedAt: string;
  endedAt: string;
}

export interface MentorNotes {
  sessionId: string;
  notes: string;
  score?: number;
  verdict?: string;
}
