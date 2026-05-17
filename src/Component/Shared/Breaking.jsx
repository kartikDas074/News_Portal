import React from 'react';
import Marquee from 'react-fast-marquee';

const breakingNews = [
  { id: 1, title: "AI Is Transforming Modern Web Development" },
  { id: 2, title: "Global Markets See Unexpected Growth This Week" },
  { id: 3, title: "New Space Mission Discovers Rare Planet" },
  { id: 4, title: "Football Championship Final Breaks Viewership Record" },
  { id: 5, title: "Next.js 16 Introduces Faster Rendering Features" },
];

const Breaking = () => {
  return (
    <div className="flex items-center bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg overflow-hidden my-4 max-w-7xl mx-auto shadow-sm">
      
      
      <div className="bg-red-600 text-white font-bold text-sm uppercase px-5 py-3 flex items-center gap-2 select-none shrink-0 z-10 shadow-md">
        <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
        Latest
      </div>

      
      <Marquee 
        speed={50} 
        pauseOnHover={true} 
        gradient={true} 
        gradientColor="var(--marquee-gradient-color)" 
        className="text-gray-800 dark:text-zinc-200 font-medium py-2"
      >
        <div className="flex items-center gap-12 pl-6">
          {breakingNews.map((res) => (
            <div key={res.id} className="flex items-center gap-4 whitespace-nowrap cursor-pointer">
           
              <span className="hover:text-red-500 cursor-pointer transition-colors duration-200 text-sm md:text-base">
                {res.title}
              </span>
            
              <span className="text-red-500/60 text-lg select-none">•</span>
            </div>
          ))}
        </div>
      </Marquee>
      
    </div>
  );
};

export default Breaking;