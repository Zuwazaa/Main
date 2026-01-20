import React from 'react'

export default function SecondBtn(props) {
  return (
<div>
      <button className="hover:bg-gradient-to-r from-[#FF3F3A] to-[#F75E05] hover:text-white     px-10 py-4 border rounded bg-transparent border-[#F75E05]  text-[#F75E05] font-bold ">
        {props.title}
        
      </button>
    </div>

)
}
