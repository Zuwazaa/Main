import React from "react";
import PrimaryButton from "../components/PrimaryButton";

export default function SubscribeSection() {
  return (
    <section className="relative bg-gradient-to-r from-pink-100 to-orange-100 py-20 overflow-hidden">
    
      <img
        src="src/assets/images/illustration .png"
        alt=""
        className="absolute bottom-0 left-0 w-40 md:w-52 lg:w-60"
      />

      
      <img
        src="src/assets/images/illustration .png"
        alt=""
        className="absolute bottom-0 right-0 w-40 md:w-52 lg:w-60"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center px-4">
        <p className="text-xs uppercase tracking-widest text-gray-600 mb-2">
          Don’t miss anything
        </p>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          Subscribe to the Createx School <br /> announcements
        </h2>

        <form className="flex  justify-center items-center flex-wrap gap-5">
          <input
            type="email"
            placeholder="Your working email"
            className="px-4 py-3 w-64 md:w-80 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <PrimaryButton title='Subscribe'/>         
      </form>
      </div>
    </section>
  );
}
