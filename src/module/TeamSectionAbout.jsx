import React, { useEffect, useState } from "react";
import TeachersCardAbout from "./TeachersCardAbout";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../service/axiosInstance";

export default function TeamSectionAbout() {
const queryClient = useQueryClient();

  const getCard = async () => {
    const res = await axiosInstance.get("/teachers2");
    return res.data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["teachers2"],
    queryFn: getCard,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
          {data.map((teacher) => (
            <TeachersCardAbout key={teacher.id} teacher={teacher} />
          ))}
        </div>
      </div>
    </section>
  );
}
