import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabaseClient';
import { speakText, stopSpeaking } from '../utils/audio';
import { LanguageCode } from '../types';
import { useVoiceCommand } from '../utils/voiceCommand';
import type { VoiceCommandIntent } from '../utils/openRouterService';

interface KioskAssistantWidgetProps {
  language: LanguageCode;
  currentStep?: number;
  onVoiceIntent?: (intent: VoiceCommandIntent) => void;
}

export const KioskAssistantWidget: React.FC<KioskAssistantWidgetProps> = ({ language, currentStep = 1, onVoiceIntent }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; text: string }[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { isListening, isProcessing, transcript, startListening, stopListening } = useVoiceCommand(currentStep, (intent) => {
    // Forward the intent up to App.tsx
    if (onVoiceIntent) {
      onVoiceIntent(intent);
    }
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Welcome greeting
  useEffect(() => {
    if (!hasGreeted) {
      setHasGreeted(true);
      const greeting = language === 'hi' 
        ? "नमस्ते! मैं आपका सहायक एजेंट हूँ। मैं आपकी कैसे मदद कर सकता हूँ?" 
        : "Hello! I am your helper agent. How can I assist you today?";
        
      setMessages([{ role: 'assistant', text: greeting }]);
      speakText(greeting, language);
    }
  }, [hasGreeted, language]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('kiosk-assistant', {
        body: { message: userMessage, language }
      });

      if (error) throw error;

      const aiText = data.response;
      setMessages(prev => [...prev, { role: 'assistant', text: aiText }]);
      speakText(aiText, language);
    } catch (err) {
      console.error("Helper agent error:", err);
      const errorMsg = "Sorry, I am having trouble connecting right now.";
      setMessages(prev => [...prev, { role: 'assistant', text: errorMsg }]);
      speakText(errorMsg, language);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-indigo-100 w-80 sm:w-96 overflow-hidden mb-4 animate-fade-in transition-all">
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-4 flex justify-between items-center text-white">
            <div className="flex items-center space-x-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              <h3 className="font-bold">MediKiosk Assistant</h3>
            </div>
            <button onClick={() => { setIsOpen(false); stopSpeaking(); }} className="text-white hover:text-indigo-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Chat History */}
          <div className="h-72 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white text-slate-800 border shadow-sm rounded-bl-none'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-500 border shadow-sm p-3 rounded-2xl rounded-bl-none text-sm flex space-x-2 items-center">
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Voice Command Feedback Area */}
          {(isListening || isProcessing) && (
            <div className="px-4 py-2 bg-indigo-50 text-xs text-indigo-700 flex justify-between items-center border-t border-indigo-100">
              <span className="animate-pulse">
                {isListening ? "Listening... Speak now." : "Processing voice command..."}
              </span>
              {transcript && <span className="truncate ml-2 max-w-[150px] italic">"{transcript}"</span>}
            </div>
          )}

          {/* Input Area */}
          <div className="p-3 bg-white border-t flex space-x-2 items-center">
            <button
              onClick={isListening ? stopListening : startListening}
              className={`p-2 rounded-full transition-colors focus:outline-none ${
                isListening 
                  ? 'bg-red-500 text-white animate-pulse shadow-md shadow-red-200' 
                  : 'bg-indigo-100 text-indigo-600 hover:bg-indigo-200'
              }`}
              title="Use voice command"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask for help..."
              className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </button>
          </div>
        </div>
      )}

      {/* Floating Buttons */}
      <div className="flex flex-col space-y-3 items-center">
        {/* Dedicated Voice Button (Always visible when chat is closed) */}
        {!isOpen && (
          <button
            onClick={isListening ? stopListening : startListening}
            className={`p-4 rounded-full shadow-2xl transform hover:scale-105 transition-all flex items-center justify-center ${
              isListening
                ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse shadow-red-500/50'
                : 'bg-white hover:bg-slate-100 text-indigo-600 shadow-slate-300/50 border border-slate-100'
            }`}
            title="Start Voice Command"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
          </button>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white p-4 rounded-full shadow-2xl shadow-indigo-500/50 transform hover:scale-105 transition-all flex items-center justify-center group"
        >
          {isOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
          )}
        </button>
      </div>
    </div>
  );
};
