import React from "react"; 
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaTelegram,
  FaInstagram,
  FaLinkedinIn,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Input from "../components/Input";
import PrimaryButton from "../components/PrimaryButton";

export default function Contact() {
  return (
    <div className="w-full px-10 py-20 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 mb-20">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">
            CONTACT INFO
          </h3>
          <h1 className="text-4xl font-bold mb-8">Get in touch</h1>

          <div className="space-y-5">
            <Info icon={<FaEnvelope />} title="Talk to us:" value="hello@createx.com" />
            <Info icon={<FaPhone />} title="Call:" value="(405) 555-0128" />
            <Info
              icon={<FaMapMarkerAlt />}
              title="Address:"
              value="2464 Royal Ln. Mesa, New Jersey 45463, USA"
            />
          </div>

          <h3 className="mt-8 mb-3 font-semibold">FOLLOW US:</h3>
          <div className="flex gap-5 text-gray-600 text-xl">
            <Social icon={<FaFacebookF />} />
            <Social icon={<FaTwitter />} />
            <Social icon={<FaYoutube />} />
            <Social icon={<FaTelegram />} />
            <Social icon={<FaInstagram />} />
            <Social icon={<FaLinkedinIn />} />
          </div>
        </div>

        <div className="w-full h-64 shadow-lg rounded-lg overflow-hidden">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=lakewood&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full"
          />
        </div>
      </div>

      <section className="bg-white py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <div className="flex justify-center">
            <img
              src="src/assets/images/ContacTillustration.png  "
              alt="Contact"
              className="max-w-full"
            />
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest text-gray-500 uppercase mb-2">
              Any questions?
            </p>

            <h2 className="text-4xl font-bold mb-8">
              Drop us a line
            </h2>

            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="First Name*" placeholder="Your first name" />
                <Input label="Last Name*" placeholder="Your last name" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Email*" placeholder="Your working email" type="email" />
                <Input label="Phone" placeholder="Your phone number" />
              </div>

              <div>
                <label className="block text-sm mb-1 text-gray-700">
                  Message*
                </label>
                <textarea
                  rows={5}
                  placeholder="Your message"
                  className="w-full border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
<div className="flex items-center">
           <label className="flex items-center gap-2 text-sm text-gray-600">
                <input type="checkbox" className="text-orange-500" />
                I agree to receive communications from Creatix Online School
              </label>

</div>
     
        <PrimaryButton title="Send a Message"/>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

const Info = ({ icon, title, value }) => (
  <div className="flex items-start gap-4">
    <span className="text-red-500 text-xl mt-1">{icon}</span>
    <div>
      <p className="font-semibold">{title}</p>
      <p className="text-gray-600">{value}</p>
    </div>
  </div>
);

const Social = ({ icon }) => (
  <span className="hover:text-[#FF3F3A] cursor-pointer">
    {icon}
  </span>
);
