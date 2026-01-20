import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faThumbsUp,
  faBookOpen,
  faComments,
} from "@fortawesome/free-solid-svg-icons";
import CenterTitle from "../components/CenterTitle";

export default function BenefitsSection() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-10 py-10">
        <CenterTitle
        subtitle="Our benefits"
        title="That’s how we do it"
      />
      <div className="flex items-center justify-center gap-10 mb-16 flex-wrap">
        <button className="flex items-center gap-2 text-gray-400 hover:border hover:border-red-400 hover:text-red-600 px-4 py-2 rounded-md font-medium  transition">
          <FontAwesomeIcon icon={faStar} />
          Experienced Tutors
        </button>
        <button className="flex items-center gap-2 text-gray-400 hover:border hover:border-red-400 hover:text-red-600 px-4 py-2 rounded-md font-medium transition">
          <FontAwesomeIcon icon={faThumbsUp} />
          Feedback & Support
        </button>
        <button className="flex items-center gap-2 text-gray-400 hover:border hover:border-red-400 hover:text-red-600 px-4 py-2 rounded-md font-medium transition">
          <FontAwesomeIcon icon={faBookOpen} />
          24/7 Online Library
        </button>
        <button className="flex items-center gap-2 text-gray-400 hover:border hover:border-red-400 hover:text-red-600 px-4 py-2 rounded-md font-medium transition">
          <FontAwesomeIcon icon={faComments} />
          Community
        </button>
      </div>

  <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl">
        <div>
          <h3 className="text-4xl font-black mb-4 text-gray-800">
            Only practicing tutors
          </h3>
          <p className="text-[#424551] leading-relaxed">
            Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames
            dictum suspendisse. Morbi mauris cras massa ut dolor quis sociis
            mollis augue. Nunc, sodales tortor sit diam mi amet massa. Fermentum
            diam diam sociis vestibulum. Nulla nisl accumsan, id dignissim massa
            ut amet. Amet enim, nisi tempus vehicula.
          </p>
        </div>

        <div className="flex justify-center">
          <img
            src="src/assets/images/Benefit_illustration.png"
            alt="Tutors illustration"
            className="w-full max-w-xl"
          />
        </div>
      </div>

    </div>
  );
}
