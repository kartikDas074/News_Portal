import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowLeft } from 'react-icons/fa';

const Detailnws = async ({ params }) => {
   
    const { nwid } = await params; 

    const detail = await fetch(`https://openapi.programming-hero.com/api/news/${nwid}`, {
        cache: "no-store"
    });

    const nws = await detail.json();
    const news_detail = nws?.data?.[0];

    if (!news_detail) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center text-center w-[80vw] mx-auto">
                <div className="bg-white border rounded-2xl px-8 py-10 shadow-sm">
                    <h2 className="text-xl font-bold text-gray-600">
                        News not found!
                    </h2>
                </div>
            </div>
        );
    }

    const { title, image_url, details, category_id } = news_detail;

    return (
    <div className="w-[80vw] mx-auto px-4 md:px-8 py-12 mt-8 select-none">

        {/* Header */}
        <h2 className="text-xs md:text-sm tracking-[0.25em] font-bold text-gray-400 uppercase mb-6 text-center">
            Dragon News
        </h2>

        {/* Card */}
        <div className="bg-white/90 backdrop-blur-md border border-gray-200 rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">

            {/* Image */}
            <div className="relative w-full aspect-[16/9] bg-gray-100 overflow-hidden">
                <Image
                    src={image_url}
                    alt={title}
                    fill
                    className="object-cover scale-105 hover:scale-110 transition-transform duration-700"
                    priority
                />
            </div>

            {/* Content */}
            <div className="p-6 md:p-10 space-y-6">

                {/* Title */}
                <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 leading-tight tracking-tight">
                    {title}
                </h1>

                {/* Divider */}
                <div className="w-20 h-[3px] bg-[#D72050] rounded-full"></div>

                {/* Description */}
                <p className="text-gray-600 text-sm md:text-base leading-loose whitespace-pre-line text-justify">
                    {details}
                </p>

                {/* Button */}
                <div className="pt-4">
                    <Link
                        href={`/CatagoryStore/${category_id}`}
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-[#D72050] to-[#ff2d6f] hover:from-[#b51740] hover:to-[#e11d5a] text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
                    >
                        <FaArrowLeft className="text-sm" />
                        All news in this category
                    </Link>
                </div>

            </div>
        </div>
    </div>
);
};

export default Detailnws;