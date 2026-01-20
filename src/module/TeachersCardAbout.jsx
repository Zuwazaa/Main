import React from "react";

export default function TeachersCardAbout({ teacher }) {
  const badgeColors = {
    Marketing: "bg-green-500",
    Management: "bg-blue-500",
    Design: "bg-pink-500",
    Development: "bg-purple-500",
    "HR & Recruiting": "bg-yellow-500",
  };

  

  return (
    <div className="w-full bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden">
      
      <div className="bg-[#FFD447] h-[260px] flex items-center justify-center">
        <img
          src={teacher.url}
          alt={teacher.name}
          className="w-full h-full object-cover rounded-md"
        />
      </div>

      <div className="px-5 pt-5 pb-6">
        <span
          className={`inline-block text-white text-xs font-semibold px-2.5 py-1 rounded-md ${
            badgeColors[teacher.work] || "bg-gray-400"
          }`}
        >
          {teacher.work}
        </span>

        <h3 className="font-semibold text-lg mt-3 text-gray-900 leading-snug">
      <a href={`/courses/${teacher.id}`}> {teacher.description}</a>
        </h3>

        <p className="text-gray-500 mt-3">
          <span className="text-red-500 font-semibold">
            ${teacher.salary || 0}
          </span>{" "}
          | by{" "}
          <span className="text-gray-800 font-medium">{teacher.name}</span>
        </p>
      </div>

    </div>
  );
}
