import React, { useState, useEffect, useContext } from 'react';
import LeadRow from './LeadRow';
import LeadDetailPanel from '../LeadDetail/LeadDetailPanel';
import OpportunitiesTable from '../Opportunities/OpportunitiesTable';
import { useAppContext } from '../../context/AppContext'; // Import the context hook

interface Lead {
  id: number;
  name: string;
  company: string;
  email: string;
  source: string;
  score: number;
  status: string;
}

export default function LeadsTable() {
  const { leads, loading, error, loadLeads, addOpportunity, opportunities, updateLead, clearOpportunities } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState<'score' | 'name' | 'company'>('score');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  useEffect(() => {
    // Load leads if not already loaded (e.g., on initial mount)
    if (leads.length === 0 && !error) {
      loadLeads();
    }
  }, [leads, error, loadLeads]); // Depend on leads and error to avoid unnecessary loads

  // Save filter/sort preferences to localStorage when they change
  useEffect(() => {
    localStorage.setItem('leadsSearchTerm', searchTerm);
    localStorage.setItem('leadsStatusFilter', statusFilter);
    localStorage.setItem('leadsSortField', sortField);
    localStorage.setItem('leadsSortDirection', sortDirection);
  }, [searchTerm, statusFilter, sortField, sortDirection]);

  const filteredLeads = leads
    .filter((lead: Lead) => 
      (statusFilter === 'all' || lead.status.toLowerCase() === statusFilter) &&
      (lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
       lead.company.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a: Lead, b: Lead) => { // Added type annotations for sort parameters
      if (sortField === 'score') {
        return sortDirection === 'desc' ? b.score - a.score : a.score - b.score;
      } else if (sortField === 'name') {
        return sortDirection === 'desc' 
          ? b.name.localeCompare(a.name) 
          : a.name.localeCompare(b.name);
      } else {
        return sortDirection === 'desc' 
          ? b.company.localeCompare(a.company) 
          : a.company.localeCompare(b.company);
      }
    });

  const handleSort = (field: 'score' | 'name' | 'company') => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'desc' ? 'asc' : 'desc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const handleConvertLead = (lead: Lead) => { // Added type annotation
    // If there's a selected lead being edited, use the updated data from the panel
    // Otherwise, use the lead data passed as parameter
    const leadToConvert = selectedLead && selectedLead.id === lead.id ? selectedLead : lead;

    const newOpportunity = {
      id: Date.now(),
      name: leadToConvert.name,
      stage: 'Qualification',
      amount: Math.floor(Math.random() * 100000) + 10000, // Random amount between 10k and 110k
      accountName: leadToConvert.company,
      createdAt: new Date().toISOString()
    };

    addOpportunity(newOpportunity); // Use context function
    console.log('Converting lead:', leadToConvert);
  };

  const handleSaveLead = (updatedLead: Lead) => { // Added type annotation
    updateLead(updatedLead);
    console.log('Lead updated successfully:', updatedLead);
  };

  const handleStatusChange = (leadId: number, newStatus: string) => {
    // Find the lead and update its status
    const leadToUpdate = leads.find((lead: Lead) => lead.id === leadId);
    if (leadToUpdate) {
      const updatedLead = { ...leadToUpdate, status: newStatus };
      updateLead(updatedLead);
      console.log('Lead status updated:', updatedLead);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-500 p-4 rounded-md">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Leads Table */}
      <div className="bg-white dark:bg-gray-800 shadow rounded-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                placeholder="Search by name or company..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center">
              <label className="mr-2 text-sm text-gray-700 dark:text-gray-300">Status:</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="border border-gray-300 dark:border-gray-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="all">All</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="converted">Converted</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Cards */}
        <div className="block md:hidden">
          {filteredLeads.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No leads found matching your search criteria</p>
            </div>
          ) : (
            <div className="space-y-4 p-4">
              {filteredLeads.map((lead: Lead) => (
                <div key={lead.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{lead.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{lead.company}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      lead.status === 'New' ? 'bg-blue-500 text-white' :
                      lead.status === 'Contacted' ? 'bg-yellow-500 text-white' :
                      lead.status === 'Qualified' ? 'bg-green-500 text-white' :
                      lead.status === 'Converted' ? 'bg-purple-500 text-white' :
                      'bg-gray-500 text-white'
                    }`}>
                      {lead.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300 mr-2">Score:</span>
                      <span className="font-semibold text-gray-900 dark:text-white">{lead.score}%</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm text-gray-600 dark:text-gray-300 mr-2">Source:</span>
                      <span className="text-sm text-gray-900 dark:text-white">{lead.source}</span>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors duration-200 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      View
                    </button>
                    <button
                      onClick={() => handleConvertLead(lead)}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-3 rounded-md transition-colors duration-200 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      Convert
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Desktop Layout - Table */}
        <div className="hidden md:block overflow-x-auto">
          {filteredLeads.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">No leads found matching your search criteria</p>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort('name')}
                  >
                    <div className="flex items-center">
                      Name
                      {sortField === 'name' && (
                        sortDirection === 'desc' ? ' ▼' : ' ▲'
                      )}
                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort('company')}
                  >
                    <div className="flex items-center">
                      Company
                      {sortField === 'company' && (
                        sortDirection === 'desc' ? ' ▼' : ' ▲'
                      )}
                    </div>
                  </th>
                  <th
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider cursor-pointer"
                    onClick={() => handleSort('score')}
                  >
                    <div className="flex items-center">
                      Score
                      {sortField === 'score' && (
                        sortDirection === 'desc' ? ' ▼' : ' ▲'
                      )}
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {filteredLeads.map((lead: Lead) => (
                  <LeadRow
                    key={lead.id}
                    lead={lead}
                    onView={(selectedLead) => setSelectedLead(selectedLead)}
                    onConvert={(selectedLead) => handleConvertLead(selectedLead)}
                    onStatusChange={handleStatusChange}
                    currentFilter={statusFilter}
                  />
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Lead Detail Panel */}
      {selectedLead && (
        <LeadDetailPanel
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onSave={handleSaveLead}
        />
      )}

      {/* Opportunities Table */}
      <OpportunitiesTable
        opportunities={opportunities}
        onClearOpportunities={clearOpportunities}
      />
    </div>
  );
}
