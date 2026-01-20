import React from "react";

export default function TeachersCard({ teacher }) {
  return (
    <div className="border grid grid-cols-12 ">
      <div className="col-span-4">
        <img
          src={teacher.url}
          className=""
        />
      </div>

      <div className="col-span-8 p-5 flex flex-col justify-between">
        <div>
          <button className="bg-teal-600 text-white px-2 py-1 rounded">
            {teacher.work}
          </button>
        </div>
        <h3 className="font-bold text-xl mt-2">{teacher.description}</h3>
        <p>
          <span className="text-red-700">${teacher.salary}</span> | by{teacher.name}
          {teacher.name}
        </p>
      </div>
    </div>
  );
}
