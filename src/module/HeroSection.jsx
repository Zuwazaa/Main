import React from 'react'
import Title from '../components/Title'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-solid-svg-icons'
import PrimaryButton from '../components/PrimaryButton'

export default function HeroSection() {
  return (
    <div>
 <div className="max-w-7xl mx-auto px-6  py-20 grid grid-cols-2 gap-28 items-center">

      <div>
        <img
          src="src/assets/images/HeroSection.png"
          alt="Student"
          className="w-full rounded-lg"
        />
      </div>

      <div>
    <div className="">
      <Title
        subtitle="WHO WE ARE"
        title="Why Createx?"
      />
    </div>
        <ul className="space-y-3 text-gray-600 mb-8 max-w-[400px]">
          <li className="flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[#FF3F3A] mt-1" />
A fermentum in morbi pretium aliquam adipiscing donec tempus.          </li>
          <li className="flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[#FF3F3A] mt-1" />
Vulputate placerat amet pulvinar lorem nisl.          </li>
          <li className="flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[#FF3F3A] mt-1" />
Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.          </li>
          <li className="flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[#FF3F3A] mt-1" />
Etiam duis lobortis in fames ultrices commodo nibh.          </li>
          <li className="flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[#FF3F3A] mt-1" />
Tincidunt sagittis neque sem ac eget.          </li>
          <li className="flex gap-3">
            <FontAwesomeIcon icon={faCircleCheck} className="text-[#FF3F3A] mt-1" />
Ultricies amet justo et eget quisque purus vulputate dapibus tortor.          </li>
        </ul>


        <PrimaryButton title="More About Us" />
      </div>

    </div>


    </div>
  )
}
