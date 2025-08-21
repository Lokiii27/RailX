// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchAllRequests, handleRequest } from '../../features/admin/adminSlice';

// const RequestManagement = () => {
//   const dispatch = useDispatch();
//   const { requests, isLoading, isError, message } = useSelector((state) => state.admin);

//   const [selectedRequest, setSelectedRequest] = useState(null);
//   const [adminComment, setAdminComment] = useState('');
//   const [status, setStatus] = useState('');

//   useEffect(() => {
//     dispatch(fetchAllRequests());
//   }, [dispatch]);

//   const handleUpdateRequest = (id) => {
//     // Debugging: Log the values before dispatching
//     console.log('Handling request with id:', id);
//     console.log('Status:', status);
//     console.log('Admin Comment:', adminComment);

//     dispatch(handleRequest({ id, status, adminComment })).then(() => {
//       // Reset the form after handling the request
//       setSelectedRequest(null);
//       setAdminComment('');
//       setStatus('');
//       dispatch(fetchAllRequests());
//     });
//   };

//   if (isLoading) return <p>Loading...</p>;
//   if (isError) return <p>Error: {message}</p>;

//   return (
//     <div>
//       <h2>Concession Requests</h2>
//       <ul>
//         {requests.map((request) => (
//           <li key={request._id}>
//             <strong>{request.student.name}</strong> - {request.status}
//             <button onClick={() => {
//               setSelectedRequest(request);
//               console.log('Selected Request:', request); // Debugging
//             }}>Handle</button>
//           </li>
//         ))}
//       </ul>
//       {selectedRequest && (
//         <div>
//           <h3>Handle Request</h3>
//           <p>Reason: {selectedRequest.reason}</p>
//           <p>From: {selectedRequest.from} - To: {selectedRequest.to}</p>
//           <textarea
//             placeholder="Admin Comment"
//             value={adminComment}
//             onChange={(e) => setAdminComment(e.target.value)}
//           ></textarea>
//           <select value={status} onChange={(e) => setStatus(e.target.value)}>
//             <option value="">Select Status</option>
//             <option value="approved">Approve</option>
//             <option value="rejected">Reject</option>
//           </select>
//           <button onClick={() => handleUpdateRequest(selectedRequest._id)}>Submit</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default RequestManagement;


import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllRequests, handleRequest } from '../../features/admin/adminSlice';
import { FaSpinner, FaCheck, FaTimes, FaExclamationTriangle } from 'react-icons/fa';

const RequestManagement = () => {
  const dispatch = useDispatch();
  const { requests, isLoading, isError, message } = useSelector((state) => state.admin);

  const [selectedRequest, setSelectedRequest] = useState(null);
  const [adminComment, setAdminComment] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    dispatch(fetchAllRequests());
  }, [dispatch]);

  const handleUpdateRequest = (id) => {
    setIsSubmitting(true);
    dispatch(handleRequest({ id, status, adminComment })).then(() => {
      setSelectedRequest(null);
      setAdminComment('');
      setStatus('');
      dispatch(fetchAllRequests());
      setIsSubmitting(false);
    });
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={message} />;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">Concession Requests</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="overflow-y-auto max-h-[calc(100vh-200px)]">
          {requests.map((request) => (
            <RequestCard
              key={request._id}
              request={request}
              isSelected={selectedRequest?._id === request._id}
              onSelect={() => setSelectedRequest(request)}
            />
          ))}
        </div>
        <div className="bg-gray-50 p-6 rounded-lg">
          {selectedRequest ? (
            <RequestForm
              request={selectedRequest}
              adminComment={adminComment}
              setAdminComment={setAdminComment}
              status={status}
              setStatus={setStatus}
              onSubmit={() => handleUpdateRequest(selectedRequest._id)}
              isSubmitting={isSubmitting}
            />
          ) : (
            <p className="text-gray-500 text-center">Select a request to handle</p>
          )}
        </div>
      </div>
    </div>
  );
};

const RequestCard = ({ request, isSelected, onSelect }) => (
  <div
    className={`p-4 mb-4 rounded-lg cursor-pointer transition-all duration-200 ${
      isSelected ? 'bg-blue-50 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
    }`}
    onClick={onSelect}
  >
    <div className="flex justify-between items-center mb-2">
      <h3 className="text-lg font-semibold">{request.student?.name}</h3>
      <StatusBadge status={request.status} />
    </div>
    <p className="text-sm text-gray-600">From: {request.from} - To: {request.to}</p>
    <p className="text-sm text-gray-600 mt-1 truncate">{request.reason}</p>
  </div>
);

const RequestForm = ({ request, adminComment, setAdminComment, status, setStatus, onSubmit, isSubmitting }) => (
  <div>
    <h3 className="text-xl font-semibold mb-4">Handle Request</h3>
    <div className="mb-4">
      <p className="font-medium">Student: {request.student.name}</p>
      <p className="text-sm text-gray-600">From: {request.from} - To: {request.to}</p>
      <p className="text-sm text-gray-600 mt-1">{request.reason}</p>
    </div>
    <div className="mb-4">
      <label htmlFor="adminComment" className="block text-sm font-medium text-gray-700 mb-1">
        Admin Comment
      </label>
      <textarea
        id="adminComment"
        className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows="3"
        placeholder="Enter your comment..."
        value={adminComment}
        onChange={(e) => setAdminComment(e.target.value)}
      ></textarea>
    </div>
    <div className="mb-4">
      <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
        Status
      </label>
      <select
        id="status"
        className="w-full px-3 py-2 text-gray-700 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="">Select Status</option>
        <option value="approved">Approve</option>
        <option value="rejected">Reject</option>
      </select>
    </div>
    <button
      className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-50 transition-colors duration-200"
      onClick={onSubmit}
      disabled={isSubmitting || !status}
    >
      {isSubmitting ? <FaSpinner className="animate-spin mx-auto" /> : 'Submit'}
    </button>
  </div>
);

const StatusBadge = ({ status }) => {
  const colors = {
    pending: 'bg-yellow-100 text-yellow-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };

  const icons = {
    pending: <FaExclamationTriangle className="inline-block mr-1" />,
    approved: <FaCheck className="inline-block mr-1" />,
    rejected: <FaTimes className="inline-block mr-1" />,
  };

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status.toLowerCase()]}`}>
      {icons[status.toLowerCase()]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <FaSpinner className="animate-spin text-4xl text-blue-500" />
  </div>
);

const ErrorMessage = ({ message }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
    <p className="font-bold">Error</p>
    <p>{message}</p>
  </div>
);

export default RequestManagement;

