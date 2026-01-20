import React from "react";
import CenterTitle from "../components/CenterTitle";
import TestimonialsSection from "../module/TestimonialsSection";
import CertificateSection from "../module/CertificateSection";
import SubscribeSection from "../module/SubscribeSection";
import TeamSectionAbout from "../module/TeamSectionAbout";

export default function Courses() {
  return (
    <div className="pt-24 ">
      <div className="max-w-4xl mx-auto px-10 mt-36  gap-12 items-center">
        <div className="mt-20">
          <CenterTitle
            subtitle={"Enjoy your studying!"}
            title={"Our online courses"}
          />
        </div>
        
        </div>
        <TeamSectionAbout/>

        <div>
        <TestimonialsSection/>
        <CertificateSection/>
        <SubscribeSection/>
        </div>
      </div>
    
  );
}
