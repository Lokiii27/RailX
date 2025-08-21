// import React, { useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchAllStudents } from '../../features/admin/adminSlice';

// const StudentList = () => {
//   const dispatch = useDispatch();
//   const { students, isLoading, isError, message } = useSelector((state) => state.admin);

//   useEffect(() => {
//     dispatch(fetchAllStudents());
//   }, [dispatch]);

//   if (isLoading) return <p>Loading...</p>;
//   if (isError) return <p>Error: {message}</p>;

//   return (
//     <div>
//       <h2>Students</h2>
//       <ul>
//         {students.map((student) => (
//           <li key={student._id}>
//             <strong>{student.name}</strong> - {student.email} - Roll No: {student.studentDetails?.rollNumber}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default StudentList;



// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchAllStudents } from '../../features/admin/adminSlice';
// import { FaSearch, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

// const StudentList = () => {
//   const dispatch = useDispatch();
//   const { students, isLoading, isError, message } = useSelector((state) => state.admin);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

//   const StatusBadge = ({ status }) => {
//     const colors = {
//       pending: 'bg-yellow-100 text-yellow-800',
//       approved: 'bg-green-100 text-green-800',
//       rejected: 'bg-red-100 text-red-800',
//     };

//     return (
//       <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status?.toLowerCase()]}`}>
//         {status}
//       </span>
//     );
//   };

//   useEffect(() => {
//     dispatch(fetchAllStudents());
//   }, [dispatch]);

//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
//   };

//   const sortedStudents = React.useMemo(() => {
//     let sortableStudents = [...students];
//     if (sortConfig.key) {
//       sortableStudents.sort((a, b) => {
//         if (a[sortConfig.key] < b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (a[sortConfig.key] > b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });
//     }
//     return sortableStudents;
//   }, [students, sortConfig]);

//   const filteredStudents = sortedStudents.filter(student =>
//     student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     student.studentDetails?.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (isLoading) return <LoadingSpinner />;
//   if (isError) return <ErrorMessage message={message} />;

//   return (
//     <div className="bg-white rounded-lg shadow-lg p-6">
//       <h2 className="text-2xl font-semibold text-gray-800 mb-4">Students</h2>
//       <div className="mb-4">
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search students..."
//             className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <FaSearch className="absolute left-3 top-3 text-gray-400" />
//         </div>
//       </div>
//       <div className="overflow-x-auto">
//         <table className="w-full table-auto">
//           <thead>
//             <tr className="bg-gray-200 text-gray-700">
//               <th className="px-4 py-2 text-left">
//                 <button className="flex items-center" onClick={() => handleSort('name')}>
//                   Name {getSortIcon('name')}
//                 </button>
//               </th>
//               <th className="px-4 py-2 text-left">
//                 <button className="flex items-center" onClick={() => handleSort('email')}>
//                   Email {getSortIcon('email')}
//                 </button>
//               </th>
//               <th className="px-4 py-2 text-left">
//                 <button className="flex items-center" onClick={() => handleSort('studentDetails.rollNumber')}>
//                   Roll No {getSortIcon('studentDetails.rollNumber')}
//                 </button>
//               </th>
//               <th className="px-4 py-2 text-left">Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredStudents.map((student,request) => (
//               <tr key={student._id} className="border-b border-gray-200 hover:bg-gray-100">
//                 <td className="px-4 py-2">{student.name}</td>
//                 <td className="px-4 py-2">{student.email}</td>
//                 <td className="px-4 py-2">{student.studentDetails?.rollNumber}</td>
//                 <td className="px-4 py-2">
//                   <StatusBadge status={request.status} />
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );

//   function getSortIcon(key) {
//     if (sortConfig.key === key) {
//       return sortConfig.direction === 'ascending' ? <FaSortUp className="ml-1" /> : <FaSortDown className="ml-1" />;
//     }
//     return <FaSort className="ml-1" />;
//   }
// };

// const LoadingSpinner = () => (
//   <div className="flex justify-center items-center h-64">
//     <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
//   </div>
// );

// const ErrorMessage = ({ message }) => (
//   <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//     <strong className="font-bold">Error: </strong>
//     <span className="block sm:inline">{message}</span>
//   </div>
// );

// export default StudentList;




// import React, { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchAllStudents } from '../../features/admin/adminSlice';
// import { FaSearch, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

// const StudentList = () => {
//   const dispatch = useDispatch();
//   const { students, isLoading, isError, message } = useSelector((state) => state.admin);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });

//   const StatusBadge = ({ status }) => {
//     // Check if status is 'approved', otherwise show 'Not Approved'
//     const displayStatus = status === 'approved' ? 'Approved' : 'Not Approved';
//     const colors = status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';

//     return (
//       <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors}`}>
//         {displayStatus}
//       </span>
//     );
//   };

//   useEffect(() => {
//     dispatch(fetchAllStudents());
//   }, [dispatch]);

//   const handleSort = (key) => {
//     let direction = 'ascending';
//     if (sortConfig.key === key && sortConfig.direction === 'ascending') {
//       direction = 'descending';
//     }
//     setSortConfig({ key, direction });
//   };

//   const sortedStudents = React.useMemo(() => {
//     let sortableStudents = [...students];
//     if (sortConfig.key) {
//       sortableStudents.sort((a, b) => {
//         if (a[sortConfig.key] < b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? -1 : 1;
//         }
//         if (a[sortConfig.key] > b[sortConfig.key]) {
//           return sortConfig.direction === 'ascending' ? 1 : -1;
//         }
//         return 0;
//       });
//     }
//     return sortableStudents;
//   }, [students, sortConfig]);

//   const filteredStudents = sortedStudents.filter(student =>
//     student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     student.studentDetails?.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (isLoading) return <LoadingSpinner />;
//   if (isError) return <ErrorMessage message={message} />;

//   return (
//     <div className="bg-white rounded-lg shadow-lg p-6">
//       <h2 className="text-2xl font-semibold text-gray-800 mb-4">Students</h2>
//       <div className="mb-4">
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search students..."
//             className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <FaSearch className="absolute left-3 top-3 text-gray-400" />
//         </div>
//       </div>
//       <div className="overflow-x-auto">
//         <table className="w-full table-auto">
//           <thead>
//             <tr className="bg-gray-200 text-gray-700">
//               <th className="px-4 py-2 text-left">
//                 <button className="flex items-center" onClick={() => handleSort('name')}>
//                   Name {getSortIcon('name')}
//                 </button>
//               </th>
//               <th className="px-4 py-2 text-left">
//                 <button className="flex items-center" onClick={() => handleSort('email')}>
//                   Email {getSortIcon('email')}
//                 </button>
//               </th>
//               <th className="px-4 py-2 text-left">
//                 <button className="flex items-center" onClick={() => handleSort('studentDetails.rollNumber')}>
//                   Roll No {getSortIcon('studentDetails.rollNumber')}
//                 </button>
//               </th>
//               {/* <th className="px-4 py-2 text-left">Status</th> */}
//             </tr>
//           </thead>
//           <tbody>
//             {filteredStudents.map((student) => (
//               <tr key={student._id} className="border-b border-gray-200 hover:bg-gray-100">
//                 <td className="px-4 py-2">{student.name}</td>
//                 <td className="px-4 py-2">{student.email}</td>
//                 <td className="px-4 py-2">{student.studentDetails?.rollNumber}</td>
//                 {/* <td className="px-4 py-2">
//                   <StatusBadge status={student.status} />
//                 </td> */}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );

//   function getSortIcon(key) {
//     if (sortConfig.key === key) {
//       return sortConfig.direction === 'ascending' ? <FaSortUp className="ml-1" /> : <FaSortDown className="ml-1" />;
//     }
//     return <FaSort className="ml-1" />;
//   }
// };

// const LoadingSpinner = () => (
//   <div className="flex justify-center items-center h-64">
//     <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
//   </div>
// );

// const ErrorMessage = ({ message }) => (
//   <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
//     <strong className="font-bold">Error: </strong>
//     <span className="block sm:inline">{message}</span>
//   </div>
// );

// export default StudentList;





import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllStudents } from '../../features/admin/adminSlice';
import { FaSearch, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

const StudentList = () => {
  const dispatch = useDispatch();
  const { students, isLoading, isError, message } = useSelector((state) => state.admin);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'ascending' });
  const [selectedStudent, setSelectedStudent] = useState(null);

  const StatusBadge = ({ status }) => {
    if (!status || typeof status !== 'string') {
      return null; // Return nothing if the status is invalid
    }
  
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
    };
  
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${colors[status.toLowerCase()] || ''}`}>
        {status}
      </span>
    );
  };

  useEffect(() => {
    dispatch(fetchAllStudents());
  }, [dispatch]);

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const sortedStudents = React.useMemo(() => {
    let sortableStudents = [...students];
    if (sortConfig.key) {
      sortableStudents.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableStudents;
  }, [students, sortConfig]);

  const filteredStudents = sortedStudents.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentDetails?.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRowClick = (student) => {
    setSelectedStudent(student);
  };

  const closeModal = () => {
    setSelectedStudent(null);
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={message} />;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Students</h2>
      <div className="mb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search students..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-200 text-gray-700">
              <th className="px-4 py-2 text-left">
                <button className="flex items-center" onClick={() => handleSort('name')}>
                  Name {getSortIcon('name')}
                </button>
              </th>
              <th className="px-4 py-2 text-left">
                <button className="flex items-center" onClick={() => handleSort('email')}>
                  Email {getSortIcon('email')}
                </button>
              </th>
              <th className="px-4 py-2 text-left">
                <button className="flex items-center" onClick={() => handleSort('studentDetails.rollNumber')}>
                  Roll No {getSortIcon('studentDetails.rollNumber')}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student._id} className="border-b border-gray-200 hover:bg-gray-100" onClick={() => handleRowClick(student)}>
                <td className="px-4 py-2">{student.name}</td>
                <td className="px-4 py-2">{student.email}</td>
                <td className="px-4 py-2">{student.studentDetails?.rollNumber}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for displaying student details */}
      {selectedStudent && (
        <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
            <h3 className="text-2xl font-semibold mb-4">Student Details</h3>
            <p><strong>Name:</strong> {selectedStudent.name}</p>
            <p><strong>Email:</strong> {selectedStudent.email}</p>
            <p><strong>Roll Number:</strong> {selectedStudent.studentDetails?.rollNumber}</p>
            <p><strong>Department:</strong> {selectedStudent.studentDetails?.department}</p>
            <p><strong>Year:</strong> {selectedStudent.studentDetails?.year}</p>
            <p><strong>Age:</strong> {selectedStudent.studentDetails?.age}</p>
            <p><strong>Address:</strong> {selectedStudent.studentDetails?.address}</p>
            <p><strong>Status:</strong> <StatusBadge status={selectedStudent.status} /></p> {/* Status Badge */}
            <button onClick={closeModal} className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg">
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );

  function getSortIcon(key) {
    if (sortConfig.key === key) {
      return sortConfig.direction === 'ascending' ? <FaSortUp className="ml-1" /> : <FaSortDown className="ml-1" />;
    }
    return <FaSort className="ml-1" />;
  }
};

const LoadingSpinner = () => (
  <div className="flex justify-center items-center h-64">
    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

const ErrorMessage = ({ message }) => (
  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
    <strong className="font-bold">Error: </strong>
    <span className="block sm:inline">{message}</span>
  </div>
);

export default StudentList;
