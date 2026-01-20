import React from "react";
import CenterTitle from "../components/CenterTitle";
import { FaArrowRight } from "react-icons/fa";
import NewsletterSection from "../module/NewsletterSection";

export default function BlogSection() {
  const posts = [
    {
      type: "Podcast",
      category: "Marketing",
      date: "September 4, 2020",
      time: "36 min",
      title: "What is traffic arbitrage and does it really make money?",
      desc: "Pharetra, ullamcorper iaculis viverra parturient sed id sed...",
      action: "Listen",
      bg: "bg-blue-200",
      image: "src/assets/images/Blog1.png",
    },
    {
      type: "Article",
      category: "Development",
      date: "September 1, 2020",
      title: "How to choose the first programming language for a beginner",
      desc: "Turpis sed magna laoreet gravida consequat tortor placerat...",
      action: "Read",
      image: "src/assets/images/Blog2.png",
    },
    {
      type: "Video",
      category: "Design",
      date: "August 8, 2020",
      time: "40 min",
      title:
        "Should you choose a creative profession if you are attracted to creativity?",
      desc: "Curabitur nisl tincidunt eros venenatis vestibulum ac placerat...",
      action: "Watch",
      bg: "bg-yellow-200",
      image: "src/assets/images/Blog3.png",
    },
    {
      type: "Article",
      category: "HR & Recruiting",
      date: "August 3, 2020",
      title: "HR statistics: job search, interviews, hiring and recruiting",
      desc: "Massa, lectus nibh consectetur aliquet nunc risus aenean...",
      action: "Read",
      image: "src/assets/images/Blog4.png",
    },
    {
      type: "Video",
      category: "Management",
      date: "August 2, 2020",
      time: "46 min",
      title:
        "What to do and who to talk to if you want to get feedback on the product",
      desc: "Urna, a senectus consectetur odio in aliquet nec eu...",
      action: "Watch",
      bg: "bg-green-200",
      image: "src/assets/images/Blog1.pn2.png",
    },
    {
      type: "Podcast",
      category: "Design",
      date: "July 28, 2020",
      time: "36 min",
      title:
        "What are color profiles and how they work in graphic design",
      desc: "Aliquam vulputate hendrerit quam sollicitudin urna...",
      action: "Listen",
      bg: "bg-purple-200",
      image: "src/assets/images/Blog6.png",
    },
    {
      type: "Video",
      category: "Management",
      date: "July 15, 2020",
      time: "45 min",
      title: "Startup: how to build a team that will live longer than a year",
      desc: "Nisi, massa ut sit faucibus et facilisis at lacus...",
      action: "Watch",
      bg: "bg-pink-200",
      image: "src/assets/images/Blog7.png",
    },
    {
      type: "Article",
      category: "Marketing",
      date: "July 9, 2020",
      title: "How to get customers to love your business from the start",
      desc: "Malesuada in augue mi feugiat morbi a aliquet enim...",
      action: "Read",
      image: "src/assets/images/Blog8.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-12 pt-64">
      <CenterTitle subtitle="OUR BLOG" title="Createx School Journal"/>
        

      <div className="grid grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <div className={`relative ${post.bg ?? "bg-gray-100"}`}>
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-52 object-cover"
              />
              <span className="absolute top-3 left-3 text-xs bg-white px-2 py-1 rounded shadow">
                {post.type}
              </span>
            </div>

            <div className="p-5">
              <div className="text-xs text-gray-500 mb-2 flex flex-wrap gap-2">
                <span>{post.category}</span>
                <span>•</span>
                <span>{post.date}</span>
                {post.time && (
                  <>
                    <span>•</span>
                    <span>{post.time}</span>
                  </>
                )}
              </div>

              <h3 className="font-semibold text-lg mb-2">
                {post.title}
              </h3>
          

              <p className="text-sm text-gray-600 mb-4">
                {post.desc}
              </p>

              <button className="text-red-500 text-sm font-medium flex items-center gap-1 hover:underline">
                {post.action}
                <span>→</span>
              </button>
            </div>
          </div>
        ))}
        </div>
          <ul className="flex justify-center gap-5 mt-14 items-center">
                    <li className="text-[#FF3F3A] cursor-pointer font-bold  ">1</li>
                    <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]  ">
                      2
                    </li>
                    <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]  ">
                      3
                    </li>
                    <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]  ">
                      4
                    </li>
                    <li className="text-[#424551] cursor-pointer font-bold hover:text-[#FF3F3A]  ">
                      <FaArrowRight />
                    </li>
                  </ul>
      

                  <NewsletterSection/>
    </section>
  );
}
