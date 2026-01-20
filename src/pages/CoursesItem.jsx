import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CenterTitle from "../components/CenterTitle";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import PrimaryButton from "../components/PrimaryButton";

export default function CoursesItem() {
  const { id } = useParams();
  console.log(id);

  const [dataItem, setDataItem] = useState([]);

  const getCardID = async () => {
    try {
      const response = await fetch(
        `https://6909bff31a446bb9cc1fd422.mockapi.io/api/v1/teachers2/${id}`
      );
      const result = await response.json();
      setDataItem(result);
    } catch (error) {
      console.log("Error fetching data:", error);
    }
  };

  useEffect(() => {
    getCardID();
  }, []);
  return (
    <div>
      <div className="banner2 pt-24">
        <div className="max-w-[1380px] mb-10 mx-auto px-10 mt-36  gap-12 items-center">
          <div className="max-w-5xl mx-auto px-10 mt-20  gap-12 items-center">
            <CenterTitle
              subtitle={"COURSE"}
              title={"User Experience. Principles of Human-Centered Design"}
            />
          </div>
        </div>
      </div>
      <div className="flex gap-10">
        <div className="flex flex-col ">
          <h3 className="font-bold text-5xl px-56 my-32 mb-10">
            About the course
          </h3>
          <p className="text-lg max-w-[1050px] mx-56">
            Bibendum vulputate adipiscing venenatis at est, a eu tincidunt. Leo
            aenean congue in sagittis, felis maecenas amet varius at.
            Pellentesque euismod in faucibus at elementum. Tellus maecenas
            libero est tempus sit cras at malesuada diam. Consequat senectus
            dictumst non hac dignissim montes, pretium, egestas molestie. Sed
            magna aliquet ornare nibh vel lectus diam eget pretium. Lorem risus
            nunc tincidunt tortor, mi nulla pellentesque
          </p>
          <div className="flex flex-col mx-56 mt-10">
            <h3 className=" text-3xl font-semibold mb-8">You will learn:</h3>
            <div className="text-lg max-w-6xl">
              <ul className="space-y-2 text-gray-600 mb-8 ">
                <li className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-[#FF3F3A] mt-1"
                  />
                  A fermentum in morbi pretium aliquam adipiscing donec tempus.{" "}
                </li>
                <li className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-[#FF3F3A] mt-1"
                  />
                  Vulputate placerat amet pulvinar lorem nisl.{" "}
                </li>
                <li className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-[#FF3F3A] mt-1"
                  />
                  Consequat feugiat habitant gravida quisque elit bibendum id
                  adipiscing sed.{" "}
                </li>
                <li className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-[#FF3F3A] mt-1"
                  />
                  Etiam duis lobortis in fames ultrices commodo nibh.{" "}
                </li>
                <li className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-[#FF3F3A] mt-1"
                  />
                  Tincidunt sagittis neque sem ac eget.{" "}
                </li>
                <li className="flex gap-3">
                  <FontAwesomeIcon
                    icon={faCircleCheck}
                    className="text-[#FF3F3A] mt-1"
                  />
                  Ultricies amet justo et eget quisque purus vulputate dapibus
                  tortor.{" "}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="shadow-xl w-[560px] h-[530px] rounded-lg mt-32 ml-16 mx-72 px-8 py-10">
          <div className="flex flex-col gap-8 mt-2">
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-semibold">DATES</h4>
              <h3 className="text-2xl font-bold text-[#FF3F3A]">
                Sept 7 – Nov 2
              </h3>
              <p className="text-[#787A80]">
                Metus turpis sit lorem lacus, in elit tellus lacus.
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-semibold">DURATION</h4>
              <h3 className="text-2xl font-bold text-[#FF3F3A]">
                2 months – 8 lessons
              </h3>
              <p className="text-[#787A80]">
                Rhoncus pellentesque auctor auctor orci vulputate faucibus quis
                ut.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h4 className="text-sm font-semibold">PRICE</h4>
              <h3 className="text-2xl font-bold text-[#FF3F3A]">
                $120 per month
              </h3>
              <p className="text-[#787A80]">
                Nulla sem adipiscing adipiscing felis fringilla. Adipiscing
                mauris quam ac elit tristique dis.
              </p>
            </div>
            <button className="w-full bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-bold py-3 rounded-md">
              Join the course
            </button>
          </div>
        </div>
      </div>


      
    </div>
  );
}
