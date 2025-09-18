import React from 'react';
import { TrashIcon } from '@heroicons/react/24/outline';

interface Opportunity {
  id: number;
  name: string;
  stage: string;
  amount?: number;
  accountName: string;
}

interface OpportunitiesTableProps {
  opportunities: Opportunity[];
  onClearOpportunities?: () => void;
}

const OpportunitiesTable: React.FC<OpportunitiesTableProps> = ({ opportunities, onClearOpportunities }) => {
  if (opportunities.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No opportunities yet. Convert leads to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Opportunities</h3>
          {onClearOpportunities && opportunities.length > 0 && (
            <button
              onClick={onClearOpportunities}
              className="inline-flex items-center px-3 py-1.5 border border-red-300 dark:border-red-600 text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 text-sm font-medium rounded-md transition-colors duration-200"
              title="Clear all opportunities"
            >
              <TrashIcon className="w-4 h-4 mr-1" />
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Mobile Layout - Cards */}
      <div className="block md:hidden">
        {opportunities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No opportunities yet. Convert leads to get started!</p>
          </div>
        ) : (
          <div className="space-y-4 p-4">
            {opportunities.map((opportunity) => (
              <div key={opportunity.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{opportunity.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{opportunity.accountName}</p>
                  </div>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    opportunity.stage === 'Qualification' ? 'bg-blue-500 text-white' :
                    opportunity.stage === 'Proposal' ? 'bg-yellow-500 text-white' :
                    opportunity.stage === 'Negotiation' ? 'bg-orange-500 text-white' :
                    opportunity.stage === 'Closed Won' ? 'bg-green-500 text-white' :
                    opportunity.stage === 'Closed Lost' ? 'bg-red-500 text-white' :
                    'bg-gray-500 text-white'
                  }`}>
                    {opportunity.stage}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="text-sm text-gray-600 dark:text-gray-300 mr-2">Amount:</span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {opportunity.amount ? `$${opportunity.amount.toLocaleString()}` : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Layout - Table */}
      <div className="hidden md:block overflow-x-auto">
        {opportunities.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No opportunities yet. Convert leads to get started!</p>
          </div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Account
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Stage
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Amount
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {opportunities.map((opportunity) => (
                <tr key={opportunity.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {opportunity.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 dark:text-gray-100">
                      {opportunity.accountName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      opportunity.stage === 'Qualification' ? 'bg-blue-500 text-white' :
                      opportunity.stage === 'Proposal' ? 'bg-yellow-500 text-white' :
                      opportunity.stage === 'Negotiation' ? 'bg-orange-500 text-white' :
                      opportunity.stage === 'Closed Won' ? 'bg-green-500 text-white' :
                      opportunity.stage === 'Closed Lost' ? 'bg-red-500 text-white' :
                      'bg-gray-500 text-white'
                    }`}>
                      {opportunity.stage}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                    {opportunity.amount ? (
                      <div className="flex items-center">
                        {opportunity.amount.toLocaleString()}
                      </div>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default OpportunitiesTable;
