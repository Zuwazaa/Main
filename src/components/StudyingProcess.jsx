import React from "react";

export default function StudyingProcess() {
  const steps = [
    {
      step: "STEP 1",
      title: "Watching online video lectures",
      desc: "Aliquam turpis viverra quam sit interdum blandit posuere pellentesque. Nisl, imperdiet gravida massa neque.",
    },
    {
      step: "STEP 2",
      title: "Passing test",
      desc: "Facilisis pellentesque quis accumsan ultricies. Eu egestas eget feugiat lacus, amet, sollicitudin egestas laoreet etiam.",
    },
    {
      step: "STEP 3",
      title: "Curator’s feedback",
      desc: "Eget amet, enim pharetra leo egestas nisi, odio imperdiet facilisis. Aliquet orci varius volutpat egestas facilisis lobortis.",
    },
    {
      step: "STEP 4",
      title: "Corrections if needed",
      desc: "Non tempor pulvinar tincidunt aliquam. Placerat ultricies malesuada dui auctor.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      
      <div>
        <p className="text-xs tracking-widest text-gray-400 uppercase mb-3">
          Studying process
        </p>
        <h2 className="text-4xl font-bold mb-12">That’s how we do it</h2>

        <div className="relative pl-6">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gray-200" />

          {steps.map((item, index) => (
            <div key={index} className="relative mb-10">
              <span className="absolute -left-[17px] top-[3px] w-3 h-3 rounded-full bg-red-500" />
              <p className="text-xs font-semibold text-gray-400 mb-1">
                {item.step}
              </p>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <img
          src="src/assets/images/AboutIlustration2.png"
          alt="Graduation illustration"
          className="max-w-md w-full"
        />
      </div>
    </section>
  );
}
