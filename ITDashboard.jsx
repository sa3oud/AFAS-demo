import React, { useState } from 'react';

const ITDashboard = () => {
  // Mocking the data we generated from the Python script
  const [employees, setEmployees] = useState([
    {
      id: 1001,
      name: 'Jan Jansen',
      department: 'Schoonmaak',
      startDate: '2026-04-01',
      statusM365: 'Pending',
      statusHardware: 'Assigned',
    },
    {
      id: 1002,
      name: 'Sanne De Vries',
      department: 'IT Management',
      startDate: '2026-04-15',
      statusM365: 'Active',
      statusHardware: 'Pending',
    }
  ]);

  const handleProvision = (id, name) => {
    alert(`Triggering n8n Webhook to provision M365 account for ${name}...`);
    // In production: fetch('your-n8n-webhook-url', { method: 'POST', body: JSON.stringify({ id }) })
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">IT Provisioning Center</h1>
            <p className="text-sm text-gray-500 mt-1">Automated sync via AFAS ERP API</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition">
            ⟳ Force AFAS Sync
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium">Pending M365 Setups</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">1</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-gray-500 text-sm font-medium">New Hires (Next 30 Days)</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">2</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-gray-500 text-sm font-medium">AFAS API Status</h3>
              <p className="text-xl font-bold text-green-600 mt-2">● Online</p>
            </div>
            <span className="text-xs text-gray-400">Last sync: Just now</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs uppercase text-gray-500">
                <th className="px-6 py-4 font-medium">Employee</th>
                <th className="px-6 py-4 font-medium">Department</th>
                <th className="px-6 py-4 font-medium">Start Date</th>
                <th className="px-6 py-4 font-medium">M365 Account</th>
                <th className="px-6 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {employees.map((emp) => (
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
                  <td className="px-6 py-4 text-sm text-gray-600">{emp.startDate}</td>
                  <td className="px-6 py-4">
                    {emp.statusM365 === 'Active' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Active
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Pending Setup
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {emp.statusM365 === 'Pending' ? (
                      <button 
                        onClick={() => handleProvision(emp.id, emp.name)}
                        className="text-blue-600 hover:text-blue-900 text-sm font-medium"
                      >
                        Provision User ⚡
                      </button>
                    ) : (
                      <span className="text-gray-400 text-sm">Provisioned</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ITDashboard;
