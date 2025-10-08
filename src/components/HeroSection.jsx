import React from "react";
import { assets } from "../assets/assets";
import backgroundImage from "../assets/backgroundImage.png"
import { CalendarIcon, ClockIcon } from "lucide-react";
import { Navigate } from "react-router-dom";

const HeroSection = () => {
  return (
    <div className="h-screen w-full relative flex">
      <img src={backgroundImage} className="absolute  -z-10 w-full h-full object-cover" />
      <div className="flex flex-col items-start gap-4 px-6 md:px-16 lg:px-36 mt-20">
        <img src={assets.marvelLogo} alt="" className="max-h-11 lg:h-11 mt-20" />

        <h1 className="text-5xl md:text-[70px] md:leading-18 font-semibold max-w-110">Guardian <br /> of the Galaxy</h1>

        <div className="flex items-center gap-4 text-gray-300">
          <span>Action | Adventure | Sci-Fi</span>
          <div className="flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar w-4.5 h-4.5" aria-hidden="true">
        <path d="M8 2v4"></path>
        <path d="M16 2v4"></path>
        <rect width="18" height="18" x="3" y="4" rx="2"></rect>
        <path d="M3 10h18"></path>
        </svg> 2018
          </div>
          <div className="flex items-center gap-1">
            <ClockIcon className="w-4.5 h-4.5" /> 2h 8m
          </div>
        </div>
        <p className="max-w-md text-gray-300">In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London and try to stop a conspiracy.</p>
        <button onClick={()=> Navigate(`/movie`)} className="flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer">
          Explore Movie 
        
        </button>
      </div>

    </div>
  )
}

export default HeroSection