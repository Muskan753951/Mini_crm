import React from 'react';
import { useForm } from 'react-hook-form';

const LeadForm = ({ onSubmit, initialData = {}, isSubmitting = false, buttonText = 'Save Lead' }) => {
  // Format initial date to YYYY-MM-DD for the HTML5 date input
  const formatInitialDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toISOString().split('T')[0];
    } catch (e) {
      return '';
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: initialData.name || '',
      company: initialData.company || '',
      email: initialData.email || '',
      phone: initialData.phone || '',
      source: initialData.source || '',
      status: initialData.status || 'New',
      notes: initialData.notes || '',
      followUpDate: formatInitialDate(initialData.followUpDate),
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 font-sans">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Full Name *</label>
          <input
            type="text"
            className={`mt-1 block w-full rounded-xl border ${
              errors.name ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-800 focus:ring-indigo-500 focus:border-indigo-500'
            } bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1 shadow-sm transition`}
            placeholder="John Doe"
            {...register('name', { required: 'Name is required' })}
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Company *</label>
          <input
            type="text"
            className={`mt-1 block w-full rounded-xl border ${
              errors.company ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-800 focus:ring-indigo-500 focus:border-indigo-500'
            } bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1 shadow-sm transition`}
            placeholder="Acme Corp"
            {...register('company', { required: 'Company is required' })}
          />
          {errors.company && <p className="mt-1 text-xs text-red-500">{errors.company.message}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address *</label>
          <input
            type="email"
            className={`mt-1 block w-full rounded-xl border ${
              errors.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-800 focus:ring-indigo-500 focus:border-indigo-500'
            } bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1 shadow-sm transition`}
            placeholder="john@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                message: 'Invalid email address format',
              },
            })}
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Phone Number *</label>
          <input
            type="tel"
            className={`mt-1 block w-full rounded-xl border ${
              errors.phone ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-800 focus:ring-indigo-500 focus:border-indigo-500'
            } bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1 shadow-sm transition`}
            placeholder="+1 555-0199"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^\+?[1-9]\d{1,14}$|^[0-9]{10,12}$/,
                message: 'Provide a valid phone number (10 to 15 digits)',
              },
            })}
          />
          {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>}
        </div>

        {/* Source */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Source *</label>
          <input
            type="text"
            className={`mt-1 block w-full rounded-xl border ${
              errors.source ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 dark:border-gray-800 focus:ring-indigo-500 focus:border-indigo-500'
            } bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-1 shadow-sm transition`}
            placeholder="Website, Referral, LinkedIn..."
            {...register('source', { required: 'Source is required' })}
          />
          {errors.source && <p className="mt-1 text-xs text-red-500">{errors.source.message}</p>}
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Status *</label>
          <select
            className="mt-1 block w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-sm transition cursor-pointer"
            {...register('status', { required: 'Status is required' })}
          >
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Closed">Closed</option>
          </select>
        </div>

        {/* Follow-up Date */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Follow-up Date (Optional)</label>
          <input
            type="date"
            className="mt-1 block w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-sm transition cursor-pointer"
            {...register('followUpDate')}
          />
        </div>
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">Notes (Optional)</label>
        <textarea
          rows={3}
          className="mt-1 block w-full rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-2.5 px-3.5 text-sm text-gray-900 dark:text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-sm transition"
          placeholder="Enter lead details, summary, or conversation logs..."
          {...register('notes')}
        />
      </div>

      {/* Submit Action */}
      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-500 shadow-md shadow-indigo-600/10 transition disabled:opacity-50 flex items-center justify-center min-w-[120px]"
        >
          {isSubmitting ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
          ) : (
            buttonText
          )}
        </button>
      </div>
    </form>
  );
};

export default LeadForm;
