"use client"
import Image from "next/image";
import {motion} from "framer-motion"
const Homepage = () => {
  return (
    <motion.div className="h-full" initial={{y:"-200vh"}} animate={{y:"0%"}} transition={{duration:1}}>
    <div className="h-full flex flex-col px-4 sm:px-8 md:px-12 lg:px-20 lg:flex-row xl:px-48 ">
      {/* Image Container */}
      <div className="h-1/2 relative lg:h-full lg:w-1/2">
        <Image
          src="/hero.png"
          alt="Hero Image"
          fill
          className="object-contain"
        />
      </div>
      {/* TEXT CONTAINER */}
      <div className="h-1/2 flex flex-col gap-8 items-center justify-center lg:h-full lg:w-1/2">
        {/* {title} */}
        <h1 className="text-4xl font-bold md:text-6xl">
          Crafting Digital Experience, Designing Tommorrow.
        </h1>
        {/* {desc} */}
        <p className="md:text-xl">
          Welcome to my digital canvas , where innovation and creative
          converage. with a keen eye for aesthetics and a mastery of code,my
          protfolio showcases a diverse collection of projects that reflect my
          commitment to excellence.
        </p>
        <div className="flex gap-4 w-full">
        {/* {Buttons} */}
        <button className="p-4 rounded-lg ring-1 ring-black bg-black text-white">
          View My Work
        </button>
        <button className="p-4 rounded-lg ring-1 ring-black">Contact Me</button>
      </div>
      </div>
      
    </div>
    </motion.div>
  );
};

export default Homepage;
