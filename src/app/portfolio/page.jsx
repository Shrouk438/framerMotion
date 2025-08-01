// "use client";
// import { motion, useScroll, useTransform } from "framer-motion";
// import Image from "next/image";
// import Link from "next/link";
// import { useRef } from "react";

// const items = [
//   {
//     id: 1,
//     color: "from-red-300 to-blue-300",
//     title: "Framer Motion",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "/images/framerMotion.jpeg",
//     link: "https://framer-motion-steel.vercel.app",
//   },
//   {
//     id: 2,
//     color: "from-blue-300 to-violet-300",
//     title: "Fresh Cart",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "/images/freshCart.jpeg",
//     link: "https://final-project-gv7k.vercel.app",
//   },
//   {
//     id: 3,
//     color: "from-violet-300 to-purple-300",
//     title: "Dashboard",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "/images/dashBoard.jpeg",
//     link: "https://dashboard-kkb5.vercel.app",
//   },
//   {
//     id: 4,
//     color: "from-purple-300 to-red-300",
//     title: "Meals",
//     desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi? Voluptate, quos sunt dolorum facilis, id eum sequi placeat accusantium saepe eos laborum.",
//     img: "/images/Meals.jpeg",
//     link: "https://react-project-dh7o.vercel.app",
//   },
// ];

// const PortfolioPage = () => {
//   const ref = useRef();
//   const { scrollYProgress } = useScroll({ target: ref });
//   const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

//   return (
//     <motion.div
//       className="h-full"
//       initial={{ y: "-200vh" }}
//       animate={{ y: "0%" }}
//       transition={{ duration: 1 }}
//     >
//       {/* Main Scroll Section */}
//       <div className="h-[600vh] relative" ref={ref}>
//         <div className="w-screen h-[calc(100vh-6rem)] flex items-center justify-center text-8xl text-center">
//           My Works
//         </div>

//         <div className="sticky top-0 flex h-screen gap-4 items-center overflow-hidden">
//           <motion.div style={{ x }} className="flex ">
//             {items.map((item) => (
//               <div
//                 key={item.id}
//                 className={`h-screen w-screen flex items-center justify-center  bg-gradient-to-r ${item.color}`}
//               >
//                 <div className="flex flex-col items-center text-white text-center px-4">
//                   <h1 className="text-xl font-bold md:text-4xl mb-4">
//                     {item.title}
//                   </h1>
//                   <div className="relative w-80 h-56 md:w-96 md:h-64 mb-4">
//                     <Image
//                       src={item.img}
//                       alt={item.title}
//                       fill
//                       className="object-contain"
//                     />
//                   </div>
//                   <p className="text-sm md:text-base mb-4">{item.desc}</p>
//                   <a
//                     href={item.link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="self-end"
//                   >
//                     <button className="p-2 text-sm md:p-3 md:text-md bg-white text-gray-600 font-semibold rounded hover:scale-105 transition">
//                       See Demo
//                     </button>
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </motion.div>
//         </div>
//       </div>

//       {/* Footer Section */}
//       <div className="w-screen h-screen flex flex-col gap-16 items-center justify-center text-center px-4">
//         <h1 className="text-4xl md:text-6xl">Do you have a project?</h1>
//         <div className="relative">
//           <motion.svg
//             animate={{ rotate: 360 }}
//             transition={{ duration: 8, ease: "linear", repeat: Infinity }}
//             viewBox="0 0 300 300"
//             className="w-64 h-64 md:w-[500px] md:h-[500px]"
//           >
//             <defs>
//               <path
//                 id="circlePath"
//                 d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0"
//               />
//             </defs>
//             <text fill="#000">
//               <textPath xlinkHref="#circlePath" className="text-xl">
//                 Front-end Developer and UI Designer
//               </textPath>
//             </text>
//           </motion.svg>
//           <Link
//             href="/contact"
//             className="w-16 h-16 md:w-28 md:h-28 absolute top-0 left-0 right-0 bottom-0 m-auto bg-black text-white rounded-full flex items-center justify-center"
//           >
//             Hire Me
//           </Link>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default PortfolioPage;
"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

const items = [
  {
    id: 1,
    color: "from-red-300 to-blue-300",
    title: "Framer Motion",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi?",
    img: "/images/freshCart.jpeg",
    link: "https://final-project-xeiz.vercel.app",
  },
  {
    id: 2,
    color: "from-blue-300 to-violet-300",
    title: "Fresh Cart",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi?",
    img: "/images/framerMotion.jpeg",
    link: "https://framer-motion-93ui.vercel.app",
  },
  {
    id: 3,
    color: "from-violet-300 to-purple-300",
    title: "Dashboard",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi?",
    img: "/images/dashBoard.jpeg",
    link: "https://dashboard-project-rcdx.vercel.app",
  },
  {
    id: 4,
    color: "from-purple-300 to-red-300",
    title: "Meals",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores ab id ad nesciunt quo aut corporis modi?",
    img: "/images/Meals.jpeg",
    link: "https://react-project-mu-five.vercel.app",
  },
];

const PortfolioPage = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <motion.div
      className="h-full"
      initial={{ y: "-200vh" }}
      animate={{ y: "0%" }}
      transition={{ duration: 1 }}
    >
      {/* Main Scroll Section */}
      <div className="h-[600vh] relative" ref={ref}>
        <div className="w-screen h-[calc(100vh-6rem)] flex items-center justify-center text-8xl text-center">
          My Works
        </div>

        <div className="sticky top-0 flex h-screen gap-4 items-center overflow-hidden">
          <motion.div style={{ x }} className="flex">
            {/* Empty slide for spacing */}
            <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-r from-purple-300 to-red-300" />
            {items.map((item) => (
              <div
                key={item.id}
                className={`h-screen w-screen flex items-center justify-center bg-gradient-to-r ${item.color}`}
              >
                <div className="flex flex-col text-white items-center px-4">
                  <h1 className="text-xl font-bold md:text-4xl mb-4">{item.title}</h1>
                  <div className="relative w-80 h-56 md:w-96 md:h-64 mb-4">
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <p className="w-80 md:w-96 lg:w-[400px] lg:text-lg xl:w-[500px] text-center">
                    {item.desc}
                  </p>
                  <Link href={item.link} target="_blank" className="mt-4">
                    <button className="p-2 text-sm md:p-3 md:text-md lg:text-lg bg-white text-gray-600 font-semibold rounded">
                      See Demo
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="w-screen h-screen flex flex-col gap-16 items-center justify-center text-center">
        <h1 className="text-6xl md:mt-40">Do you have a project?</h1>
        <div className="relative">
          <motion.svg
            animate={{ rotate: 360 }}
            transition={{ duration: 8, ease: "linear", repeat: Infinity }}
            viewBox="0 0 300 300"
            className="w-64 h-64 md:w-[500px] md:h-[500px]"
          >
            <defs>
              <path
                id="circlePath"
                d="M 150, 150 m -60, 0 a 60,60 0 0,1 120,0 a 60,60 0 0,1 -120,0 "
              />
            </defs>
            <text fill="#000">
              <textPath xlinkHref="#circlePath" className="text-xl">
                Front-end Developer and UI Designer
              </textPath>
            </text>
          </motion.svg>
          <Link
            href="/contact"
            className="w-16 h-16 md:w-28 md:h-28 absolute top-0 left-0 right-0 bottom-0 m-auto bg-black text-white rounded-full flex items-center justify-center"
          >
            Hire Me
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioPage;
