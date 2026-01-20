import { faCircleCheck, faPlay } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import SecondBtn from '../components/SecondBtn'
import PrimaryButton from '../components/PrimaryButton'
import HeroSection from '../module/HeroSection'
import Title from '../components/Title'
import BenefitsSection from '../module/BenefitsSection'
import TeamSection from '../module/TeamSection'
import WorkShopSection from '../module/WorkShopSection'
import CertificateSection from '../module/CertificateSection'
import MeetTeamSection from '../module/MeetTeamSection'
import BlogSection from '../module/BlogSection'
import SubscribeSection from '../module/SubscribeSection'
import TestimonialsSection from '../module/TestimonialsSection'
import { ToastContainer, toast } from 'react-toastify';
  
export default function Home() {
      const notify = () => toast.success("Wow so easy!")
      const error = () => toast.error("Wow so easy!")
      const info = () => toast.info("Wow so easy!")
      const warning = () => toast.warning("Wow so easy!")
        return (
     <div>
    <div className='banner pt-24'>
      
      <div className="max-w-7xl mx-auto px-10 mt-36 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

        <div>
          <button className="flex items-center gap-3">
            <span className="w-14 h-14 text-sm font-bold rounded-full 
              shadow-[0_-2px_20px_7px_rgba(239,68,68,0.5)]
              flex items-center justify-center bg-red-500">
                <FontAwesomeIcon icon={faPlay} className='text-white'/>
            </span>
            Play showreel
          </button>

          <h2 className='font-black text-5xl md:text-6xl mt-6 text-[#1E212C] leading-tight'>
            Enjoy studying <br />
            with Createx <br />
            Online Courses
          </h2>

          <div className='flex gap-6 mt-12'>
            <SecondBtn title="About us" />
            <PrimaryButton title="Explore courses" />
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="src/assets/images/illustration.png"
            alt="Person studying"
            className="w-full max-w-xl "
          />
        </div>

      </div>

<div className="mt-24 py-10">
        <div className="max-w-7xl mx-auto px-4  grid grid-cols-4 gap-8 text-center text-[#1E212C]">
          
          <div className='flex justify-center items-center gap-2'>
            <p className="text-5xl opacity-85 font-black">1200</p>
            <p className="">Students graduated</p>
          </div>
          
          <div className='flex justify-center items-center gap-2'>
            <p className="text-5xl opacity-85 font-black">84</p>
            <p className="">Completed courses</p>
          </div>

          <div className='flex justify-center items-center gap-2'>
            <p className="text-5xl opacity-85 font-black">16</p>
            <p className="">Qualified tutors</p>
          </div>

          <div className='flex justify-center items-center gap-2'>
            <p className="text-5xl opacity-85 font-black">5</p>
            <p className="">Years of experience</p>
          </div>

        </div>
      </div>
       
          </div>
          <div>
             <HeroSection/>
       <TeamSection/>
       <BenefitsSection
        title="Only practicing tutors"
  description="Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames dictum suspendisse..."
  image="src/assets/images/Benefit_illustration.png"
       />

       <WorkShopSection/>
       <TestimonialsSection/>
       <CertificateSection/>
       <MeetTeamSection/>
       <BlogSection/>
       <SubscribeSection/>


          </div>
          
                  <button onClick={notify}>Notify!</button>
                  <button onClick={error}>Error!</button>
                  <button onClick={info}>Info!</button>
                  <button onClick={warning}>Warning!</button>
                  <ToastContainer/>

   </div>
  )
}
