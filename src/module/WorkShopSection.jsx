import React from 'react'
import SecondBtn from '../components/SecondBtn'
import CenterTitle from '../components/CenterTitle'
import EventsSection from './EventsSection'
import PrimaryButton from '../components/PrimaryButton'
import { useEffect } from 'react'
export default function WorkShopSection() {
  
  
    return (

    <div className='px-20 py-20 workshops'>
        <div className='flex flex-col items-center'>
            <CenterTitle 
            subtitle={"Our Events"}
            title={"Lectures & workshops"}
            />
            <EventsSection/>

                <div className='gap-10 mt-16 flex items-center'>
                    <p className=' text-3xl font-bold'>Do you want more?</p>
                    <PrimaryButton
                    title={"Explore all events"}
                    />

                </div>
        

        </div>
    </div>
)
}
