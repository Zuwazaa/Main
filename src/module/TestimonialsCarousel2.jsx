import React from "react";
import { Carousel } from "flowbite-react";
import { FaQuoteLeft } from "react-icons/fa";
import CenterTitle from "../components/CenterTitle";

const testimonials = [
  {
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Eleanor Pena",
    position: "Position, Course",
    img: "src/assets/images/user.png",
  },
  {
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Eleanor Pena",
    position: "Position, Course",
    img: "src/assets/images/user.png",
  },
  {
    text: "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Eleanor Pena",
    position: "Position, Course",
    img: "src/assets/images/user.png",
  },
];

const sponsors = [
  { img: "src/assets/images/companies1.png" },
  { img: "src/assets/images/companies2.png" },
  { img: "src/assets/images/companies3.png" },
  { img: "src/assets/images/companies4.png" },
  { img: "src/assets/images/companies5.png" },
  { img: "src/assets/images/companies5.png" },
  { img: "src/assets/images/companies7.png" },
  { img: "src/assets/images/companies8.png" },
  { img: "src/assets/images/companies9.png" },
  { img: "src/assets/images/companies10.png" },
  { img: "src/assets/images/companies11.png" },
  { img: "src/assets/images/companies12.png" },

];

export default function TestimonialsCarousel2() {
  return (
    <div className="bg-[#F4F5F7] py-20 px-4 flex flex-col items-center text-center">
      
      <p className="uppercase text-sm tracking-widest text-gray-500 font-semibold">
        Testimonials
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-[#1E212C] mt-2">
        What our students say
      </h2>

      <div className="mt-12 w-full max-w-3xl">
        <Carousel slideInterval={5000} indicators={true} leftControl="←" rightControl="→">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-lg px-10 py-10 relative">
              <FaQuoteLeft className="text-[#FF3F3A] text-2xl absolute top-6 left-8" />
              <p className="text-gray-600 text-base leading-relaxed mt-6">{t.text}</p>

              <div className="flex items-center gap-4 mt-8">
                <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover" />
                <div className="text-left">
                  <h4 className="font-bold text-[#1E212C]">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.position}</p>
                </div>
              </div>
            </div>
          ))}
        </Carousel>
      </div>


      <div className="mt-16 w-full flex flex-col items-center">
        <CenterTitle subtitle={"BEST JOBS FOR YOU"} title={"Our students work here"} />

        <div className="grid grid-cols-6 justify-center  gap-10 mt-10 ">
          {sponsors.map((s, idx) => (
            <img 
              key={idx}
              src={s.img}
              alt="company logo"
              className="h-20 object-contain "
            />
          ))}
        </div>
      </div>
    </div>
  );
}
