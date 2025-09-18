import React from 'react';
import LeadsTable from './components/LeadsList/LeadsTable';

function App() {
  console.log('App component is rendering...'); // Added console.log for the App component layer
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
            Mini Seller Console
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Manage your leads and opportunities efficiently
          </p>
        </div>
        <LeadsTable />
      </div>
    </div>
  );
}

export default App;
