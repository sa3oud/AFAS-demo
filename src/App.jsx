import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:8000/api';

const App = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/employees`);
      const data = await response.json();
      setEmployees(data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch employees", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSync = async () => {
    try {
      await fetch(`${API_BASE_URL}/sync`, { method: 'POST' });
      fetchEmployees();
    } catch (error) {
      alert("Error syncing data.");
    }
  };

  const handleProvision = async (id, name) => {
    try {
      await fetch(`${API_BASE_URL}/provision/${id}`, { method: 'POST' });
      fetchEmployees();
    } catch (error) {
      alert("Error provisioning user.");
    }
  };

  // Helper to get initials for the avatar
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading IT Database...</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Premium Gradient Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-800 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">IT Provisioning Hub</h1>
            <p className="text-blue-200 mt-2 text-sm font-medium">AFAS Profit API Integration & Automation</p>
          </div>
          <button 
            onClick={handleSync} 
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm backdrop-blur-sm transition-all flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
            Sync with HR
          </button>
        </div>
      </div>

      {/* Main Content Dashboard */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
        <div className="bg-white rounded-xl shadow-xl ring-1 ring-black/5 overflow-hidden">
          
          <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="text-base font-semibold leading-6 text-gray-900">Pending Employee Onboarding</h3>
            <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              {employees.length} Users Synced
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role & Dept</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Start Date</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">M365 Cloud</th>
                  <th className="px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                      <h3 className="mt-2 text-sm font-semibold text-gray-900">No employees found</h3>
                      <p className="mt-1 text-sm text-gray-500">Click "Sync with HR" to pull from the AFAS GetConnector.</p>
                    </td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.id} className="hover:bg-gray-50/50 transition-colors duration-150">
                      
                      {/* Avatar & Name */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 flex-shrink-0 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-700 font-bold text-sm ring-2 ring-white">
                            {getInitials(emp.name)}
                          </div>
                          <div className="ml-4">
                            <div className="font-semibold text-gray-900">{emp.name}</div>
                            <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                              <span>ID: {emp.id}</span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Department Badge */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">
                          {emp.department}
                        </span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 font-medium">
                        {emp.start_date}
                      </td>

                      {/* M365 Status */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        {emp.m365_status === 'Active' ? (
                          <div className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            <span className="text-sm font-medium text-green-700">Provisioned</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <div className="h-2 w-2 rounded-full bg-yellow-400"></div>
                            <span className="text-sm font-medium text-yellow-700">Awaiting Setup</span>
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        {emp.m365_status === 'Pending' ? (
                          <button 
                            onClick={() => handleProvision(emp.id, emp.name)}
                            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
                          >
                            Create M365 Account
                          </button>
                        ) : (
                          <span className="inline-flex items-center justify-center rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-400 cursor-not-allowed">
                            Completed ✓
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
