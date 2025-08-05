// import React from "react";
// import { assets, stepsData, testimonialsData } from "../assets/assets";

// const Header = () => {
//   return (
//     <div className="flex flex-col justify-center items-center text-center py-20 ">
//       <div className="text-stone-500 inline-flex text-center items-center gap-3 bg-white px-6 py-1 rounded-full border border-neutral-500">
//         <p>Best text to image generator</p>
//         <img src={assets.star_icon} alt="" />
//       </div>
//       <h1 className="text-gray-500 text-4xl my-10 max-w-[600px] sm:text-7xl sm:max-w-[590px]: mx-auto mt-10 text-center">
//         Turn text to <br />
//         <span className="text-blue-700 ">image </span>, in seconds.
//       </h1>
//       <p className="mx-auto text-center max-w-xl ">
//         Unleash your creativity with AI. Turn your imagination into visual art
//         in seconds – just type, and watch the magic happen.
//       </p>
//       <button className="flex items-center gap-4 my-5 border rounded-lg px-5 py-2 bg-black text-white">
//         Generate Images
//         <img className="w-8" src={assets.star_group} alt="" />
//       </button>
//       <div className="flex gap-3 flex-wrap mt-10">
//         <img
//           src={assets.sample_img_1}
//           alt=""
//           className="block w-30 h-20 transition delay-700 ease-in-out hover:scale-105"
//         />
//         <img
//           src={assets.sample_img_2}
//           alt=""
//           className="block w-30 h-20 transition delay-700 ease-in-out hover:scale-105"
//         />
//         <img
//           src={assets.sample_img_1}
//           alt=""
//           className="block w-30 h-20 transition delay-700 ease-in-out hover:scale-105"
//         />
//         <img
//           src={assets.sample_img_2}
//           alt=""
//           className="block w-30 h-20 transition delay-700 ease-in-out hover:scale-105"
//         />
//         <img
//           src={assets.sample_img_1}
//           alt=""
//           className="block w-30 h-20 transition delay-700 ease-in-out hover:scale-105"
//         />
//         <img
//           src={assets.sample_img_2}
//           alt=""
//           className="block w-30 h-20 transition delay-700 ease-in-out hover:scale-105"
//         />
//       </div>
//       <h3 className="my-3 text-gray-500">Generated images from imagify</h3>

//       <div className="flex flex-col mt-20 pt-15">
//         <h1 className="text-black text-4xl mt-7 mb-4">How it works</h1>
//         <p className="text-gray-600">Transform Words Into Stunning Images</p>
//         <div className="flex flex-col">
//           {/* <div className='flex gap-5'>
//                 {stepsData.map((items)=>{
//                     <>
//                       <img src={items.icon}/>
//                       <div className='flex flex-col'>
//                         {items.title} <br />
//                         {items.description}
//                       </div>
//                     </>
//                 })}
//                 </div> */}
//           <div className="flex gap-5 flex-col my-5">
//             {stepsData.map((items, index) => (
//               <div
//                 key={index}
//                 className="flex items-center gap-3 border rounded px-7 py-10 "
//               >
//                 <img src={items.icon} alt={items.title} className="w-15 h-15" />
//                 <div className="flex flex-col">
//                   <p className="font-bold">{items.title}</p>
//                   <p className="text-sm text-gray-600">"{items.description}"</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//       <h1 className="mt-24 text-5xl mb-5">Create AI images</h1>
//       <p className="text-1xl text-gray-500">
//         Turn your imagination into visuals
//       </p>
//       <div className="flex gap-5 justify-center items-center mt-16 max-w-[1000px]: mx-auto max-w-5xl ">
//         <img src={assets.sample_img_1} alt="" className="w-96" />
//         <div className="flex flex-col  gap-5 sm:gap-2">
//           <h1 className="text-5xl mb-7">
//             Introducing the AI-Powered Text to Image Generator
//           </h1>
//           <div className="flex flex-col  gap-6 text-gray-600">
//             <p>
//               Easily bring your ideas to life with our free AI image generator.
//               Whether you need stunning visuals or unique imagery, our tool
//               transforms your text into eye-catching images with just a few
//               clicks. Imagine it, describe it, and watch it come to life
//               instantly.
//             </p>
//             <p>
//               Simply type in a text prompt, and our cutting-edge AI will
//               generate high-quality images in seconds. From product visuals to
//               character designs and portraits, even concepts that don’t yet
//               exist can be visualized effortlessly. Powered by advanced AI
//               technology, the creative possibilities are limitless!
//             </p>
//           </div>
//         </div>
//       </div>
//       <h1 className="mt-40 text-5xl mb-5">Customer testimonials</h1>
//       <p className="text-gray-500 text-1xl">What Our Users Are Saying</p>
//       <div className="flex gap-5 my-3 ">
//         {testimonialsData.map((items, index) => (
//           <div className="px-2 py-5 w-18 border shadow-lg" key={index}>
//             <img src={items.image} alt="" className="mx-auto py-3 " />
//             <h1 className="text-black text-2xl">{items.name}</h1>
//             <h3 className="text-gray-600">{items.role}</h3>
//             <h3 className="red-700">{"⭐".repeat(items.stars)}</h3>
//             <p>{items.text}</p>
//           </div>
//         ))}
//       </div>
//       <div className="mt-16">
//         <h1 className="text-5xl">See the magic. Try now</h1>
//         <button className="flex items-center gap-4 my-5 border rounded-lg px-5 py-2 bg-black text-white mx-auto">
//           Generate Images
//         </button>
//       </div>
//     </div>
//   );
// };



import { useNavigate } from "react-router-dom";
import { assets, stepsData, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";
import { AppContext } from "../context/AppContext";
import { useContext } from "react";

const Header = () => {
  const navigate = useNavigate();
  const {user, setShowLogin} = useContext(AppContext);
  const handleShowLogin = () => {
      if(user){
        navigate('/result');
      }else{
        setShowLogin(true);
      }
    
  }
  return (
    <motion.div
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col justify-center items-center text-center py-4 xs:py-6 sm:py-8 md:py-12 lg:py-16 xl:py-20 2xl:py-24 px-2 xs:px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 2xl:px-10"
    >
      {/* Top Badge */}

      <motion.div
        className="text-stone-500 inline-flex text-center items-center gap-1 xs:gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 bg-white px-2 xs:px-3 sm:px-4 md:px-5 lg:px-6 py-0.5 xs:py-1 rounded-full border border-neutral-500 text-xs xs:text-sm sm:text-base md:text-base lg:text-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <p>Best text to image generator</p>
        <img
          src={assets.star_icon}
          alt=""
          className="w-3 xs:w-3.5 sm:w-4 md:w-4.5 lg:w-5"
        />
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        className="text-gray-500 text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl 
                     my-4 xs:my-5 sm:my-6 md:my-7 lg:my-8 xl:my-9 2xl:my-10 
                     max-w-[200px] xs:max-w-[250px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[500px] xl:max-w-[550px] 2xl:max-w-[600px] 
                     mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Turn text to <br />
        <span className="text-blue-700">image</span>, in seconds.
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="mx-auto text-center max-w-[200px] xs:max-w-[250px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-xl 
                    text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl px-2 xs:px-3 sm:px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        Unleash your creativity with AI. Turn your imagination into visual art
        in seconds – just type, and watch the magic happen.
      </motion.p>

      {/* Generate Button */}
      <motion.button
        className="flex items-center gap-1 xs:gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 
                        my-3 xs:my-4 sm:my-5 
                        border rounded-lg 
                        px-3 xs:px-3.5 sm:px-4 md:px-4.5 lg:px-5 
                        py-1.5 xs:py-2 sm:py-2.5 
                        bg-black text-white 
                        text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          default: { duration: 0.5 },
          opacity: { delay: 0.8, duration: 1 },
        }}
         onClick={handleShowLogin}
      >
        Generate Images
        <img
          className="w-4 xs:w-5 sm:w-6 md:w-7 lg:w-8"
          src={assets.star_group}
          alt=""
        />
      </motion.button>

      {/* Sample Images Grid
      <div className="flex gap-1 xs:gap-1.5 sm:gap-2 md:gap-2.5 lg:gap-3 flex-wrap mt-4 xs:mt-5 sm:mt-6 md:mt-8 lg:mt-10 justify-center px-2 xs:px-3 sm:px-4">
        {[assets.sample_img_1, assets.sample_img_2, assets.sample_img_1, 
          assets.sample_img_2, assets.sample_img_1, assets.sample_img_2].map((img, index) => (
          <img
            key={index}
            src={img}
            alt=""
            className="block w-16 xs:w-20 sm:w-24 md:w-28 lg:w-30 
                       h-12 xs:h-14 sm:h-16 md:h-18 lg:h-20 
                       transition delay-700 ease-in-out hover:scale-105"
          />
        ))}
      </div> */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      className="flex flex-wrap justify-center mt-16 gap-3">
        {Array(6)
          .fill("")
          .map((item, index) => (
            <motion.img 
            
              className="rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10"
              src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
              alt=""
              key={index}
              width={70}

              
            />
          ))}
      </motion.div>

      {/* How It Works Section */}
      <div className="flex flex-col mt-8 xs:mt-10 sm:mt-12 md:mt-16 lg:mt-20 xl:mt-24 2xl:mt-28 w-full">
        <h1
          className="text-black text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                       mt-3 xs:mt-4 sm:mt-5 md:mt-6 lg:mt-7 
                       mb-2 xs:mb-2.5 sm:mb-3 md:mb-3.5 lg:mb-4"
        >
          How it works
        </h1>

        <div className="flex flex-col px-2 xs:px-3 sm:px-4 md:px-5 lg:px-6">
          <div className="flex gap-2 xs:gap-2.5 sm:gap-3 md:gap-4 lg:gap-5 flex-col my-3 xs:my-3.5 sm:my-4 md:my-4.5 lg:my-5">
            {stepsData.map((items, index) => (
              <div
                key={index}
                className="flex   items-center gap-2 xs:gap-2.5 sm:gap-3 md:gap-3.5 lg:gap-4 
                           border rounded 
                           px-3 xs:px-4 sm:px-5 md:px-6 lg:px-7 
                           py-4 xs:py-5 sm:py-6 md:py-8 lg:py-10"
              >
                <img
                  src={items.icon}
                  alt={items.title}
                  className="w-8 xs:w-10 sm:w-12 md:w-14 lg:w-16 
                                h-8 xs:h-10 sm:h-12 md:h-14 lg:h-16"
                />
                <div className="flex flex-col text-left">
                  <p className="font-bold text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl">
                    {items.title}
                  </p>
                  <p className="text-xs xs:text-sm sm:text-base md:text-lg text-gray-600">
                    {items.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Create AI Images Section */}
      <div
        className="flex flex-col lg:flex-row gap-3 xs:gap-4 sm:gap-5 
                      justify-center items-center 
                      mt-6 xs:mt-8 sm:mt-10 md:mt-12 lg:mt-16 xl:mt-20 2xl:mt-24 
                      px-2 xs:px-3 sm:px-4 md:px-5 lg:px-6 
                      max-w-[300px] xs:max-w-[400px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px] 2xl:max-w-[1200px]"
      >
        <img
          src={assets.sample_img_1}
          alt=""
          className="w-full xs:w-full sm:w-full md:w-full lg:w-96 xl:w-[400px] 2xl:w-[450px]"
        />
        <div className="flex flex-col gap-2 xs:gap-3 sm:gap-4 md:gap-5">
          <h1
            className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                         mb-2 xs:mb-3 sm:mb-4 md:mb-5 lg:mb-7"
          >
            Introducing the AI-Powered Text to Image Generator
          </h1>
          <div
            className="flex flex-col gap-3 xs:gap-4 sm:gap-5 md:gap-6 text-gray-600 
                          text-xs xs:text-sm sm:text-base md:text-lg"
          >
            <p>
              Easily bring your ideas to life with our free AI image generator.
            </p>
            <p>
              Simply type in a text prompt, and our cutting-edge AI will
              generate high-quality images in seconds.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <h1
        className="mt-8 xs:mt-12 sm:mt-16 md:mt-24 lg:mt-32 xl:mt-36 2xl:mt-40 
                     text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                     mb-2 xs:mb-3 sm:mb-4 md:mb-5"
      >
        Customer testimonials
      </h1>

      <div
        className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-3 
                      gap-3 xs:gap-4 sm:gap-5 
                      my-2 xs:my-3 sm:my-4 
                      px-2 xs:px-3 sm:px-4 md:px-5 lg:px-6"
      >
        {testimonialsData.map((items, index) => (
          <div
            className="px-3 xs:px-3.5 sm:px-4 md:px-4.5 lg:px-5 
                          py-3 xs:py-3.5 sm:py-4 md:py-4.5 lg:py-5 
                          border shadow-lg"
            key={index}
          >
            <img
              src={items.image}
              alt=""
              className="mx-auto py-2 xs:py-2.5 sm:py-3"
            />
            <h1 className="text-black text-lg xs:text-xl sm:text-2xl">
              {items.name}
            </h1>
            <h3 className="text-gray-600 text-xs xs:text-sm sm:text-base">
              {items.role}
            </h3>
            <h3 className="red-700">{"⭐".repeat(items.stars)}</h3>
            <p className="text-xs xs:text-sm sm:text-base">{items.text}</p>
          </div>
        ))}
      </div>

      {/* Final CTA Section */}
      <div className="mt-8 xs:mt-10 sm:mt-12 md:mt-14 lg:mt-16">
        <h1 className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
          See the magic. Try now
        </h1>
        <button
          className="flex items-center gap-1 xs:gap-2 sm:gap-3 md:gap-4 
                          my-3 xs:my-3.5 sm:my-4 md:my-4.5 lg:my-5 
                          border rounded-lg 
                          px-3 xs:px-3.5 sm:px-4 md:px-4.5 lg:px-5 
                          py-1.5 xs:py-2 sm:py-2.5 
                          bg-black text-white mx-auto 
                          text-xs xs:text-sm sm:text-base md:text-lg lg:text-xl"
          >
          Generate Images
        </button>
      </div>
    </motion.div>
  );
};

export default Header;
