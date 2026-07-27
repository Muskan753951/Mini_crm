import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import leadService from '../services/leadService.js';
import LeadForm from '../components/LeadForm.jsx';
import { FiChevronLeft, FiAlertCircle } from 'react-icons/fi';

const EditLead = () => {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch lead details on load
  useEffect(() => {
    const fetchLead = async () => {
      try {
        const data = await leadService.getLeadById(token, id);
        if (data.success) {
          setLead(data.data);
        } else {
          setError(data.message || 'Failed to retrieve lead data.');
        }
      } catch (err) {
        console.error('Fetch lead details error:', err);
        setError('Connection to server failed. Ensure the server is online.');
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [token, id]);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError('');
    try {
      const response = await leadService.updateLead(token, id, formData);
      if (response.success) {
        navigate('/leads');
      } else {
        setError(response.message || 'Failed to update lead.');
      }
    } catch (err) {
      console.error('Edit Lead error:', err);
      setError(err.response?.data?.message || 'Error occurred while updating lead details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>
          <p className="text-sm font-medium text-gray-500">Loading lead details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      {/* Navigation Link */}
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <Link to="/leads" className="hover:text-indigo-650 flex items-center space-x-1">
          <FiChevronLeft />
          <span>Back to Leads</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 shadow-sm">
        <div className="border-b border-gray-100 pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Edit Lead Info</h2>
          <p className="text-sm text-gray-500 mt-1">Make adjustments to the contact details or status below.</p>
        </div>

        {error && (
          <div className="flex items-center space-x-2 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400 mb-6">
            <FiAlertCircle className="text-lg flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {lead && (
          <LeadForm
            initialData={lead}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            buttonText="Update Lead Details"
          />
        )}
      </div>
    </div>
  );
};

export default EditLead;
