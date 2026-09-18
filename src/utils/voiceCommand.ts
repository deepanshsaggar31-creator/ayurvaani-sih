import { useState, useCallback, useRef } from 'react';
import type { VoiceCommandIntent } from './openRouterService';
import { processVoiceCommand } from './openRouterService';

// Add type declarations for Web Speech API
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: (event: Event) => void;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognition;
}

declare global {
  interface Window {
    SpeechRecognition: SpeechRecognitionConstructor;
    webkitSpeechRecognition: SpeechRecognitionConstructor;
  }
}

export function useVoiceCommand(currentStep: number, onCommandExecuted: (intent: VoiceCommandIntent) => void) {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const startListening = useCallback(() => {
    if (!('SpeechRecognition' in window) && !('webkitSpeechRecognition' in window)) {
      console.warn("Speech Recognition API is not supported in this browser.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false; // Stop after a single phrase
    recognition.interimResults = true;
    recognition.lang = 'en-US'; // We could make this dynamic based on language state

    let currentTranscript = '';
    
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPart = event.results[i][0].transcript;
        interimTranscript += transcriptPart;
      }
      currentTranscript = interimTranscript;
      setTranscript(interimTranscript);
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      setIsProcessing(false);
    };

    recognition.onend = async () => {
      setIsListening(false);
      
      // If we have a transcript, process it via OpenRouter
      if (currentTranscript.trim()) {
        setIsProcessing(true);
        try {
            const intent = await processVoiceCommand(currentTranscript, currentStep);
            onCommandExecuted(intent);
        } finally {
            setIsProcessing(false);
            setTranscript('');
            currentTranscript = '';
        }
      }
    };

    recognitionRef.current = recognition;
    
    try {
      recognition.start();
      setIsListening(true);
      setTranscript('');
    } catch (e) {
      console.error("Failed to start recognition", e);
    }
  }, [currentStep, onCommandExecuted, transcript]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  }, []);

  return {
    isListening,
    isProcessing,
    transcript,
    startListening,
    stopListening
  };
}
