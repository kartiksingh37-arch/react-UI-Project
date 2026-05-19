import React from 'react'

const RigthCardContent = (props) => {
  return (
 <div className="h-full w-full absolute top-0 left-0 p-6 flex flex-col justify-between ">
        <h1 className="w-10 h-10  rounded-full font-bold bg-white text-2xl flex items-center justify-center">{props.id +1}</h1>
        <div>
          <p className="text-white mb-10 text-lg leading-normal">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Culpa
            suscipit delectus
          </p>
          <div className=" flex justify-between">
            <button style={{backgroundColor:props.color}} className=" text-white font-semibold text-lg px-4 rounded-full py-0.5">{props.tag}</button>
           <button style={{backgroundColor:props.color}}  className=" text-white font-semibold text-lg px-4 rounded-full py-0.5"> <i className="ri-arrow-right-line "></i></button>
          </div>
        </div>
      </div>
  )
}

export default RigthCardContent