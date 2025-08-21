// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchDashboardStats } from '../../features/admin/adminSlice';

// const DashboardStats = () => {
//   const dispatch = useDispatch();
//   const { stats, recentRequests, isLoading, isError, message } = useSelector((state) => state.admin);

//   useEffect(() => {
//     dispatch(fetchDashboardStats());
//   }, [dispatch]);

//   if (isLoading) return <p>Loading...</p>;
//   if (isError) return <p>Error: {message}</p>;

//   return (
//     <div>
//       <h2>Admin Dashboard</h2>
//       <div>
//         <p>Total Students: {stats?.totalStudents || 0}</p>
//         <p>Pending Requests: {stats?.pendingRequests || 0}</p>
//         <p>Approved Requests: {stats?.approvedRequests || 0}</p>
//         <p>Rejected Requests: {stats?.rejectedRequests || 0}</p>
//       </div>
//       <h3>Recent Requests</h3>
//       <ul>
//         {recentRequests?.map((request) => (
//           <li key={request._id}>
//             <strong>Student:</strong> {request.student.name} - <strong>Status:</strong> {request.status}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default DashboardStats;




import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../../features/admin/adminSlice';
import { FaUserGraduate, FaClipboardList, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const DashboardStats = () => {
  const dispatch = useDispatch();
  const { stats, recentRequests, isLoading, isError, message } = useSelector((state) => state.admin);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={message} />;

  return (
    <div className="bg-gray-100 min-h-screen p-8 font-sans">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={FaUserGraduate} title="Total Students" value={stats?.totalStudents || 0} color="bg-blue-500" />
        <StatCard icon={FaClipboardList} title="Pending Requests" value={stats?.pendingRequests || 0} color="bg-yellow-500" />
        <StatCard icon={FaCheckCircle} title="Approved Requests" value={stats?.approvedRequests || 0} color="bg-green-500" />
        <StatCard icon={FaTimesCircle} title="Rejected Requests" value={stats?.rejectedRequests || 0} color="bg-red-500" />
      </div>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recent Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="px-4 py-2 text-left">Student</th>
                <th className="px-4 py-2 text-left">Status</th>
                <th className="px-4 py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentRequests?.map((request) => (
                <tr key={request._id} className="border-b border-gray-200 hover:bg-gray-100">
                  <td className="px-4 py-2">{request.student?.name}</td>
                  <td className="px-4 py-2">
                    <StatusBadge status={request.status} />
                  </td>
                  <td className="px-4 py-2">{new Date(request.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, title, value, color }) => (
  <div className={`${color} rounded-lg shadow-lg p-6 text-white`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm uppercase font-semibold mb-1 opacity-80">{title}</p>
        <p className="text-3xl font-bold">{value}</p>
      </div>
      <Icon className="text-4xl opacity-80" />
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status.toLowerCase()]}`}>
      {status}
    </span>
  );
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

const ErrorMessage = ({ message }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
    <strong className="font-bold">Error: </strong>
    <span className="block sm:inline">{message}</span>
  </div>
);

export default DashboardStats;

