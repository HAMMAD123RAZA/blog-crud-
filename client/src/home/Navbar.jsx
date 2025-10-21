import React, { useEffect, useState } from 'react';
import { BiMenu } from 'react-icons/bi';
import { Link, useNavigate } from 'react-router-dom';
import { CiSaveUp2 } from "react-icons/ci";
import { getCurrentUser } from '../../utils/cookie';

const NavbarData = {
  menu: [
    { title: "Home", href: '/' },
    { title: "About", href: '/About' },
    { title: "Blog", href: '/blogs' },
    { title: "Updates", href: '/Updates' }
  ]
};

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null); // Use state instead
  const navigate = useNavigate();

  // Check for user on mount and update state
  useEffect(() => {
    const currentUser = getCurrentUser();
    setUser(currentUser);
  }, []); // Remove the redirect logic from here

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <div className="bg-linear-to-r from-gray-500 to-gray-800 p-5 h-24 w-full flex justify-between items-center">
        <Link to={'/'} className="text-white text-2xl font-bold">
          Blogs
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:block">
          <ul className="flex space-x-6">
            {NavbarData.menu.map((item, id) => (
              <li key={id}>
                <Link 
                  to={item.href} 
                  className="text-white hover:text-gray-300 transition-all ease-in-out duration-300 hover:border-b-2 border-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Icons */}
        <div className="hidden md:flex md:items-center space-x-4">
          <div>
            <CiSaveUp2 className='cursor-pointer text-white hover:text-gray-300' size={28}  />
          </div>
          {!user && (
            <div>
              <Link className='text-white hover:text-gray-300' to='/register'>Register</Link>
            </div>
          )}
          {user && (
            <div>
              <span className='text-white'>Welcome, {user.email}</span>
            </div>
          )}
        </div>

        {/* Mobile Menu Button (Hamburger) */}
        <button 
          className='md:hidden' 
          onClick={toggleMobileMenu}
        >
          <BiMenu color='white' size={32} />
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-900 w-full">
          <ul className='flex flex-col p-4'>
            {NavbarData.menu.map((item, id) => (
              <li 
                key={id} 
                className="mb-2"
              >
                <Link 
                  to={item.href} 
                  className="block text-white hover:text-gray-300 py-2" 
                  onClick={toggleMobileMenu}
                >
                  {item.title}
                </Link>
              </li>
            ))}
            {!user && (
              <li className="mb-2">
                <Link 
                  to="/user/register" 
                  className="block text-white hover:text-gray-300 py-2" 
                  onClick={toggleMobileMenu}
                >
                  Register
                </Link>
              </li>
            )}
            <li>
              <Link 
                to="/saved" 
                className="block text-white hover:text-gray-300 py-2" 
                onClick={toggleMobileMenu}
              >
                Save
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;