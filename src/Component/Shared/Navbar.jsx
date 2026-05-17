import Link from 'next/link';
import React from 'react';
import Image from "next/image";
import user from "../../Assets/user.png";
import Navlink from './Navlink';

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 max-w-7xl mx-auto px-4 py-3 md:py-4 sticky top-0 z-50 border-b border-base-200/60 backdrop-blur-md bg-opacity-90">
      
     
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-1 mr-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-3 shadow-xl bg-base-100 rounded-box w-52 border border-base-200 gap-2">
            <li><Navlink href="/" className="font-medium text-base py-2 text-gray-300">Home</Navlink></li>
            <li><Navlink href="/Pages/about" className="font-medium text-base py-2 text-gray-300">About</Navlink></li>
            <li><Navlink href="/Pages/career" className="font-medium text-base py-2 text-gray-300">Career</Navlink></li>
          </ul>
        </div>
       
        <Link href="/" className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent select-none">
          NewsPortal
        </Link>
      </div>

      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-6 text-base font-medium text-base-content/80">
          <li>
            <Navlink href="/" className="hover:text-indigo-600 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all duration-200">
              Home
            </Navlink>
          </li>
          <li>
            <Navlink href="/Pages/about" className="hover:text-indigo-600 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all duration-200">
              About
            </Navlink>
          </li>
          <li>
            <Navlink href="/Pages/career" className="hover:text-indigo-600 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 transition-all duration-200">
              Career
            </Navlink>
          </li>
        </ul>
      </div>

      
      <div className="navbar-end gap-3.5">
        
        {/* User Avatar */}
        <div className="avatar cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95">
          <div className="w-10 h-10 rounded-full ring ring-indigo-600/20 ring-offset-base-100 ring-offset-2 overflow-hidden bg-base-200 relative">
            <Image
              src={user}
              alt='User Profile'
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
        <Link href={'/Login'}>
            <button className="btn btn-md min-h-[40px] h-[40px] bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg border-none shadow-lg shadow-indigo-600/20 transform hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 text-sm md:text-base px-5 md:px-6">
          Sign In
        </button>
        </Link>
       
       

      </div>
    </div>
  );
};

export default Navbar;