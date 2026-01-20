import React, { useEffect, useState } from "react";
import SecondBtn from "../components/SecondBtn";
import Title from "../components/Title";
import TeachersCard from "./TeachersCard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../service/axiosInstance";

export default function TeamSection() {
  const queryClient = useQueryClient();
  
  const getTeachers = async () => {
    const res = await axiosInstance.get("/teachers");
    return res.data;
  };

const{data, isLoading, error}= useQuery({
    queryKey:["teachers"],
    queryFn:getTeachers,});

  const newUser = {
    name: "John Doe",
    work: "Mathematics",
    description: "Experienced Math Teacher",
    salary: "5000",
    url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNZBSKwV1R9PtdbqqXvrTY0BMPLsCDFF2k_g&s",
  };

  const setTeacher = async () => {
    const res = await axiosInstance.post("/teachers", newUser);
    return res.data
  };
  const mutation = useMutation({
    mutationFn: setTeacher,
    onSuccess: () => {
      queryClient.invalidateQueries(['teachers']); 
    },
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="px-40 py-10">
      <div className="flex justify-between items-center">
        <div>
          <Title subtitle="Ready to learn?" title="Featured Courses" />
        </div>
        <SecondBtn title={"View all courses"} />
      </div>

      <div className="mt-14 grid grid-cols-2 gap-8">
        {data.map((teacher) => (
          <TeachersCard key={teacher.id} teacher={teacher} />
        ))}
      </div>

      <button
        onClick={() => mutation.mutate()}
        className="mt-8 px-6 py-2 bg-blue-600 text-white rounded-lg"
      >
        Yuborish
      </button>
    </div>
  );
}
