import React, { useState } from "react";
import TeamCard from "../components/TeamCard";
import Title from "../components/Title";
import { FaStar } from "react-icons/fa";

export default function MeetTeamSection() {
    const [rating, setRating] = useState(0);
  const teachers = [
    {
      name: "Dianne Russell",
      role: "Founder and CEO",
      image:
        "src/assets/images/Dianne.png",
    },
    {
      name: "Jerome Bell",
      role: "Founder and Program Director",
      image:
        "src/assets/images/Jerome.png",
    },
    {
      name: "Kristin Watson",
      role: "Marketer, Curator of Marketing Course",
      image:
        "src/assets/images/Kristin.png",
    },
    {
      name: "Marvin McKinney",
      role: "PM, Curator of Management Course",
      image:
        "src/assets/images/Marvin.png",
        
    },
       
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <Title subtitle="Best tutors are all here" title="Meet our team" />
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <TeamCard key={index} teacher={teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}
