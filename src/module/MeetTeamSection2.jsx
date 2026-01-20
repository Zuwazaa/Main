import React from "react";
import TeamCard from "../components/TeamCard";
import Title from "../components/Title";

export default function MeetTeamSection2() {
  const teachers = [
    {
      name: "Leslie Alexander Li",
      role: "Curator of HR & Recruting Course",
      image:
        "src/assets/images/Leslie.png",
    },
    {
      name: "Kathryn Murphy",
      role: "Analyst and Marketing specialist",
      image:
        "src/assets/images/Murphy.png",
    },
    {
      name: "Brooklyn Simmons",
      role: "Curator of Development Course",
      image:
        "src/assets/images/Simmons.png",
    },
    {
      name: "Cody Fisher",
      role: "UX Designer, Curator of Design Course",
      image:
        "src/assets/images/Fisher.png",
    },
  ];

  return (
    <section className="py-16 bg-gray-50 -mt-20">
      <div className="max-w-6xl mx-auto px-4">

        <div className="grid grid-cols-4 gap-8">
          {teachers.map((teacher, index) => (
            <TeamCard key={index} teacher={teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}
