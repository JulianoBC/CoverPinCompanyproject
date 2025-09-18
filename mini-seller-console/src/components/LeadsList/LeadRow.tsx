import React, { useState } from 'react';
import { EyeIcon, ArrowRightIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: string;
}

interface LeadRowProps {
  lead: Lead;
  onView: (lead: Lead) => void;
  onConvert: (lead: Lead) => void;
  onStatusChange?: (leadId: number, newStatus: string) => void;
  currentFilter: string;
}

const LeadRow: React.FC<LeadRowProps> = ({ lead, onView, onConvert, onStatusChange, currentFilter }) => {
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const statusOptions = ['New', 'Contacted', 'Qualified', 'Converted'];

  const handleStatusClick = () => {
    if (currentFilter === 'all' && onStatusChange) {
      setShowStatusDropdown(!showStatusDropdown);
    }
  };

  const handleStatusSelect = (newStatus: string) => {
    if (onStatusChange) {
      onStatusChange(lead.id, newStatus);
    }
    setShowStatusDropdown(false);
  };

  const getNextStatus = (currentStatus: string) => {
    const currentIndex = statusOptions.indexOf(currentStatus);
    const nextIndex = (currentIndex + 1) % statusOptions.length;
    return statusOptions[nextIndex];
  };

  const handleQuickStatusChange = () => {
    if (currentFilter === 'all' && onStatusChange) {
      const nextStatus = getNextStatus(lead.status);
      onStatusChange(lead.id, nextStatus);
    }
  };

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">
      <td className="px-6 py-4">
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {lead.name}
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-gray-900 dark:text-gray-100">
          {lead.company}
        </div>
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-gray-900 dark:text-gray-100">
          {lead.score}
        </div>
      </td>
      <td className="px-6 py-4 relative">
        <div className="relative">
          <span
            className={`px-2 py-1 text-xs leading-5 font-semibold rounded-full cursor-pointer transition-all duration-200 ${
              lead.status === 'New' ? 'bg-blue-500 text-white hover:bg-blue-600' :
              lead.status === 'Contacted' ? 'bg-yellow-500 text-white hover:bg-yellow-600' :
              lead.status === 'Qualified' ? 'bg-green-500 text-white hover:bg-green-600' :
              lead.status === 'Converted' ? 'bg-purple-500 text-white hover:bg-purple-600' :
              'bg-gray-500 text-white hover:bg-gray-600'
            } ${currentFilter === 'all' ? 'hover:shadow-md' : ''}`}
            onClick={currentFilter === 'all' ? handleStatusClick : undefined}
            title={currentFilter === 'all' ? 'Click to change status' : lead.status}
          >
            {lead.status}
            {currentFilter === 'all' && (
              <ChevronDownIcon className="inline w-3 h-3 ml-1" />
            )}
          </span>

          {/* Status Dropdown */}
          {showStatusDropdown && currentFilter === 'all' && (
            <div className="absolute z-10 mt-1 w-32 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-md shadow-lg">
              {statusOptions.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusSelect(status)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-150 ${
                    status === lead.status ? 'bg-gray-50 dark:bg-gray-600 font-medium' : ''
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex space-x-2">
          <button
            onClick={() => onView(lead)}
            className="p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-200 dark:hover:bg-blue-900/20 rounded-md transition-colors duration-200"
            title="View Details"
          >
            <EyeIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => onConvert(lead)}
            className="p-2 text-green-600 hover:text-green-900 hover:bg-green-50 dark:text-green-400 dark:hover:text-green-200 dark:hover:bg-green-900/20 rounded-md transition-colors duration-200"
            title="Convert to Opportunity"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default LeadRow;
