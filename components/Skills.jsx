"use client"
import React from 'react'
import SpotlightCard from './SpotlightCard'
import { RiJavascriptFill, RiHtml5Fill, RiTailwindCssFill, RiNodejsFill, RiNextjsFill, RiReactjsFill  } from "react-icons/ri";
import { SiExpress } from "react-icons/si";
import { BiLogoMongodb } from "react-icons/bi";
import { RiGitBranchFill, RiGithubFill } from "react-icons/ri";
import { RiPhpFill } from "react-icons/ri";
import { SiMysql  } from "react-icons/si";
import { SiPython  } from "react-icons/si";
import { RiJavaFill } from "react-icons/ri";

const items = [
  {
    icon: <RiJavascriptFill size={80} className="text-yellow-500 mb-2" />,
    title: "JavaScript (ES6+)",
  },
  {
    icon: <RiReactjsFill size={80} className="text-blue-500 mb-2" />,
    title: "React",
  },
  {
    icon: <RiNextjsFill size={80} className="text-white mb-2" />,
    title: "Next.js",
  },
  {
    icon: <RiNodejsFill size={80} className="text-green-500 mb-2" />,
    title: "Node.js",
  },
  {
    icon: <SiExpress size={80} className="text-gray-500 mb-2" />,
    title: "Express.js",
  },
  {
    icon: <RiTailwindCssFill size={80} className="text-blue-400 mb-2" />,
    title: "Tailwind CSS",
  },
  {
    icon: <BiLogoMongodb size={80} className="text-green-600 mb-2" />,
    title: "MongoDB",
  },
  {
    icon: <RiGitBranchFill size={80} className="text-green-600 mb-2" />,
    title: "Git",
  },
  {
    icon: <RiGithubFill size={80} className="text-gray-600 mb-2" />,
    title: "GitHub",
  },
  {
    icon: <RiPhpFill size={80} className="text-purple-600 mb-2" />,
    title: "PHP",
  },
  {
    icon: <SiMysql  size={80} className="text-blue-600 mb-2" />,
    title: "MySQL",
  },
  {
    icon: <SiPython  size={80} className="text-blue-600 mb-2" />,
    title: "PYTHON",
  },
  {
    icon: <RiJavaFill size={80} className="text-red-600 mb-2" />,
    title: "Java",
  }
];
const Skills = () => {
  return (
    <div className="skills min-h-screen flex flex-col px-4 mb-10 z-10">
        <div className='text-accent font-mono tracking-widest text-sm mb-10 ml-10'>// skills</div>
        <h1 className="text-5xl font-extrabold text-center text-primary mb-10">My Skills</h1>
        <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto z-5 py-6 px-15 rounded-lg bg-gray-800 border-2 border-gray-500">
            {items.map((item, index) => (
                <SpotlightCard key={index} spotlightColor="#F7DF1E">
                    <div className="skill-item flex flex-col items-center justify-center ">
                        {item.icon}
                        <h3 className="font-bold text-lg text-gray-400 text-center">{item.title}</h3>
                    </div>
                </SpotlightCard>
            ))}
        </div>
    </div>
  )
}

export default Skills