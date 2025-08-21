// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { createConcessionRequest, fetchRequests } from '../../features/student/studentSlice';

// const RequestForm = () => {
//   const dispatch = useDispatch();
//   const { isLoading, isError, message } = useSelector((state) => state.student);

//   const [formData, setFormData] = useState({
//     from: '',
//     to: '',
//     duration: 'monthly',
//     reason: '',
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     dispatch(createConcessionRequest(formData)).then(() => {
//       dispatch(fetchRequests()); // Refresh the requests after submission
//     });
//   };

//   return (
//     <div>
//       <h2>Create Concession Request</h2>
//       {isError && <p style={{ color: 'red' }}>{message}</p>}
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           name="from"
//           value={formData.from}
//           placeholder="From (City or Place)"
//           onChange={handleChange}
//           required
//         />
//         <input
//           type="text"
//           name="to"
//           value={formData.to}
//           placeholder="To (City or Place)"
//           onChange={handleChange}
//           required
//         />
//         <select name="duration" value={formData.duration} onChange={handleChange}>
//           <option value="monthly">Monthly</option>
//           <option value="quarterly">Quarterly</option>
//         </select>
//         <textarea
//           name="reason"
//           value={formData.reason}
//           placeholder="Reason for Concession"
//           onChange={handleChange}
//           required
//         ></textarea>
//         <button type="submit" disabled={isLoading}>
//           {isLoading ? 'Submitting...' : 'Submit Request'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default RequestForm;




// import React, { useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { createConcessionRequest, fetchRequests } from '../../features/student/studentSlice';
// import { FaMapMarkerAlt, FaCalendarAlt, FaClipboardList } from 'react-icons/fa';

// const RequestForm = () => {
//   const dispatch = useDispatch();
//   const { isLoading, isError, message } = useSelector((state) => state.student);

//   const [formData, setFormData] = useState({
//     from: '',
//     to: '',
//     duration: 'monthly',
//     reason: '',
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//     validateField(name, value);
//   };

//   const validateField = (name, value) => {
//     let error = '';
//     switch (name) {
//       case 'from':
//       case 'to':
//         error = value.trim() ? '' : `${name.charAt(0).toUpperCase() + name.slice(1)} location is required`;
//         break;
//       case 'reason':
//         error = value.trim().length >= 10 ? '' : 'Reason must be at least 10 characters long';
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
//       dispatch(createConcessionRequest(formData)).then(() => {
//         dispatch(fetchRequests());
//         // Reset form after successful submission
//         setFormData({ from: '', to: '', duration: 'monthly', reason: '' });
//       });
//     }
//   };

//   return (
//     <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Concession Request</h2>
//       {isError && (
//         <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
//           <p>{message}</p>
//         </div>
//       )}
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <FormField
//             icon={FaMapMarkerAlt}
//             name="from"
//             label="From"
//             value={formData.from}
//             onChange={handleChange}
//             placeholder="City or Place"
//             error={errors.from}
//           />
//           <FormField
//             icon={FaMapMarkerAlt}
//             name="to"
//             label="To"
//             value={formData.to}
//             onChange={handleChange}
//             placeholder="City or Place"
//             error={errors.to}
//           />
//         </div>
//         <div className="relative">
//           <label htmlFor="duration" className="block text-gray-700 text-sm font-bold mb-2">
//             Duration
//           </label>
//           <div className="flex">
//             <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
//               <FaCalendarAlt />
//             </span>
//             <select
//               id="duration"
//               name="duration"
//               value={formData.duration}
//               onChange={handleChange}
//               className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//             >
//               <option value="monthly">Monthly</option>
//               <option value="quarterly">Quarterly</option>
//             </select>
//           </div>
//         </div>
//         <div className="relative">
//           <label htmlFor="reason" className="block text-gray-700 text-sm font-bold mb-2">
//             Reason for Concession
//           </label>
//           <div className="flex">
//             <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
//               <FaClipboardList />
//             </span>
//             <textarea
//               id="reason"
//               name="reason"
//               value={formData.reason}
//               onChange={handleChange}
//               className={`flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
//                 errors.reason ? 'border-red-500' : ''
//               }`}
//               rows="3"
//               placeholder="Enter your reason for concession"
//             ></textarea>
//           </div>
//           {errors.reason && <p className="text-red-500 text-xs italic mt-1">{errors.reason}</p>}
//         </div>
//         <div className="flex items-center justify-between">
//           <button
//             type="submit"
//             disabled={isLoading}
//             className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
//               isLoading ? 'opacity-50 cursor-not-allowed' : ''
//             }`}
//           >
//             {isLoading ? 'Submitting...' : 'Submit Request'}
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

// export default RequestForm;


import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createConcessionRequest, fetchRequests } from '../../features/student/studentSlice';
import { FaMapMarkerAlt, FaCalendarAlt, FaClipboardList } from 'react-icons/fa';
import { toast } from 'react-toastify'; // Assuming you're using react-toastify

const validStations = [
  "Airoli", "Aman Lodge", "Ambarnath", "Ambivli", "Andheri", "Apta", "Asangaon", "Atgaon", "Badlapur", 
  "Bamandongri", "Bandra", "Bhandup", "Bhayandar", "Bhivpuri Road", "Bhiwandi Road", "Boisar", "Borivali", 
  "Byculla", "CBD Belapur", "Charni Road", "Chembur", "Chhatrapati Shivaji Maharaj Terminus", "Chinchpokli", 
  "Chunabhatti", "Churchgate", "Cotton Green", "Currey Road", "Dadar", "Dahanu Road", "Dahisar", "Dativali", 
  "Diva Junction", "Dockyard Road", "Dolavli", "Dombivli", "Elphinstone Road", "Ghansoli", "Ghatkopar", 
  "Goregaon", "Govandi", "Grant Road", "GTB Nagar", "Jogeshwari", "Juchandra", 
  "Juinagar", "Kalamboli", "Kalva", "Kalyan Junction", "Kaman Road", "Kandivali", "Kanjurmarg", "Karjat", 
  "Kasara", "Kelve Road", "Kelavli", "Khadavli", "Khandeshwar", "Khar Road", "Kharbao", "Khopoli", 
  "Kings Circle", "Kopar", "Kopar Khairane", "Kopri", "Kurla", "Lower Parel", "Mahalakshmi", "Mahim", 
  "Mahim Junction", "Makhad", "Malad", "Mankhurd", "Mansarovar", "Marine Lines", "Masjid", "Matunga", 
  "Matunga Road", "Mira Road", "Mulund", "Mumbai Central", "Mumbra", "Nahur", "Naigaon", "Nallasopara", 
  "Neral", "Nerul", "Nilaje", "Palghar", "Parel", "Rabale", "Ram Mandir", "Reay Road", "Roha", 
  "Sandhurst Road", "Sanpada", "Saphale", "Sewri", "Shahad", "Shahad", "Shelu", "Sion", "Sopan", "Taloja", 
  "Thakurli", "Thane", "Tilak Nagar", "Titwala", "Turbhe", "Ulhasnagar", "Umroli", "Vaitarna", "Vangaon", 
  "Vangani", "Vasai Road", "Vashi", "Vidyavihar", "Vikhroli", "Vile Parle", "Virar", "Vithalwadi", 
  "Wadala Road", "Wadala Road", "Waghani", "Worli", "Zarap"
];

// const RequestForm = () => {
//   const dispatch = useDispatch();
//   const { isLoading, isError, message } = useSelector((state) => state.student);

//   const [formData, setFormData] = useState({
//     from: '',
//     to: '',
//     duration: 'monthly',
//     reason: '',
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//     validateField(name, value);
//   };

//   const validateField = (name, value) => {
//     let error = '';
//     switch (name) {
//       case 'from':
//       case 'to':
//         if (!value.trim()) {
//           error = `${name.charAt(0).toUpperCase() + name.slice(1)} location is required`;
//         } else if (!validStations.includes(value)) {
//           error = `${name.charAt(0).toUpperCase() + name.slice(1)} must be a valid Mumbai station`;
//         } else if (name === 'from' && value === formData.to) {
//           error = 'From and To locations cannot be the same';
//         }
//         break;
//       case 'reason':
//         error = value.trim().length >= 10 ? '' : 'Reason must be at least 10 characters long';
//         break;
//       default:
//         break;
//     }
//     setErrors((prev) => ({ ...prev, [name]: error }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const formErrors = Object.values(errors).filter((error) => error !== '');
//     if (formErrors.length === 0) {
//       dispatch(createConcessionRequest(formData)).then(() => {
//         dispatch(fetchRequests());
//         // Reset form after successful submission
//         setFormData({ from: '', to: '', duration: 'monthly', reason: '' });
//         toast.success("Request submitted successfully!");
//       });
//     } else {
//       toast.error("Please fix the errors before submitting.");
//     }
//   };

//   const isFormValid = !Object.values(errors).some((error) => error !== '');

//   return (
//     <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Concession Request</h2>
//       {isError && (
//         <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
//           <p>{message}</p>
//         </div>
//       )}
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <FormField
//             icon={FaMapMarkerAlt}
//             name="from"
//             label="From"
//             value={formData.from}
//             onChange={handleChange}
//             error={errors.from}
//             isSelect={true} // Set to true for dropdown
//             options={validStations}
//           />
//           <FormField
//             icon={FaMapMarkerAlt}
//             name="to"
//             label="To"
//             value={formData.to}
//             onChange={handleChange}
//             error={errors.to}
//             isSelect={true} // Set to true for dropdown
//             options={validStations}
//           />
//         </div>
//         <div className="relative">
//           <label htmlFor="duration" className="block text-gray-700 text-sm font-bold mb-2">
//             Duration
//           </label>
//           <div className="flex">
//             <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
//               <FaCalendarAlt />
//             </span>
//             <select
//               id="duration"
//               name="duration"
//               value={formData.duration}
//               onChange={handleChange}
//               className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//             >
//               <option value="monthly">Monthly</option>
//               <option value="quarterly">Quarterly</option>
//             </select>
//           </div>
//         </div>
//         <div className="relative">
//           <label htmlFor="reason" className="block text-gray-700 text-sm font-bold mb-2">
//             Reason for Concession
//           </label>
//           <div className="flex">
//             <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
//               <FaClipboardList />
//             </span>
//             <textarea
//               id="reason"
//               name="reason"
//               value={formData.reason}
//               onChange={handleChange}
//               className={`flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
//                 errors.reason ? 'border-red-500' : ''
//               }`}
//               rows="3"
//               placeholder="Enter your reason for concession"
//             ></textarea>
//           </div>
//           {errors.reason && <p className="text-red-500 text-xs italic mt-1">{errors.reason}</p>}
//         </div>
//         <div className="flex items-center justify-between">
//           <button
//             type="submit"
//             disabled={isLoading || !isFormValid}
//             className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
//               isLoading || !isFormValid ? 'opacity-50 cursor-not-allowed' : ''
//             }`}
//           >
//             {isLoading ? 'Submitting...' : 'Submit Request'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

const RequestForm = () => {
  const dispatch = useDispatch();
  const { isLoading, isError, message } = useSelector((state) => state.student);

  const [formData, setFormData] = useState({
    from: '',
    to: 'Nerul', // Pre-set the "to" station to "Nerul"
    duration: 'monthly',
    reason: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validateField(name, value);
  };

  const validateField = (name, value) => {
    let error = '';
    switch (name) {
      case 'from':
        if (!value.trim()) {
          error = 'From location is required';
        } else if (!validStations.includes(value)) {
          error = 'From must be a valid Mumbai station';
        } else if (value === formData.to) {
          error = 'From and To locations cannot be the same';
        }
        break;
      case 'reason':
        error = value.trim().length >= 10 ? '' : 'Reason must be at least 10 characters long';
        break;
      default:
        break;
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = Object.values(errors).filter((error) => error !== '');
    if (formErrors.length === 0) {
      dispatch(createConcessionRequest(formData)).then(() => {
        dispatch(fetchRequests());
        // Reset form after successful submission
        setFormData({ from: '', to: 'Nerul', duration: 'monthly', reason: '' });
        toast.success("Request submitted successfully!");
      });
    } else {
      toast.error("Please fix the errors before submitting.");
    }
  };

  const isFormValid = !Object.values(errors).some((error) => error !== '');

  return (
    <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Create Concession Request</h2>
      {isError && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-4" role="alert">
          <p>{message}</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            icon={FaMapMarkerAlt}
            name="from"
            label="From"
            value={formData.from}
            onChange={handleChange}
            error={errors.from}
            isSelect={true}
            options={validStations}
          />
          <div className="relative">
            <label htmlFor="to" className="block text-gray-700 text-sm font-bold mb-2">
              To
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
                <FaMapMarkerAlt />
              </span>
              <input
                id="to"
                name="to"
                value="Nerul"
                readOnly
                className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 bg-gray-100 cursor-not-allowed"
              />
            </div>
          </div>
        </div>
        <div className="relative">
          <label htmlFor="duration" className="block text-gray-700 text-sm font-bold mb-2">
            Duration
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
              <FaCalendarAlt />
            </span>
            <select
              id="duration"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              className="flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            >
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
            </select>
          </div>
        </div>
        <div className="relative">
          <label htmlFor="reason" className="block text-gray-700 text-sm font-bold mb-2">
            Reason for Concession
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
              <FaClipboardList />
            </span>
            <textarea
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className={`flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
                errors.reason ? 'border-red-500' : ''
              }`}
              rows="3"
              placeholder="Enter your reason for concession"
            ></textarea>
          </div>
          {errors.reason && <p className="text-red-500 text-xs italic mt-1">{errors.reason}</p>}
        </div>
        <div className="flex items-center justify-between">
          <button
            type="submit"
            disabled={isLoading || !isFormValid}
            className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ${
              isLoading || !isFormValid ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isLoading ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  );
};




const FormField = ({ icon: Icon, name, label, value, onChange, error, isSelect, options, ...props }) => (
  <div className="relative">
    <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
      {label}
    </label>
    <div className="flex">
      <span className="inline-flex items-center px-3 text-gray-500 bg-gray-100 rounded-l-md border border-r-0 border-gray-300">
        <Icon />
      </span>
      {isSelect ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`flex-1 appearance-none border rounded-r-md w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${
            error ? 'border-red-500' : ''
          }`}
        >
          <option value="">Select Station</option>
          {options.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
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
      )}
    </div>
    {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
  </div>
);

export default RequestForm;
