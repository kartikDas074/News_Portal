import React from "react";
import Image from "next/image";
import Link from "next/link";
import { CiBookmark, CiShare2 } from "react-icons/ci";
import { AiFillStar, AiOutlineEye } from "react-icons/ai";
import { HiFire } from "react-icons/hi"; // ট্রেন্ডিং নিউজের জন্য একটা প্রফেশনাল আইকন

const Newscard = ({ data }) => {
  const {
    _id,
    rating,
    total_view,
    title,
    author,
    thumbnail_url,
    details,
    others_info, 
  } = data;

  
  const cleanDate = author?.published_date ? author.published_date.split(" ")[0] : "No Date";

  return (
    <div className="w-[90%] mx-auto bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between">
      
      <div>
     
        <div className="flex items-center justify-between px-5 py-4 bg-gray-50/70 dark:bg-zinc-800/30 border-b border-gray-100 dark:border-zinc-800/60">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gray-200 dark:border-zinc-700 bg-gray-100">
              <Image
                src={author?.img || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"}
                alt={author?.name || "author"}
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col">
              <h2 className="text-sm font-bold text-gray-800 dark:text-zinc-200 hover:text-blue-600 transition cursor-pointer">
                {author?.name || "Unknown Author"}
              </h2>
              <p className="text-xs text-gray-400 font-medium mt-0.5">
                {cleanDate}
              </p>
            </div>
          </div>

         
          <div className="flex items-center gap-1 text-gray-500 dark:text-zinc-400">
            <button className="p-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-zinc-800/50 hover:text-orange-500 transition cursor-pointer" title="Bookmark">
              <CiBookmark className="text-xl stroke-[0.5]" />
            </button>
            <button className="p-2 rounded-full hover:bg-gray-200/50 dark:hover:bg-zinc-800/50 hover:text-blue-500 transition cursor-pointer" title="Share">
              <CiShare2 className="text-xl stroke-[0.5]" />
            </button>
          </div>
        </div>

    
        <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-100 border-b border-gray-100 dark:border-zinc-800">
          <Image
            src={thumbnail_url}
            alt={title}
            fill
            sizes="(max-w-768px) 100vw, 600px"
            className="object-cover transition-transform duration-500 hover:scale-[1.02]"
            priority
          />
         
          {others_info?.is_trending && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-[11px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <HiFire className="text-xs" />
              Trending
            </div>
          )}
        </div>

        
        <div className="p-5 pb-0">
        
          <h1 className="text-xl font-extrabold text-gray-900 dark:text-zinc-100 leading-snug tracking-tight hover:text-orange-500 transition duration-200 cursor-pointer">
            {title}
          </h1>

         
          <p className="text-sm text-gray-600 dark:text-zinc-400 mt-3 leading-relaxed font-normal">
            {details?.length > 250 ? `${details.slice(0, 250)}...` : details}
            {details?.length > 250 && (
              <Link href={`/Detail/${_id}`} className="text-orange-500 font-bold ml-1.5 hover:text-orange-600 transition inline-block">
                Read More
              </Link>
            )}
          </p>
        </div>
      </div>


      <div className="p-5">
        <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-zinc-800/60">
          
    
          <div className="flex items-center gap-1.5">
            <div className="flex text-orange-400 text-base">
              {Array.from({ length: 5 }).map((_, i) => {
                const ratingNumber = rating?.number || 0;
               
                return (
                  <AiFillStar 
                    key={i} 
                    className={i < Math.floor(ratingNumber) ? "text-orange-400" : "text-gray-200 dark:text-zinc-700"} 
                  />
                );
              })}
            </div>
            <span className="text-sm font-bold text-gray-700 dark:text-zinc-300 pt-0.5">
              {rating?.number || "0.0"}
            </span>
          </div>

         
          <div className="flex items-center gap-1.5 text-gray-500 dark:text-zinc-400">
            <AiOutlineEye className="text-lg" />
            <span className="text-sm font-bold tracking-wide">
              {total_view || 0}
            </span>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Newscard;