import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export const ChatInterface = ({ consultationId }: { consultationId: string }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: string, content: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: 'patient', content: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('process-conversation', {
        body: { consultationId, message: userMsg.content }
      });

      if (error) throw error;
      
      const aiMsg = { role: 'ai', content: data.message };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error("Error invoking edge function:", err);
      setMessages((prev) => [...prev, { role: 'system', content: `Error connecting to AI backend: ${err?.message || JSON.stringify(err)}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[500px] max-w-2xl mx-auto border rounded-xl overflow-hidden shadow-sm bg-white">
      <div className="bg-blue-600 p-4 text-white font-semibold">
        MediKiosk AI Assistant
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto bg-gray-50 flex flex-col gap-3">
        {messages.length === 0 && (
          <div className="text-gray-400 text-center mt-10">
            Describe your chief complaint to begin the consultation.
          </div>
        )}
        {messages.map((msg, idx) => (
          <div key={idx} className={`p-3 rounded-lg max-w-[80%] ${msg.role === 'patient' ? 'bg-blue-100 self-end' : 'bg-gray-200 self-start'}`}>
            <span className="font-bold text-xs uppercase block text-gray-500 mb-1">{msg.role}</span>
            {msg.content}
          </div>
        ))}
        {loading && <div className="text-gray-400 italic">AI is typing...</div>}
      </div>

      <div className="p-4 border-t flex gap-2">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="I have been experiencing a headache..." 
          className="flex-1 p-2 border rounded-md focus:outline-blue-500"
        />
        <button 
          onClick={sendMessage} 
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
};
