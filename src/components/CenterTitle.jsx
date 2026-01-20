import React from "react";


export default function CenterTitle({ subtitle, title }) {
  return (
    <div className="flex flex-col items-center text-center mb-12">
      <p className="text-sm font-bold tracking-widest text-[#1E212C] opacity-70">
        {subtitle}
      </p>
      <h2 className="text-4xl font-extrabold text-[#1E212C] mt-2">
        {title}
      </h2>
    </div>
  );
}
