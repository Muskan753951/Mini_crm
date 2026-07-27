import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import leadService from '../services/leadService.js';
import SearchBar from '../components/SearchBar.jsx';
import StatusFilter from '../components/StatusFilter.jsx';
import EmptyState from '../components/EmptyState.jsx';
import LeadTable from '../components/LeadTable.jsx';
import LeadModal from '../components/LeadModal.jsx';
import DeleteConfirmation from '../components/DeleteConfirmation.jsx';
import FollowUpModal from '../components/ai/FollowUpModal.jsx';
import Pagination from '../components/Pagination.jsx';
import { FiPlus, FiAlertTriangle, FiRefreshCw, FiInfo } from 'react-icons/fi';

const Leads = () => {
  const { token } = useAuth();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Search & Filter state
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  // Pagination state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);

  // Selected Lead state for Edit/Delete/View details
  const [selectedLead, setSelectedLead] = useState(null);

  // Modals visibility toggles
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isFollowUpOpen, setIsFollowUpOpen] = useState(false);

  // Operation loading state (e.g. creating/deleting loaders)
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch leads from API
  const fetchLeads = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 10 };
      if (search) params.search = search;
      if (status && status !== 'All') params.status = status;

      const data = await leadService.getLeads(token, params);
      if (data.success) {
        setLeads(data.data);
        setTotalPages(data.totalPages || 1);
        setTotalRecords(data.totalRecords || 0);
      } else {
        setError(data.message || 'Failed to retrieve leads.');
      }
    } catch (err) {
      console.error('Fetch leads error:', err);
      setError('Connection to backend failed. Please verify the API server is active.');
    } finally {
      setLoading(false);
    }
  };

  // Reset page and refetch when search or status filters change
  useEffect(() => {
    if (page !== 1) {
      setPage(1);
    } else {
      fetchLeads();
    }
  }, [search, status]);

  // Re-fetch when page changes
  useEffect(() => {
    fetchLeads();
  }, [page]);

  // Create lead handler
  const handleAddSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      const response = await leadService.createLead(token, formData);
      if (response.success) {
        setIsAddOpen(false);
        fetchLeads(); // refresh
      } else {
        alert(response.message || 'Failed to create lead.');
      }
    } catch (err) {
      console.error('Create lead error:', err);
      alert(err.response?.data?.message || 'Error creating lead. Ensure email is unique.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Edit lead handler
  const handleEditSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      const response = await leadService.updateLead(token, selectedLead._id, formData);
      if (response.success) {
        setIsEditOpen(false);
        setSelectedLead(null);
        fetchLeads(); // refresh
      } else {
        alert(response.message || 'Failed to update lead.');
      }
    } catch (err) {
      console.error('Update lead error:', err);
      alert(err.response?.data?.message || 'Error updating lead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete lead handler
  const handleDeleteConfirm = async () => {
    setIsSubmitting(true);
    try {
      const response = await leadService.deleteLead(token, selectedLead._id);
      if (response.success) {
        setIsDeleteOpen(false);
        setSelectedLead(null);
        fetchLeads(); // refresh
      } else {
        alert(response.message || 'Failed to delete lead.');
      }
    } catch (err) {
      console.error('Delete lead error:', err);
      alert(err.response?.data?.message || 'Error deleting lead.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // View lead helper
  const openViewModal = (lead) => {
    setSelectedLead(lead);
    setIsViewOpen(true);
  };

  // Edit lead helper
  const openEditModal = (lead) => {
    setSelectedLead(lead);
    setIsEditOpen(true);
  };

  // Delete lead helper
  const openDeleteModal = (lead) => {
    setSelectedLead(lead);
    setIsDeleteOpen(true);
  };

  // AI follow-up modal helper
  const openFollowUpModal = (lead) => {
    setSelectedLead(lead);
    setIsFollowUpOpen(true);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Title Header */}
      <div className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Leads Directory</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Create, view, update, and manage your pipeline leads.</p>
        </div>
        <button
          onClick={() => setIsAddOpen(true)}
          className="inline-flex items-center justify-center space-x-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition"
        >
          <FiPlus className="text-base" />
          <span>Add Lead</span>
        </button>
      </div>

      {/* Filtering Row */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-200/80 dark:border-gray-800 shadow-sm gap-4 transition-colors">
        <SearchBar value={search} onChange={setSearch} />
        <StatusFilter value={status} onChange={setStatus} />
      </div>

      {/* Main Table view */}
      {error ? (
        <div className="rounded-2xl border border-red-100 bg-red-50/30 p-8 text-center shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 mb-4">
            <FiAlertTriangle className="text-2xl" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">Failed to Fetch Leads</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">{error}</p>
          <button
            onClick={fetchLeads}
            className="inline-flex items-center space-x-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition"
          >
            <FiRefreshCw className="text-base" />
            <span>Retry Connection</span>
          </button>
        </div>
      ) : leads.length === 0 && !loading ? (
        <EmptyState onAddLead={() => setIsAddOpen(true)} />
      ) : (
        <div className="space-y-4">
          <LeadTable
            leads={leads}
            loading={loading}
            onView={openViewModal}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            onGenerateFollowUp={openFollowUpModal}
          />
          {leads.length > 0 && !loading && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              totalRecords={totalRecords}
              onPageChange={setPage}
              limit={10}
            />
          )}
        </div>
      )}

      {/* Add Lead Modal */}
      <LeadModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add New Lead"
        onSubmit={handleAddSubmit}
        isSubmitting={isSubmitting}
      />

      {/* Edit Lead Modal */}
      {selectedLead && isEditOpen && (
        <LeadModal
          isOpen={isEditOpen}
          onClose={() => {
            setIsEditOpen(false);
            setSelectedLead(null);
          }}
          title="Edit Lead Information"
          initialData={selectedLead}
          onSubmit={handleEditSubmit}
          isSubmitting={isSubmitting}
        />
      )}

      {/* Delete Confirmation Modal */}
      {selectedLead && isDeleteOpen && (
        <DeleteConfirmation
          isOpen={isDeleteOpen}
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedLead(null);
          }}
          onConfirm={handleDeleteConfirm}
          leadName={selectedLead.name}
          isDeleting={isSubmitting}
        />
      )}

      {/* View Lead Details Overlay Modal */}
      {selectedLead && isViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-5">
              <h3 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
                <FiInfo className="text-indigo-650" />
                <span>Lead Profile Card</span>
              </h3>
              <button
                onClick={() => {
                  setIsViewOpen(false);
                  setSelectedLead(null);
                }}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-655 transition"
              >
                &times;
              </button>
            </div>

            {/* Details Grid */}
            <div className="space-y-4 text-sm text-gray-600">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-400">Name</span>
                  <span className="font-semibold text-gray-900">{selectedLead.name}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-400">Company</span>
                  <span className="font-semibold text-gray-900">{selectedLead.company}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-400">Email</span>
                  <span className="text-gray-900 font-mono">{selectedLead.email}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-400">Phone</span>
                  <span className="text-gray-900 font-mono">{selectedLead.phone}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-400">Source</span>
                  <span className="text-gray-900">{selectedLead.source}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold uppercase text-gray-400">Status</span>
                  <span className="inline-flex mt-1 items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
                    {selectedLead.status}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase text-gray-400">Notes</span>
                <p className="mt-1 bg-gray-50 border border-gray-100 rounded-xl p-3 text-gray-700 italic">
                  {selectedLead.notes || 'No notes available for this lead.'}
                </p>
              </div>

              <div className="text-[11px] text-gray-400 border-t border-gray-100 pt-3 flex justify-between">
                <span>Created: {new Date(selectedLead.createdAt).toLocaleString()}</span>
                <span>Owner: {selectedLead.createdBy?.fullName || 'System'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Follow-up Modal */}
      <FollowUpModal
        isOpen={isFollowUpOpen}
        onClose={() => {
          setIsFollowUpOpen(false);
          setSelectedLead(null);
        }}
        lead={selectedLead}
      />
    </div>
  );
};

export default Leads;
