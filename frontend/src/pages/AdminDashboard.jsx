import React, { useState } from 'react';
import DashboardStats from '../components/admin/DashboardStats';
import StudentList from '../components/admin/StudentList';
import RequestManagement from '../components/admin/RequestManagement';

// Importing icons (assuming you're using a library like react-icons)
import { FaChartBar, FaUsers, FaClipboardList } from 'react-icons/fa';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('stats');

  const renderContent = () => {
    switch (activeTab) {
      case 'stats':
        return <DashboardStats />;
      case 'students':
        return <StudentList />;
      case 'requests':
        return <RequestManagement />;
      default:
        return <DashboardStats />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-indigo-800 text-white">
        <div className="p-6">
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        </div>
        <nav className="mt-6">
          {[
            { name: 'Dashboard Stats', icon: FaChartBar, id: 'stats' },
            { name: 'Request Management', icon: FaClipboardList, id: 'requests' },
            { name: 'Student List', icon: FaUsers, id: 'students' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center px-6 py-3 w-full ${
                activeTab === item.id ? 'bg-indigo-900' : 'hover:bg-indigo-700'
              }`}
            >
              <item.icon className="mr-3" />
              {item.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-y-auto">
        <header className="bg-white shadow">
          <div className="px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-800">
              {activeTab === 'stats' && 'Dashboard Statistics'}
              {activeTab === 'students' && 'Student Management'}
              {activeTab === 'requests' && 'Concession Requests'}
            </h2>
          </div>
        </header>
        <main className="p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;

