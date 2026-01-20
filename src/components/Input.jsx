import React from "react";

export default function Input({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="block text-sm mb-1 text-gray-700">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
    </div>
  );
}
