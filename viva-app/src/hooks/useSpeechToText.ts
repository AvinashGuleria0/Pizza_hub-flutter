import { useState, useEffect, useRef, useCallback } from 'react';

export const useSpeechToText = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<any>(null);
  const listenStateRef = useRef(false);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const current = Array.from(event.results)
          .map((res: any) => res[0].transcript)
          .join('');
        setTranscript(current);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('[SpeechToText] Error', event.error);
        if (event.error === 'not-allowed') {
           setIsListening(false);
           listenStateRef.current = false;
        }
      };

      recognitionRef.current.onend = () => {
         console.log(`[SpeechToText] Recognition session ended`);
         if (listenStateRef.current) {
            console.log('[SpeechToText] Unexpected end while active, restarting...');
            try { recognitionRef.current.start(); } catch(e) {}
         } else {
             setIsListening(false);
         }
      };
    } else {
      setIsSupported(false);
    }
  }, []);

  const startListening = useCallback(() => {
    if (recognitionRef.current) {
      console.log('[useSpeechToText] startListening called');
      setTranscript('');
      listenStateRef.current = true;
      setIsListening(true);
      try {
        recognitionRef.current.start();
      } catch(e) { 
        console.error(e);
        // If already started, just ignore
      }
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      console.log('[useSpeechToText] stopListening called');
      listenStateRef.current = false;
      setIsListening(false);
      recognitionRef.current.stop();
    }
  }, []);

  return { isListening, isSupported, transcript, startListening, stopListening, resetTranscript: () => setTranscript('') };
};
