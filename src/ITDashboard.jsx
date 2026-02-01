import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:8000/api';

const ITDashboard = () => {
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
      alert("Successfully synced with AFAS ERP API!");
      fetchEmployees(); // Refresh table
    } catch (error) {
      alert("Error syncing data.");
    }
  };

  const handleProvision = async (id, name) => {
    try {
      await fetch(`${API_BASE_URL}/provision/${id}`, { method: 'POST' });
      alert(`Provisioned M365 account for ${name} successfully!`);
      fetchEmployees(); // Refresh table to show 'Active'
    } catch (error) {
      alert("Error provisioning user.");
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading IT Database...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">IT Provisioning Center</h1>
            <p className="text-sm text-gray-500 mt-1">Connected to AFAS GetConnectors via FastAPI</p>
          </div>
          <button 
            onClick={handleSync}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            ⟳ Fetch Latest from AFAS
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500">
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Start Date</th>
                <th className="px-6 py-4 font-medium">M365 Status</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {employees.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-8 text-gray-400">No data. Click Fetch Latest to pull from AFAS.</td></tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{emp.name}</div>
                      <div className="text-xs text-gray-500">ID: {emp.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {emp.department}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{emp.start_date}</td>
                    <td className="px-6 py-4">
                      {emp.m365_status === 'Active' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Active</span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {emp.m365_status === 'Pending' ? (
                        <button 
                          onClick={() => handleProvision(emp.id, emp.name)}
                          className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                        >
                          Provision M365 ⚡
                        </button>
                      ) : (
                        <span className="text-gray-400 text-sm">Completed</span>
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
  );
};

export default ITDashboard;
