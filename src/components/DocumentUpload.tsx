import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export const DocumentUpload = ({ consultationId }: { consultationId: string }) => {
  const [fileUrl, setFileUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleProcess = async () => {
    if (!fileUrl) return;
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('process-document', {
        body: { consultationId, fileUrl, documentType: 'Prescription/Lab Report' }
      });

      if (error) throw error;
      setResult(data.extractedText || "Processed successfully.");
    } catch (err) {
      console.error(err);
      setResult("Error processing document.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-xl shadow-sm bg-white max-w-2xl mx-auto mt-4">
      <h3 className="font-semibold text-lg mb-2">Upload Medical Document</h3>
      <p className="text-sm text-gray-500 mb-4">Paste a publicly accessible image URL of a prescription or lab report for the OCR to analyze.</p>
      
      <div className="flex gap-2 mb-4">
        <input 
          type="text" 
          placeholder="https://example.com/prescription.jpg"
          value={fileUrl}
          onChange={(e) => setFileUrl(e.target.value)}
          className="flex-1 p-2 border rounded-md"
        />
        <button 
          onClick={handleProcess}
          disabled={loading || !fileUrl}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Process Document'}
        </button>
      </div>

      {result && (
        <div className="mt-4 p-3 bg-gray-100 rounded-md text-sm whitespace-pre-wrap">
          <span className="font-bold block mb-1">OCR Result:</span>
          {result}
        </div>
      )}
    </div>
  );
};
