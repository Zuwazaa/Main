import React from "react";
import PrimaryButton from "../components/PrimaryButton";

export default function NewsletterSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
        
      <div className="grid grid-cols-2 items-center gap-12  rounded-2xl p-12">
        
        <div className="flex justify-center">
          <img
            src="src/assets/images/Blogillustration.png"
            alt="Newsletter Illustration"
            className="max-w-full"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Want to get the best articles weekly?
            <br />
            Subscribe to our newsletter!
          </h2>
          <div className="flex items-center gap-4 mb-4">
            <input
              type="email"
              placeholder="Your working email"
              className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
<PrimaryButton title={"Subscribe"}/>
          </div>
          <label className="flex items-center text-sm text-gray-600 gap-2">
            <input
              type="checkbox"
              className="text-orange-500"
            />
            I agree to receive communications from Creatax Online School
          </label>
        </div>
      </div>
    </section>
  );
}
