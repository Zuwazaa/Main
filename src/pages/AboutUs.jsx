import React from "react";
import Title from "../components/Title";
import SubscribeSection from "../module/SubscribeSection";
import BlogSection from "../module/BlogSection";
import SecondBtn from "../components/SecondBtn";
import PrimaryButton from "../components/PrimaryButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import CenterTitle from "../components/CenterTitle";
import BlogCard from "../components/BlogCard";
import BlogCard2 from "../components/BlogCard2";
import MeetTeamSection from "../module/MeetTeamSection";
import MeetTeamSection2 from "../module/MeetTeamSection2";
import { Carousel } from "flowbite-react";
import TestimonialsCarousel from "../module/TestimonialsSection";
import TestimonialsCarousel2 from "../module/TestimonialsCarousel2";
import StudyingProcess from "../components/StudyingProcess";

export default function AboutUs() {
   const posts = [
    {
      category: "Marketing",

      description:
        "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
      cta: "Check courses",
      bgColor: "bg-blue-200",
      image:
        "src/assets/images/marketingAboutUs.png",
    },
    {
      category: "Management",
     
      description:
        "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
      cta: "Check courses",
      bgColor: "bg-green-100",
      image:
        "src/assets/images/managementAboutUs.png",
    },
    {
      category: "HR & Recruting",
      
      description:
        "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
      cta: "Check courses",
      bgColor: "bg-yellow-100",
      image:
        "src/assets/images/recrutingAboutUs.png",
    },
        {
      category: "Design",
      
      description:
        "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
      cta: "Check courses",
      bgColor: "bg-yellow-100",
      image:
        "src/assets/images/designAboutUs.png",
    },
        {
      category: "Development",
      
      description:
        "Odio posuere netus quisque faucibus lectus arcu donec. Eget dictum eu viverra faucibus. Viverra scelerisque consequat.",
      cta: "Check courses",
      bgColor: "bg-yellow-100",
      image:
        "src/assets/images/developmentAboutUs.png",
    },
  ];

  return (
    <div className="pt-24">
      <div className="max-w-7xl mx-auto px-4 mt-36 flex flex-col md:flex-row gap-60 items-center">
        <div className="max-w-xl">
          <Title subtitle="ABOUT US" title="Createx Online School" />

          <p className="text-gray-700 mt-6 leading-relaxed">
            Createx Online School is a leader in online studying. We have lots
            of courses and programs from the main market experts.
          </p>

          <p className="text-gray-600 mt-4 leading-relaxed">
            We provide relevant approaches to online learning, internships and
            employment in the largest companies in the country. Our educational
            programs help you get a new specialty from scratch. During your
            studies, we will help you find a job. Check the courses and online
            events that we organise.
          </p>

          <div className="flex gap-4 mt-8">
            <SecondBtn title="Explore events" />

            <PrimaryButton title="Browse courses" />
          </div>
        </div>

        <div className="max-w-md">
          <img
            src="src/assets/images/AboutIlustration.png"
            className="w-full h-auto"
          />
        </div>
      </div>
<div className="mt-44 mx-80 flex items-center font-semibold gap-4">
        <span className="w-14 h-14 text-sm font-bold rounded-full 
              shadow-[0_-2px_20px_7px_rgba(239,68,68,0.5)]
              flex items-center justify-center bg-red-500">
                <FontAwesomeIcon icon={faPlay} className='text-white'/>
            </span>Watch Video

</div>


<div className="max-w-7xl mx-auto px-4 mt-10">
  <div className="flex  items-start gap-16">

    <div className="w-[800px] rounded-lg overflow-hidden">
      <img
        className="w-full h-[500px] object-cover"
        src="src/assets/images/AboutWork.png"
        alt="Work"
      />
    </div>

    <div className="mt-10 flex flex-col gap-10 text-[#1E212C]">
      <div className="flex items-center gap-4">
        <p className="text-5xl font-black text-[#FF3F3A]">1200</p>
        <p className="text-base">Students graduated</p>
      </div>

      <div className="flex items-center gap-4">
        <p className="text-5xl font-black text-[#FF3F3A]">84</p>
        <p className="text-base">Completed courses</p>
      </div>

      <div className="flex items-center gap-4">
        <p className="text-5xl font-black text-[#FF3F3A]">16</p>
        <p className="text-base">Qualified tutors</p>
      </div>

      <div className="flex items-center gap-4">
        <p className="text-5xl font-black text-[#FF3F3A]">5</p>
        <p className="text-base">Years of experience</p>
      </div>
    </div>

  </div>

<div className="mt-44">
  <CenterTitle subtitle="WE ALWASY STAND FOR" title="Our core values" />
  <div className="grid  grid-cols-4 gap-12">

    <div className="flex flex-col items-center text-center gap-4">
      <div className="w-14 h-14 flex items-center justify-center ">
        <img src="src/assets/images/StructuredApproach.png" alt="" className="w-12 h-12"/>
      </div>
      <h3 className="font-bold text-[#1E212C]">Structured Approach</h3>
      <p className="text-sm text-gray-500 leading-relaxed ">
        Aenean urna dictum adipiscing nec, cras quisque. Nunc in mauris.
      </p>
    </div>

    <div className="flex flex-col items-center text-center gap-4">
      <div className="w-14 h-14 flex items-center justify-center">
        <img src="src/assets/images/ProfessionalFeedbacks.png" alt="" className="w-12 h-12"/>
      </div>
      <h3 className="font-bold text-[#1E212C]">Professional Feedbacks</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Culpa nostrud commodo ea consequat reprehenderit aliquip.
      </p>
    </div>

    <div className="flex flex-col items-center text-center gap-4">
      <div className="w-14 h-14 flex items-center justify-center">
        <img src="src/assets/images/Efficiency.png" alt="" className="w-12 h-12"/>
      </div>
      <h3 className="font-bold text-[#1E212C]">Efficiency</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Viverra scelerisque consequat net. Adipiscing esse consequat.
      </p>
    </div>

    <div className="flex flex-col items-center text-center gap-4">
      <div className="w-14 h-14 flex items-center justify-center">
        <img src="src/assets/images/FlexibleShedule.png" alt="" className="w-12 h-12"/>
      </div>
      <h3 className="font-bold text-[#1E212C]">Flexible Schedule</h3>
      <p className="text-sm text-gray-500 leading-relaxed">
        Aute eiusmod dolore dolore deserunt veniam ad deserunt.
      </p>
    </div>

  </div>


<div className="mt-44">
  <CenterTitle subtitle={"OUR MAIN DIRECTIONS"} title={"What do we teach"}/>

</div>
</div>
    <section className="py-16 ">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
           
        </div>
        <div className="grid grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <BlogCard2 key={index} post={post} />
          ))}
      <div className="bg-[#F4F5F6] text-[20px] font-bold flex justify-center p-16 items-center rounded-xl max-w-5xl h-[420px]">New studying program coming soon...</div>
        </div>
      </div>
    </section>

</div>
<StudyingProcess/>
<MeetTeamSection/>
<MeetTeamSection2/>
<TestimonialsCarousel2/>


<div>
  
</div>
      <BlogSection />
      <SubscribeSection />
    </div>
  );
}
