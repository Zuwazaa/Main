import React from "react";
import { FaRegClock, FaRegCalendarAlt } from "react-icons/fa";

export default function BlogCard2({ post }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition duration-300 overflow-hidden">
      <div
        className={`h-56 flex items-center justify-center`}
      >
        <img src={post.image} alt={post.title} className="h-56" />
      </div>

      <div className="p-6">
    
        <div className="flex items-center justify-between mb-2 text-gray-500 text-sm">
          <span className="bg-[#03CEA4] text-white">{post.category}</span>
          <div className="flex items-center gap-2">
            
            <span>{post.date}</span>
            <span>{post.time}</span>
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-orange-600 cursor-pointer">
          {post.title}
        </h3>

        <p className="text-gray-500 text-sm mb-4">{post.description}</p>

        <a
          href="#"
          className=" font-semibold flex items-center gap-1 text-sm hover:gap-2 transition"
        >
          <div className=" text-gray-900 hover:text-[#FF3F3A]">{post.cta} </div><span className="text-[#FF3F3A]">→</span>
        </a>
      </div>
    </div>
  );
}
