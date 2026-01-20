import React from "react";
import BlogCard from "../components/BlogCard";
import PrimaryButton from "../components/PrimaryButton";
import Title from "../components/Title";

export default function BlogSection() {
  const posts = [
    {
      category: "Marketing",
      date: "September 4, 2020",
      time: "36 min",
      title: "What is traffic arbitrage and does it really make money?",
      description:
        "Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus gravida...",
      cta: "Listen",
      bgColor: "bg-blue-200",
      image:
        "src/assets/images/Blog1.png",
    },
    {
      category: "Management",
      date: "August 25, 2020",
      time: "45 min",
      title:
        "What to do and who to talk to if you want to get feedback on the product",
      description:
        "Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...",
      cta: "Watch",
      bgColor: "bg-green-100",
      image:
        "src/assets/images/Blog1.pn2.png",
    },
    {
      category: "Design",
      date: "August 8, 2020",
      time: "25 min",
      title:
        "Should you choose a creative profession if you are attracted to creativity?",
      description:
        "Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...",
      cta: "Read",
      bgColor: "bg-yellow-100",
      image:
        "src/assets/images/Blog3.png",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
            <Title subtitle="Our blog" title="Latest posts" />
<PrimaryButton title="Go to blog" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <BlogCard key={index} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
