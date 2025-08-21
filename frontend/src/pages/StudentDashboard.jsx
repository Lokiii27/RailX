// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchProfile, fetchRequests, reset } from '../features/student/studentSlice';
// import ProfileForm from '../components/student/ProfileForm';
// import RequestForm from '../components/student/RequestForm';

// const StudentDashboard = () => {
//   const dispatch = useDispatch();
//   const { profile, requests, isLoading, isError, message } = useSelector((state) => state.student);

//   useEffect(() => {
//     dispatch(fetchProfile());
//     dispatch(fetchRequests());

//     return () => {
//       dispatch(reset());
//     };
//   }, [dispatch]);

//   if (isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (isError) {
//     return <p>Error: {message}</p>;
//   }

//   return (
//     <div>
//       <h1>Student Dashboard</h1>
//       {profile && (
//         <div>
//           <h2>Welcome, {profile.name}</h2>
//           <p>Roll Number: {profile.studentDetails?.rollNumber}</p>
//         </div>
//       )}
//       <ProfileForm />
//       <RequestForm />
//       <h3>Concession Requests</h3>
//       <ul>
//         {requests.map((request) => (
//           <li key={request._id}>
//             <strong>From:</strong> {request.from} - <strong>To:</strong> {request.to} -{' '}
//             <strong>Reason:</strong> {request.reason}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default StudentDashboard;




import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfile, fetchRequests, reset } from '../features/student/studentSlice';
import ProfileForm from '../components/student/ProfileForm';
import RequestForm from '../components/student/RequestForm';
import { FaUser, FaClipboardList, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';

const StudentDashboard = () => {
  const dispatch = useDispatch();
  const { profile, requests, isLoading, isError, message } = useSelector((state) => state.student);
  const [activeTab, setActiveTab] = useState('profile');

  useEffect(() => {
    dispatch(fetchProfile());
    dispatch(fetchRequests());

    return () => {
      dispatch(reset());
    };
  }, [dispatch]);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (isError) {
    return <ErrorMessage message={message} />;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Student Dashboard</h1>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {profile && (
          <div className="bg-white shadow overflow-hidden sm:rounded-lg mb-6">
            <div className="px-4 py-5 sm:px-6">
              <h2 className="text-2xl font-semibold text-gray-900">Welcome, {profile.name}</h2>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">Roll Number: {profile.studentDetails?.rollNumber}</p>
            </div>
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/4">
            <nav className="space-y-1">
              <NavButton
                active={activeTab === 'profile'}
                onClick={() => setActiveTab('profile')}
                icon={FaUser}
              >
                Profile
              </NavButton>
              <NavButton
                active={activeTab === 'requests'}
                onClick={() => setActiveTab('requests')}
                icon={FaClipboardList}
              >
                Concession Requests
              </NavButton>
            </nav>
          </div>
          <div className="w-full md:w-3/4">
            {activeTab === 'profile' && (
              <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <ProfileForm />
                </div>
              </div>
            )}
            {activeTab === 'requests' && (
              <div className="space-y-6">
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <RequestForm />
                  </div>
                </div>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Your Concession Requests</h3>
                    <RequestList requests={requests} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const NavButton = ({ children, active, onClick, icon: Icon }) => (
  <button
    onClick={onClick}
    className={`${
      active
        ? 'bg-gray-100 text-gray-900'
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    } group w-full flex items-center px-3 py-2 text-sm font-medium rounded-md`}
  >
    <Icon
      className={`${
        active ? 'text-gray-500' : 'text-gray-400 group-hover:text-gray-500'
      } flex-shrink-0 -ml-1 mr-3 h-6 w-6`}
    />
    {children}
  </button>
);

// const RequestList = ({ requests }) => (
//   <ul className="divide-y divide-gray-200">
//     {requests.map((request) => (
//       <li key={request._id} className="py-4">
//         <div className="flex space-x-3">
//           <div className="flex-1 space-y-1">
//             <div className="flex items-center justify-between">
//               <h3 className="text-sm font-medium">{request.from} - {request.to}</h3>
//               <StatusBadge status={request.status} />
//             </div>
//             <p className="text-sm text-gray-500">{request.reason}</p>
//           </div>
//         </div>
//       </li>
//     ))}
//   </ul>
// );


const RequestList = ({ requests }) => (
  <ul className="divide-y divide-gray-200">
    {requests.map((request) => (
      <li key={request._id} className="py-4">
        <div className="flex space-x-3">
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">
                {request.from} - {request.to}
              </h3>
              <StatusBadge status={request.status} />
            </div>
            <p className="text-sm text-gray-500">{request.reason}</p>

            {request.status === 'approved' ? (
              <div className="mt-2">
                {request.pdfUrl ? (
                  <a
                    href={request.pdfUrl} // Ensure `pdfUrl` is a valid, accessible URL
                    className="text-blue-500 hover:text-blue-700 underline"
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    View/Download Approval Slip
                  </a>
                ) : (
                  <p className="text-sm text-gray-500">Approval slip is not available yet.</p>
                )}
              </div>
            ) : (
              <p className="mt-2 text-sm text-gray-500">Soon to be approved</p>
            )}
          </div>
        </div>
      </li>
    ))}
  </ul>
);




const StatusBadge = ({ status }) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[status.toLowerCase()]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-screen">
    <FaSpinner className="animate-spin text-4xl text-blue-500" />
  </div>
);

const ErrorMessage = ({ message }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mx-auto max-w-2xl mt-8" role="alert">
    <div className="flex items-center">
      <FaExclamationTriangle className="mr-2" />
      <p className="font-bold">Error</p>
    </div>
    <p className="mt-2">{message}</p>
  </div>
);

export default StudentDashboard;

