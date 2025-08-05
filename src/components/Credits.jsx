import React, { useContext } from "react";
import { assets, plans } from "../assets/assets";
import {AppContext} from '../context/AppContext.jsx'
const Credits = () => {
  const {user} = useContext(AppContext)
  return (
    <>
      <div className="flex justify-center items-center py-16 ">
        <button className="bg-white px-5 py-2 rounded-full border-red border-2 ring-1 ring-black active:ring-black active:bg-black active:text-white ">
          Our Plans
        </button>
      </div>
      {/* <div className="flex gap-5">
            {plans.map((price,index)=>{
                <div className='bg-white px-6 py-5 '>
                    <img src={assets.instagram_icon} alt="" className='w-16' />
                    <div className="">
                        <h1>Basic</h1>
                        <p>{price.desc}</p>
                        <h1>{price.price}</h1>
                        <button>Get Started</button>
                    </div>
                </div>
            })}
        </div> */}
      <div className="flex gap-5 items-center justify-center">
        {plans.map((price, index) => (
          <div key={index} className="bg-white px-16 py-8 shadow-lg rounded-lg">
            <img
              src={assets.instagram_icon}
              alt=""
              className="w-16 mb-10"
            />
            <div className="text-center">
              <h1 className="text-sm font-bold text-left mb-4 text-blue-600">{price.id}</h1>
              <p className="text-gray-600">{price.desc}</p>
              <h1 className="text-md font-semibold mt-2">₹ {price.price}/{price.credits} credits</h1>
              <button className="mt-4 px-10 py-2 bg-black text-white rounded-full hover:bg-black transition">{user?'Purchase':'Get Started'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Credits;
