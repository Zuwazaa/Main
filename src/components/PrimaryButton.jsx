import React from "react";

export default function PrimaryButton(props) {
  return (
    <div>
      <button className="px-10 py-4 border rounded bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] text-white font-bold  ">
        {props.title} 
      </button>
    </div>
  );
}
