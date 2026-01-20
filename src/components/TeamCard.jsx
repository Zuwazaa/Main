import React from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function TeamCard({ teacher }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition duration-300">
      <div className="relative">
        <img
          src={teacher.image}
          alt={teacher.name}
          className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
          <a
            href="#"
            className="text-white text-lg hover:text-yellow-400 transition"
          >
            <FaFacebookF />
          </a>
          <a
            href="#"
            className="text-white text-lg hover:text-yellow-400 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="#"
            className="text-white text-lg hover:text-yellow-400 transition"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>

      <div className="text-center py-5">
        <h3 className="text-lg font-semibold text-gray-900">
          {teacher.name}
        </h3>
        <p className="text-sm text-gray-500">{teacher.role}</p>
      </div>
    </div>
  );
}
