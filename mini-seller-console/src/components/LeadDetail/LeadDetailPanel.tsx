import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: string;
}

interface LeadDetailPanelProps {
  lead: Lead;
  onClose: () => void;
  onSave: (updatedLead: Lead) => void;
}

const LeadDetailPanel: React.FC<LeadDetailPanelProps> = ({ lead, onClose, onSave }) => {
  const [editedLead, setEditedLead] = useState<Lead>(lead);
  const [errors, setErrors] = useState<{email?: string}>({});
  const [isSaving, setIsSaving] = useState(false);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSave = async () => {
    // Validate email
    if (!validateEmail(editedLead.email)) {
      setErrors({ email: 'Please enter a valid email address' });
      return;
    }

    setErrors({});
    setIsSaving(true);
    
    try {
      // Simulate API call with latency as per requirements
      await new Promise(resolve => setTimeout(resolve, 600)); // 600ms delay to simulate API latency
      onSave(editedLead);
      onClose();
    } catch (error) {
      setErrors({ email: 'Failed to save changes' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedLead(lead);
    setErrors({});
    onClose();
  };

  const handleInputChange = (field: keyof Lead, value: string | number) => {
    setEditedLead(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (field === 'email' && errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-sm md:w-96 bg-white dark:bg-gray-800 shadow-xl z-50 p-6 overflow-y-auto">
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Lead Details</h2>
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors duration-200"
          title="Close"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
          <p className="mt-1 text-gray-900 dark:text-white">{editedLead.name}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Company</label>
          <p className="mt-1 text-gray-900 dark:text-white">{editedLead.company}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
          <input
            type="email"
            value={editedLead.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            className={`mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white ${
              errors.email ? 'border-red-300 dark:border-red-500' : 'border-gray-300 dark:border-gray-600'
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
          <div className="mt-1">
            <select
              value={editedLead.status}
              onChange={(e) => handleInputChange('status', e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Converted">Converted</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Score</label>
          <div className="mt-1 flex items-center">
            <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
              <div
                className="bg-indigo-600 h-2.5 rounded-full"
                style={{ width: `${editedLead.score}%` }}
              ></div>
            </div>
            <span className="ml-2 text-sm text-gray-900 dark:text-white">{editedLead.score}%</span>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-end">
        <button
          type="button"
          onClick={handleCancel}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className="ml-3 inline-flex justify-center items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-colors duration-200"
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
};

export default LeadDetailPanel;
