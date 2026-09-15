import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export const PhysicianDashboard = ({ consultationId }: { consultationId: string }) => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<any>(null);

  const generateSummary = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('generate-summary', {
        body: { consultationId }
      });

      if (error) throw error;
      setSummary(data.summary);
    } catch (err) {
      console.error(err);
      alert("Error generating summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-xl shadow-sm bg-white max-w-2xl mx-auto mt-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">Physician Dashboard</h3>
        <button 
          onClick={generateSummary}
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50 text-sm"
        >
          {loading ? 'Generating...' : 'Generate Clinical Summary'}
        </button>
      </div>

      {summary && (
        <div className="space-y-3 mt-4 text-sm">
          <div className="p-3 bg-gray-50 border rounded-md">
            <span className="font-bold text-gray-700 block mb-1">Chief Complaint</span>
            {summary.chief_complaint || 'N/A'}
          </div>
          <div className="p-3 bg-gray-50 border rounded-md">
            <span className="font-bold text-gray-700 block mb-1">History of Present Illness</span>
            {summary.history_of_present_illness || 'N/A'}
          </div>
          <div className="p-3 bg-gray-50 border rounded-md">
            <span className="font-bold text-gray-700 block mb-1">Past Medical/Surgical</span>
            {summary.past_medical_surgical || 'N/A'}
          </div>
          <div className="p-3 bg-gray-50 border rounded-md">
            <span className="font-bold text-gray-700 block mb-1">Medications & Allergies</span>
            {summary.medications_and_allergies || 'N/A'}
          </div>
          <div className="p-3 bg-gray-50 border rounded-md">
            <span className="font-bold text-gray-700 block mb-1">Investigations (OCR)</span>
            {summary.investigations || 'N/A'}
          </div>
        </div>
      )}
      {!summary && !loading && (
        <div className="text-gray-400 text-sm text-center py-4">
          Click generate to compile the conversation and document data.
        </div>
      )}
    </div>
  );
};
