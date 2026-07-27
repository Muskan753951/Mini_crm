import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import aiService from '../../services/aiService.js';
import MessageCard from './MessageCard.jsx';
import { FiX, FiMail, FiMessageSquare, FiRefreshCw, FiCpu, FiAlertTriangle } from 'react-icons/fi';

const FollowUpModal = ({ isOpen, onClose, lead }) => {
  const { token } = useAuth();
  const [emailContent, setEmailContent] = useState('');
  const [whatsappContent, setWhatsappContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchAIContent = async () => {
    if (!lead?._id) return;
    setLoading(true);
    setError('');
    try {
      const response = await aiService.generateFollowUp(token, lead._id);
      if (response.success && response.data) {
        setEmailContent(response.data.email);
        setWhatsappContent(response.data.whatsapp);
      } else {
        setError(response.message || 'Failed to generate content from AI.');
      }
    } catch (err) {
      console.error('AI generate stats error:', err);
      setError(
        err.response?.data?.message ||
        'Gemini API request failed. Ensure GEMINI_API_KEY is configured in backend environment variables.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && lead?._id) {
      fetchAIContent();
    }
  }, [isOpen, lead?._id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-5xl rounded-2xl bg-white p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200 my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
              <FiCpu className="text-xl" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 tracking-tight">AI Follow-up Generator</h3>
              <p className="text-xs text-gray-400">Lead: <span className="font-semibold text-gray-700">{lead?.name}</span> ({lead?.company})</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition"
            disabled={loading}
          >
            <FiX className="text-xl" />
          </button>
        </div>

        {/* Content Pane */}
        {loading ? (
          /* Loading Visuals */
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-650 border-t-transparent"></div>
            <div className="text-center">
              <p className="text-sm font-semibold text-gray-800">Generating follow-up templates...</p>
              <p className="text-xs text-gray-400 mt-1">Analyzing lead information and prompting Gemini AI</p>
            </div>
          </div>
        ) : error ? (
          /* Failures / Retries Visuals */
          <div className="rounded-2xl border border-red-100 bg-red-50/20 p-8 text-center my-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-red-100 text-red-600 mb-4">
              <FiAlertTriangle className="text-xl" />
            </div>
            <h4 className="text-sm font-bold text-gray-900 mb-1">AI Generation Failure</h4>
            <p className="text-xs text-gray-500 max-w-md mx-auto mb-6">{error}</p>
            <div className="flex justify-center space-x-3">
              <button
                onClick={onClose}
                className="rounded-xl border border-gray-250 py-2.5 px-4 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Close Dialog
              </button>
              <button
                onClick={fetchAIContent}
                className="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition"
              >
                <FiRefreshCw className="text-sm" />
                <span>Retry Message Generation</span>
              </button>
            </div>
          </div>
        ) : (
          /* Loaded side-by-side cards */
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Email output */}
              <MessageCard
                title="Professional Email Template"
                value={emailContent}
                onChange={setEmailContent}
                icon={FiMail}
                colorScheme="indigo"
              />

              {/* WhatsApp output */}
              <MessageCard
                title="Professional WhatsApp Message"
                value={whatsappContent}
                onChange={setWhatsappContent}
                icon={FiMessageSquare}
                colorScheme="green"
              />
            </div>

            {/* Action controls footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button
                onClick={fetchAIContent}
                disabled={loading}
                className="inline-flex items-center space-x-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-55 shadow-sm transition disabled:opacity-50"
              >
                <FiRefreshCw className="text-base" />
                <span>Regenerate Suggestions</span>
              </button>
              
              <button
                onClick={onClose}
                className="rounded-xl bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FollowUpModal;
