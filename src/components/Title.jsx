import React from "react";

export default function Title({ subtitle, title }) {
  return (
    <div className="mb-6">
      <p className="font-bold text-[#1E212C] opacity-90  pb-1">
        {subtitle}
      </p>
      <h2 className="text-4xl font-extrabold text-[#1E212C] mt-2">
        {title}
      </h2>
    </div>
  );
}
