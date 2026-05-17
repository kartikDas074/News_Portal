import React from 'react';
import { FaFacebook, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { IoLogoGithub, IoLogoGoogle } from 'react-icons/io';

const Social = () => {
  return (
    <div className="w-full flex flex-col gap-6 select-none mt-[90px]">
      
      {/* 1. Login With Section */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
        <h2 className="text-base font-bold text-gray-950 dark:text-zinc-100 tracking-tight mb-4 flex items-center gap-2">
          <span className="w-1 h-4 bg-indigo-600 rounded-full"></span>
          Login With
        </h2>
        
        <div className="flex flex-col gap-2.5">
          {/* Google Login Button */}
          <button className="btn btn-outline hover:bg-zinc-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300 border-gray-300 dark:border-zinc-700 justify-start gap-3正常 normal-case font-semibold rounded-xl w-full">
            <IoLogoGoogle className="text-xl text-[#EA4335]" />
            <span>Login With Google</span>
          </button>
          
          {/* Github Login Button */}
          <button className="btn btn-outline hover:bg-zinc-50 dark:hover:bg-zinc-800 text-gray-700 dark:text-zinc-300 border-gray-300 dark:border-zinc-700 justify-start gap-3 normal-case font-semibold rounded-xl w-full">
            <IoLogoGithub className="text-xl text-black dark:text-white" />
            <span>Login with Github</span>
          </button>
        </div>
      </div>

      {/* 2. Find Us On Section */}
      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 pb-2">
          <h2 className="text-base font-bold text-gray-950 dark:text-zinc-100 tracking-tight flex items-center gap-2">
            <span className="w-1 h-4 bg-indigo-600 rounded-full"></span>
            Find Us on
          </h2>
        </div>
        
        {/* Social Links List Group */}
        <div className="flex flex-col border-t border-gray-100 dark:border-zinc-800/60">
          
          {/* Facebook Link */}
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-5 py-3.5 text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/50 hover:text-[#1877F2] dark:hover:text-[#1877F2] font-medium border-b border-gray-100 dark:border-zinc-800/60 transition-colors duration-200"
          >
            <FaFacebook className="text-xl text-[#1877F2]" />
            <span className="text-sm md:text-base">Facebook</span>
          </a>

          {/* Twitter (X) Link */}
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-5 py-3.5 text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/50 hover:text-black dark:hover:text-white font-medium border-b border-gray-100 dark:border-zinc-800/60 transition-colors duration-200"
          >
            <FaXTwitter className="text-xl text-black dark:text-white" />
            <span className="text-sm md:text-base">Twitter</span>
          </a>

          {/* Linkedin Link */}
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-5 py-3.5 text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800/50 hover:text-[#0A66C2] dark:hover:text-[#0A66C2] font-medium transition-colors duration-200"
          >
            <FaLinkedin className="text-xl text-[#0A66C2]" />
            <span className="text-sm md:text-base">LinkedIn</span>
          </a>

        </div>
      </div>

    </div>
  );
};

export default Social;