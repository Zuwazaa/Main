import React from "react";
import CenterTitle from "../components/CenterTitle";
import SubscribeSection from "../module/SubscribeSection";
import SecondBtn from "../components/SecondBtn";
import { FaArrowRight } from "react-icons/fa";

export default function Events() {
  const events = [
    {
      id: 1,
      day: "05",
      month: "August",
      time: "11:00 – 14:00",
      title:
        "Formation of the organizational structure of the company in the face of uncertainty.",
      type: "Online master-class",
    },
    {
      id: 2,
      day: "24",
      month: "July",
      time: "11:00 – 12:30",
      title: "Building a customer service department. Best Practices.",
      type: "Online lecture",
    },
    {
      id: 3,
      day: "16",
      month: "July",
      time: "10:00 – 13:00",
      title:
        "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
      type: "Online workshop",
    },
    {
      id: 4,
      day: "08",
      month: "September",
      time: "09:00 – 11:00",
      title: "Effective leadership in remote teams.",
      type: "Online seminar",
    },
    {
      id: 5,
      day: "12",
      month: "September",
      time: "14:00 – 16:00",
      title: "Introduction to agile project management.",
      type: "Online lecture",
    },
    {
      id: 6,
      day: "20",
      month: "August",
      time: "10:00 – 12:00",
      title: "Design thinking for product innovation.",
      type: "Online workshop",
    },
    {
      id: 7,
      day: "28",
      month: "August",
      time: "13:00 – 15:00",
      title: "Data-driven marketing strategies.",
      type: "Online master-class",
    },
    {
      id: 8,
      day: "03",
      month: "July",
      time: "15:00 – 17:00",
      title: "UX research techniques for beginners.",
      type: "Online lecture",
    },
    {
      id: 9,
      day: "18",
      month: "September",
      time: "10:00 – 12:30",
      title: "Advanced prototyping methods in product design.",
      type: "Online workshop",
    },
  ];

  return (
    <div className="pt-24">
      <div className="max-w-[1380px] mb-10 mx-auto px-10 mt-36 gap-12 items-center">
        <div className="mt-20">
          <CenterTitle
            subtitle={"Our Events"}
            title={"Lectures, workshops & master-classes"}
          />
        </div>

        <div className="space-y-6 mt-10">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white grid grid-cols-12 py-8 px-10 gap-10 rounded-lg hover:shadow-2xl transition shadow-lg items-center"
            >
              <div className="col-span-2 flex gap-4 items-center">
                <div className="text-[#FF3F3A] font-black text-5xl">
                  {event.day}
                </div>
                <div>
                  <div className="font-bold text-xl">{event.month}</div>
                  <span className="text-[#787A80]">{event.time}</span>
                </div>
              </div>

              <div className="col-span-8">
                <div className="font-bold text-xl mb-1">{event.title}</div>
                <span className="text-[#787A80]">{event.type}</span>
              </div>

              <div className="col-span-2">
                <SecondBtn title="View more" />
              </div>
            </div>
          ))}
        </div>

        <div>
          <ul className="flex justify-center gap-5 mt-14 items-center">
            <li className="text-[#FF3F3A] cursor-pointer font-bold">1</li>
            <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]">
              2
            </li>
            <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]">
              3
            </li>
            <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]">
              4
            </li>
            <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]">
              <FaArrowRight />
            </li>
          </ul>
        </div>
      </div>

      <SubscribeSection />
    </div>
  );
}
