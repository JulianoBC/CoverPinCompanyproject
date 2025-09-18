import React, { createContext, useState, useContext, useEffect } from 'react';

// Create context
export const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [opportunities, setOpportunities] = useState(() => {
    // Load opportunities from localStorage on initialization
    const saved = localStorage.getItem('opportunities');
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Save opportunities to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('opportunities', JSON.stringify(opportunities));
  }, [opportunities]);

  // Function to load leads from JSON with simulated latency
  const loadLeads = async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate network latency as per requirements (no backend required)
      await new Promise(resolve => setTimeout(resolve, 800)); // 800ms delay to simulate network latency

      // Assuming leads.json is in the public folder or accessible via a direct path
      // For Vite, assets in public folder are served at the root
      const response = await fetch('/leads.json'); // Adjust path if needed
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setLeads(data);
    } catch (err) {
      setError(err.message);
      setLeads([]); // Clear leads on error
    } finally {
      setLoading(false);
    }
  };

  // Function to add an opportunity
  const addOpportunity = (opportunity) => {
    setOpportunities((prevOpportunities) => [...prevOpportunities, opportunity]);
  };

  // Function to update a lead
  const updateLead = (updatedLead) => {
    setLeads((prevLeads) =>
      prevLeads.map((lead) =>
        lead.id === updatedLead.id ? updatedLead : lead
      )
    );
  };

  // Function to delete a lead (for future use)
  const deleteLead = (leadId) => {
    setLeads((prevLeads) => prevLeads.filter((lead) => lead.id !== leadId));
  };

  // Function to clear all opportunities
  const clearOpportunities = () => {
    setOpportunities([]);
  };

  return (
    <AppContext.Provider value={{
      leads,
      setLeads,
      opportunities,
      setOpportunities,
      loading,
      error,
      loadLeads,
      addOpportunity,
      updateLead,
      deleteLead,
      clearOpportunities
    }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the context
export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
