// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { updateProfile, fetchProfile } from '../../features/student/studentSlice';

// const ProfileForm = () => {
//   const dispatch = useDispatch();
//   const { profile, isLoading, isSuccess, isError, message } = useSelector((state) => state.student);

//   const [formData, setFormData] = useState({
//     rollNumber: '',
//     department: '',
//     year: '',
//     age: '',
//     address: '',
//   });

//   useEffect(() => {
//     if (profile) {
//       setFormData({
//         rollNumber: profile.studentDetails?.rollNumber || '',
//         department: profile.studentDetails?.department || '',
//         year: profile.studentDetails?.year || '',
//         age: profile.studentDetails?.age || '',
//         address: profile.studentDetails?.address || '',
//       });
//     }
//   }, [profile]);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(updateProfile(formData));
//   };

//   return (
//     <div>
//       <h2>Update Profile</h2>
//       {isError && <p style={{ color: 'red' }}>{message}</p>}
//       {isSuccess && <p style={{ color: 'green' }}>Profile updated successfully!</p>}
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="rollNumber"
//           value={formData.rollNumber}
//           placeholder="Roll Number"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="text"
//           name="department"
//           value={formData.department}
//           placeholder="Department"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="text"
//           name="year"
//           value={formData.year}
//           placeholder="Year"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="number"
//           name="age"
//           value={formData.age}
//           placeholder="Age"
//           onChange={handleChange}
//           required
//         />
//         <textarea
//           name="address"
//           value={formData.address}
//           placeholder="Address"
//           onChange={handleChange}
//           required
//         ></textarea>
//         <button type="submit" disabled={isLoading}>
//           {isLoading ? 'Updating...' : 'Update Profile'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ProfileForm;





// import React, { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { updateProfile, fetchProfile } from '../../features/student/studentSlice';
// import { FaUser, FaGraduationCap, FaCalendarAlt, FaBirthdayCake, FaMapMarkerAlt } from 'react-icons/fa';

// const ProfileForm = () => {
//   const dispatch = useDispatch();
//   const { profile, isLoading, isSuccess, isError, message } = useSelector((state) => state.student);

//   const [formData, setFormData] = useState({
//     rollNumber: '',
//     department: '',
//     year: '',
//     age: '',
//     address: '',
//   });

//   const [errors, setErrors] = useState({});

//   useEffect(() => {
//     if (profile) {
//       setFormData({
//         rollNumber: profile.studentDetails?.rollNumber || '',
//         department: profile.studentDetails?.department || '',
//         year: profile.studentDetails?.year || '',
//         age: profile.studentDetails?.age || '',
//         address: profile.studentDetails?.address || '',
//       });
//     }
//   }, [profile]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//     validateField(name, value);
//   };

//   const validateField = (name, value) => {
//     let error = '';
//     switch (name) {
//       case 'rollNumber':
//         error = value.trim() ? '' : 'Roll Number is required';
//         break;
//       case 'department':
//         error = value.trim() ? '' : 'Department is required';
//         break;
//       case 'year':
//         error = /^[1-5]$/.test(value) ? '' : 'Year must be between 1 and 5';
//         break;
//       case 'age':
//         error = value >= 16 && value <= 30 ? '' : 'Age must be between 16 and 30';
//         break;
//       case 'address':
//         error = value.trim().length >= 10 ? '' : 'Address must be at least 10 characters long';
//         break;
//       default:
//         break;
//     }
//     setErrors(prev => ({ ...prev, [name]: error }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const formErrors = Object.values(errors).filter(error => error !== '');
//     if (formErrors.length === 0) {
//       dispatch(updateProfile(formData));
//     }
//   };

//   return (
//     <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Update Profile</h2>
//       {isError && (
//         <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
//           <p>{message}</p>
//         </div>
//       )}
//       {isSuccess && (
//         <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4" role="alert">
//           <p>Profile updated successfully!</p>
//         </div>
//       )}
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <FormField
//           icon={FaUser}
//           name="rollNumber"
//           label="Roll Number"
//           value={formData.rollNumber}
//           onChange={handleChange}
//           error={errors.rollNumber}
//         />
//         <FormField
//           icon={FaGraduationCap}
//           name="department"
//           label="Department"
//           value={formData.department}
//           onChange={handleChange}
//           error={errors.department}
//         />
//         <FormField
//           icon={FaCalendarAlt}
//           name="year"
//           label="Year"
//           value={formData.year}
//           onChange={handleChange}
//           error={errors.year}
//           type="number"
//           min="1"
//           max="5"
//         />
//         <FormField
//           icon={FaBirthdayCake}
//           name="age"
//           label="Age"
//           value={formData.age}
//           onChange={handleChange}
//           error={errors.age}
//           type="number"
//           min="16"
//           max="30"
//         />
//         <div className="relative">
//           <label htmlFor="address" className="block text-gray-700 text-sm font-bold mb-2">
//             Address
//           </label>
//           <div className="flex">
//             <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
//               <FaMapMarkerAlt />
//             </span>
//             <textarea
//               id="address"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//               rows="3"
//               placeholder="Enter your address"
//             ></textarea>
//           </div>
//           {errors.address && <p className="text-red-500 text-xs italic mt-1">{errors.address}</p>}
//         </div>
//         <div className="flex items-center justify-between">
//           <button
//             type="submit"
//             disabled={isLoading}
//             className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
//               isLoading ? 'opacity-50 cursor-not-allowed' : ''
//             }`}
//           >
//             {isLoading ? 'Updating...' : 'Update Profile'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// const FormField = ({ icon: Icon, name, label, value, onChange, error, ...props }) => (
//   <div className="relative">
//     <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
//       {label}
//     </label>
//     <div className="flex">
//       <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
//         <Icon />
//       </span>
//       <input
//         id={name}
//         name={name}
//         value={value}
//         onChange={onChange}
//         className={`flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
//           error ? 'border-red-500' : ''
//         }`}
//         {...props}
//       />
//     </div>
//     {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
//   </div>
// );

// export default ProfileForm;
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile, fetchProfile } from '../../features/student/studentSlice';
import { FaUser, FaGraduationCap, FaCalendarAlt, FaBirthdayCake, FaMapMarkerAlt } from 'react-icons/fa';
import { toast } from 'react-toastify'; // Assuming you're using react-toastify

const ProfileForm = () => {
  const dispatch = useDispatch();
  const { profile, isLoading, isSuccess, isError, message } = useSelector((state) => state.student);

  const [formData, setFormData] = useState({
    rollNumber: '',
    department: '',
    year: '',
    age: '',
    address: '',
  });

  const [errors, setErrors] = useState({});
  const [isDepartmentFrozen, setIsDepartmentFrozen] = useState(false);

  useEffect(() => {
    if (profile) {
      setFormData({
        rollNumber: profile.studentDetails?.rollNumber || '',
        department: profile.studentDetails?.department || '',
        year: profile.studentDetails?.year || '',
        age: profile.studentDetails?.age || '',
        address: profile.studentDetails?.address || '',
      });
      if (profile.studentDetails?.department) {
        setIsDepartmentFrozen(true); // Freeze department if already selected
      }
    }
  }, [profile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'rollNumber':
        error = value.trim() ? '' : 'Roll Number is required';
        break;
      case 'department':
        error = value.trim() ? '' : 'Department is required';
        break;
      case 'year':
        error = validateYear(value);
        break;
      case 'age':
        error = value >= 16 && value <= 30 ? '' : 'Age must be between 16 and 30';
        break;
      case 'address':
        error = value.trim().length >= 10 ? '' : 'Address must be at least 10 characters long';
        break;
      default:
        break;
    }
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const validateYear = (year) => {
    const { department } = formData;

    if (department === 'Computer Science' || department === 'InformationTechnology' || department === 'BSc' || department === 'Diploma') {
      return year >= 1 && year <= 3 ? '' : 'Year must be between 1 and 3 for this department';
    }
    if (department === 'BTech Computer Science' || department === 'BTech') {
      return year >= 1 && year <= 4 ? '' : 'Year must be between 1 and 4 for this department';
    }
    if (department === 'MCA' || department === 'MMS') {
      return year >= 1 && year <= 2 ? '' : 'Year must be between 1 and 2 for this department';
    }
    if (department === 'PGDM' || department === 'AIMA') {
      return year >= 1 && year <= 3 ? '' : 'Year must be between 1 and 3 for this department';
    }
    return ''; // Default case if no department matches
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = Object.values(errors).filter(error => error !== '');
    if (formErrors.length === 0) {
      dispatch(updateProfile(formData));
    } else {
      toast.error("Please fill all the required fields correctly!");
    }
  };

  return (
    <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Update Profile</h2>
      {isError && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
          <p>{message}</p>
        </div>
      )}
      {isSuccess && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-4" role="alert">
          <p>Profile updated successfully!</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormField
          icon={FaUser}
          name="rollNumber"
          label="Roll Number"
          value={formData.rollNumber}
          onChange={handleChange}
          error={errors.rollNumber}
        />
        <div className="relative">
          <label htmlFor="department" className="block text-gray-700 text-sm font-bold mb-2">
            Department
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
              <FaGraduationCap />
            </span>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              disabled={isDepartmentFrozen}
              className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="InformationTechnology">Information Technology</option>
              <option value="BTech Computer Science">BTech Computer Science</option>
              <option value="BTech">BTech</option>
              <option value="MCA">MCA</option>
              <option value="MMS">MMS</option>
              <option value="PGDM">PGDM</option>
              <option value="AIMA">AIMA</option>
              <option value="BSc">BSc</option>
              <option value="Diploma">Diploma</option>
            </select>
          </div>
          {errors.department && <p className="text-red-500 text-xs italic mt-1">{errors.department}</p>}
        </div>
        <FormField
          icon={FaCalendarAlt}
          name="year"
          label="Year"
          value={formData.year}
          onChange={handleChange}
          error={errors.year}
          type="number"
          min="1"
          max="5"
        />
        <FormField
          icon={FaBirthdayCake}
          name="age"
          label="Age"
          value={formData.age}
          onChange={handleChange}
          error={errors.age}
          type="number"
          min="16"
          max="30"
        />
        <div className="relative">
          <label htmlFor="address" className="block text-gray-700 text-sm font-bold mb-2">
            Address
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
              <FaMapMarkerAlt />
            </span>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              rows="3"
              placeholder="Enter your address"
            ></textarea>
          </div>
          {errors.address && <p className="text-red-500 text-xs italic mt-1">{errors.address}</p>}
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={isLoading || Object.values(errors).some(error => error)}
            className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
              isLoading || Object.values(errors).some(error => error) ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? 'Updating...' : 'Update Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

const FormField = ({ icon: Icon, name, label, value, onChange, error, ...props }) => (
  <div className="relative">
    <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
      {label}
    </label>
    <div className="flex">
      <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
        <Icon />
      </span>
      <input
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={`flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
          error ? 'border-red-500' : ''
        }`}
        {...props}
      />
    </div>
    {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
  </div>
);

export default ProfileForm;
