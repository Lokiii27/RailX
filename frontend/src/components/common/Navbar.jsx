import React, { useState } from 'react';
import { FaTrain, FaUserGraduate, FaUserShield, FaBars, FaTimes, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'; // If you're using React Router for navigation

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate(); // Initialize the navigate function

  const handleLogout = () => {
    localStorage.removeItem('token'); 
    sessionStorage.removeItem('token'); 
    // Redirect to login page or home page after logout
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FaTrain className="h-8 w-8 mr-2" />
            <span className="font-bold text-xl tracking-tight">Railway Concession Portal</span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <NavLink href="/student" icon={<FaUserGraduate className="mr-1" />}>
              Student Dashboard
            </NavLink>
            <NavLink href="/admin" icon={<FaUserShield className="mr-1" />}>
              Admin Dashboard
            </NavLink>
            <button
              onClick={handleLogout}
              className="flex items-center text-white hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              <FaSignOutAlt className="mr-1" />
              Logout
            </button>
          </div>
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-200 focus:outline-none focus:text-gray-200"
            >
              {isOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink href="/student" icon={<FaUserGraduate className="mr-1" />} mobile>
              Student Dashboard
            </NavLink>
            <NavLink href="/admin" icon={<FaUserShield className="mr-1" />} mobile>
              Admin Dashboard
            </NavLink>
            <button
              onClick={handleLogout}
              className="flex items-center text-white hover:bg-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              <FaSignOutAlt className="mr-1" />
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ href, children, icon, mobile }) => (
  <a
    href={href}
    className={`flex items-center px-3 py-2 rounded-md text-sm font-medium
      ${mobile
        ? 'text-white hover:bg-indigo-600 hover:text-white block'
        : 'text-indigo-200 hover:bg-indigo-600 hover:text-white'
      }
      transition duration-150 ease-in-out`}
  >
    {icon}
    {children}
  </a>
);

export default Navbar;
