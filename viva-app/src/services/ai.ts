import { SessionService } from './storage';
import type { QuestionNode, VivaSession } from '../types';

export const AiService = {
  generateFollowups: async (
    apiKey: string,
    session: VivaSession,
    questions: QuestionNode[],
    activeQuestion: QuestionNode,
    studentAnswer: string
  ) => {
    console.log('[AiService] Generating follow-ups...');
    
    const questionHistory = questions
      .map(q => `Q${q.depth}: ${q.questionText}\nStudent: ${SessionService.getAnswers(q.id)?.transcript || 'No answer'}`)
      .join('\n\n');

    const prompt = `
Context: ${session.context}
Submission: ${session.submissionText}

Full Conversation History:
${questionHistory}

Current Question: ${activeQuestion.questionText}
Latest Student Answer: ${studentAnswer}

You are a senior technical interviewer. 

Part 1: Evaluate the latest student answer.
Based on the current question "${activeQuestion.questionText}" and the student's answer "${studentAnswer}", provide a score.
The score should be based on technical accuracy, depth, and clarity.
Total marks for this question is 10.

Part 2: Generate follow-ups.
Based on the student's latest answer and the conversation history, generate 3 relevant, deep follow-up questions that probe their understanding. 
These questions should be child questions of the current one (depth ${activeQuestion.depth + 1}).

Also provide 3-5 expected key points (short phrases) that the student should cover for EACH of your suggested questions.

Format your response as a JSON object with this exact structure:
{
  "evaluation": {
    "marksObtained": number (0-10),
    "totalMarks": 10,
    "feedback": "Short 1-sentence feedback about their answer"
  },
  "followups": [
    { "question": "Question text here?", "keyPoints": ["Point 1", "Point 2"] }
  ]
}
`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'You are a technical interviewer assistant. Return ONLY a JSON object.' },
            { role: 'user', content: prompt }
          ],
          response_format: { type: "json_object" }
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || 'Failed to call Groq API');
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      console.log('[AiService] Received content:', content);
      
      const parsed = JSON.parse(content);
      const suggestions = parsed.followups || parsed.questions || (Array.isArray(parsed) ? parsed : []);
      const evaluation = parsed.evaluation || { marksObtained: 0, totalMarks: 10, feedback: "" };
      
      return {
        evaluation,
        suggestions: (suggestions as Array<{ question: string; keyPoints?: string[] } | string>).map((s) => {
          if (typeof s === 'string') return { question: s, keyPoints: [] };
          return { question: s.question, keyPoints: s.keyPoints || [] };
        }).slice(0, 3)
      };
    } catch (error) {
      console.error('[AiService] Error generating follow-ups:', error);
      throw error;
    }
  },

  generateInitialQuestion: async (apiKey: string, session: VivaSession) => {
    console.log('[AiService] Generating initial question...');
    
    const prompt = `
Context: ${session.context}
Submission: ${session.submissionText}

You are a technical interviewer. Generate ONE high-level open-ended question that probes architectural or conceptual decisions based on the submission.
Also provide 3-5 expected key points.
Format response as JSON object: { "question": "your question", "keyPoints": ["p1", "p2"] }
`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages: [
            { role: 'system', content: 'Return ONLY JSON.' },
            { role: 'user', content: prompt }
          ],
          response_format: { type: "json_object" }
        }),
      });

      const data = await response.json();
      const parsed = JSON.parse(data.choices[0].message.content);
      return { 
          question: parsed.question || "Can you walk me through the high-level architecture of your submission?",
          keyPoints: parsed.keyPoints || []
      };
    } catch (error) {
      console.error('[AiService] Error generating initial question:', error);
      return {
         question: "Can you walk me through the high-level architecture of your submission?",
         keyPoints: []
      };
    }
  }
};
