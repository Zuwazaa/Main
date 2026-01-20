import React from "react";
import SecondBtn from "../components/SecondBtn";

export default function EventsSection() {
  const events = [
    {
      day: "5",
      month: "August",
      time: "11:00 – 14:30",
      title:
        "Formation of the organizational structure of the company in the face of uncertainty",
      type: "Online master-class",
    },
    {
      day: "24",
      month: "July",
      time: "11:00 – 12:30",
      title: "Building a customer service department. Best Practices.",
      type: "Online lecture",
    },
    {
      day: "16",
      month: "July",
      time: "10:00 – 13:00",
      title: "How to apply methods of speculative design in practice. Worldbuilding prototyping.",
      type: "Online workshop",
    },
    
  ];

  return (
    <div className="mt-10 space-y-6">
      {events.map((event, index) => (
        <div
          key={index}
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
  );
}
