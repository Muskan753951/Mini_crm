import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import leadService from '../services/leadService.js';
import LeadForm from '../components/LeadForm.jsx';
import { FiChevronLeft, FiAlertCircle } from 'react-icons/fi';

const AddLead = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setError('');
    try {
      const response = await leadService.createLead(token, formData);
      if (response.success) {
        navigate('/leads');
      } else {
        setError(response.message || 'Failed to create lead.');
      }
    } catch (err) {
      console.error('Add Lead error:', err);
      setError(err.response?.data?.message || 'Error occurred while creating lead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 font-sans">
      {/* Navigation header */}
      <div className="flex items-center space-x-2 text-sm text-gray-500">
        <Link to="/leads" className="hover:text-indigo-650 flex items-center space-x-1">
          <FiChevronLeft />
          <span>Back to Leads</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 p-8 shadow-sm">
        <div className="border-b border-gray-100 pb-4 mb-6">
          <h2 className="text-xl font-bold text-gray-900">Add New Lead Profile</h2>
          <p className="text-sm text-gray-500 mt-1">Please enter the contact details and pipeline status of the new lead.</p>
        </div>

        {error && (
          <div className="flex items-center space-x-2 rounded-xl bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400 mb-6">
            <FiAlertCircle className="text-lg flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <LeadForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          buttonText="Create Lead"
        />
      </div>
    </div>
  );
};

export default AddLead;
