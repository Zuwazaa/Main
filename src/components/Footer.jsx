import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaTelegramPlane,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <div className="">
      <footer className="bg-[#1E212C]  text-gray-300 pt-16 pb-6">
        <div className="container mx-auto px-8 grid grid-cols-4  gap-10 border-b border-gray-700 pb-10">
          <div>
            <h2 className="text-white font-extrabold text-2xl  mb-4">
              CREATE<span className="text-red-500">X</span>
            </h2>
            <p className="text-sm leading-relaxed mb-6">
              Createx Online School is a leader in online studying. We have lots
              of courses and programs from the main market experts. We provide
              relevant approaches to online learning, internships, and
              employment in the largest companies in the country.
            </p>
            <div className="flex gap-4 text-lg">
              <FaFacebookF className="hover:text-red-500 cursor-pointer" />
              <FaTwitter className="hover:text-red-500 cursor-pointer" />
              <FaYoutube className="hover:text-red-500 cursor-pointer" />
              <FaTelegramPlane className="hover:text-red-500 cursor-pointer" />
              <FaInstagram className="hover:text-red-500 cursor-pointer" />
              <FaLinkedinIn className="hover:text-red-500 cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">SITE MAP</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-red-500">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Courses
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Events
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Contacts
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">COURSES</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-red-500">
                  Marketing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Management
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  HR & Recruiting
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500">
                  Development
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">CONTACT US</h3>
            <p className="text-sm mb-2">📞 (405) 555-0128</p>
            <p className="text-sm mb-6">✉️ hello@createx.com</p>

            <h3 className="text-white font-bold text-lg mb-3">
              SIGN UP TO OUR NEWSLETTER
            </h3>
            <div className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="px-3 py-2 w-full rounded-l-md text-gray-900 text-sm"
              />
              <button className="bg-red-500 text-white px-4 rounded-r-md hover:bg-red-600">
                →
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">
              *Subscribe to our newsletter to receive communications and early
              updates from Createx SEO Agency.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm mt-6">
          <p>
            © All rights reserved. Made with{" "}
            <span className="text-red-500">♥</span> by Createx Studio
          </p>
          <a href="#" className="hover:text-red-500 mt-2 md:mt-0">
            GO TO TOP
          </a>
        </div>
      </footer>
    </div>
  );
}
