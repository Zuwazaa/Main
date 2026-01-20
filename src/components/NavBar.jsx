import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import AboutUs from "../pages/AboutUs";
import Courses from "../pages/Courses";
import Contacts from "../pages/Contacts";
import Blog from "../pages/Blog";
import Events from "../pages/Events";
import Button from "./PrimaryButton";
import AuthModal from "./AuthModal";

export default function NavBar() {
    const [open, setOpen] = useState(false);

  return (
    <div className=" px-56 py-4 flex absolute justify-between w-full ">
      <div className="flex gap-14   items-center">
        <NavLink to={""}>< img  src="src/assets/images/logo.png" alt="logo" /></NavLink>
        <ul className="flex gap-10 font-bold">
            <li className="hover:text-[#FF3F3A]"><NavLink to={"about"} className={({isActive}) =>
            isActive ? "text-[#FF3F3A]" : "to-black"
            }
            >About Us</NavLink></li>
            <li className="hover:text-[#FF3F3A]"><NavLink to={'courses'} className={({isActive}) =>
            isActive ? "text-[#FF3F3A]" : "to-black"
            }>Courses</NavLink></li>
            <li className="hover:text-[#FF3F3A]"><NavLink to={"events"} className={({isActive}) =>
            isActive ? "text-[#FF3F3A]" : "to-black"
            }>Events</NavLink></li>
            <li className="hover:text-[#FF3F3A]"><NavLink to={"blog"} className={({isActive}) =>
            isActive ? "text-[#FF3F3A]" : "to-black"
            }>Blog</NavLink></li>
            <li className="hover:text-[#FF3F3A]"><NavLink to={"contacts"} className={({isActive}) =>
            isActive ? "text-[#FF3F3A]" : "to-black"
            }>Contacts</NavLink></li>

        </ul>
      </div>


<div className="flex">
<button className="px-10 py-4 border rounded bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-bold" onClick={() => setOpen(true)}>
  Get consultation
</button>

<AuthModal open={open} setOpen={setOpen} />
        <button className="px-4">Log in / Register</button>
      </div>

    </div>
  );
}