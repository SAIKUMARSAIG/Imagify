import React, { useState } from "react";
import { assets } from "../assets/assets";

const ResComponent = () => {
  const [image, setImage] = useState(assets.sample_img_1);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [input, setInput] = useState("");
  const onSubmitHandler=()=>{

  };
  return (
    <>
      <form className="flex flex-col min-h-[90vh] justify-center items-center" onSubmit={onSubmitHandler}>
        <div className=" flex items-center justify-center py-32 flex-col gap-10 ">
          <div className="relative">
            <img src={image} alt="" className="w-64" />
            <span
              className={`absolute bottom-6 left-0 bg-blue-600 h-1  ${
                !loading ? "w-0" : "w-full transition-all duration-[10s]"
              }`}
            ></span>
            <p
              className={`${
                !loading ? "hidden" : "block"
              } 'text-left text-lime-500'`}
            >
              Loading.....
            </p>
          </div>
          {!isImageLoaded && (
            <div className="flex items-center border-2 border-black rounded-full overflow-hidden bg-gray-700 focus-within:ring-2 focus-within:ring-black">
              <input
                onChange={(e) => {
                  setInput(e.target.value);
                }}
                value={input}
                type="text"
                placeholder="Describe what you want to generate"
                className="bg-gray-700 text-white px-4 py-2 w-96 outline-none placeholder-gray-300"
              />
              <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition duration-300">
                Generate
              </button>
            </div>
          )}
          {isImageLoaded && (
            <div className="flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full">
              <p
                className="bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer"
                onClick={() => setIsImageLoaded(false)}
              >
                Generate Another
              </p>
              <a
                href={image}
                download
                className="bg-zinc-900 px-10 py-3 rounded-full cursor-pointer"
              >
                Download
              </a>
            </div>
          )}
        </div>
      </form>
    </>
  );
};

export default ResComponent;
