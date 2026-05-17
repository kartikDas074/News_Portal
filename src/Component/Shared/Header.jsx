import React from 'react';
import logo from '../../Assets/logo.png';
import Image from 'next/image';
import { format } from "date-fns";

const Header = () => {
  return (
    <header className="flex flex-col items-center justify-center text-center py-6 px-4 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
      
   
      <div className="w-full max-w-[280px] md:max-w-[320px] transition-transform duration-300 hover:scale-102">
        <Image
          src={logo}
          alt='Logo'
          width={500}
          height={300}
          priority 
          className="w-full h-auto object-contain"
        />
      </div>


      <p className="mt-3 text-sm md:text-base font-medium tracking-wide text-gray-500 dark:text-gray-400 italic">
        Journalism Without Fear or Favour
      </p>

    
      <div className="mt-2 flex items-center gap-1.5 text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-700 dark:text-gray-300">
        <span className="text-red-500 font-bold animate-pulse">●</span>
        <span>{format(new Date(), "EEEE, MMM dd, yyyy")}</span>
      </div>

    </header>
  );
};

export default Header;