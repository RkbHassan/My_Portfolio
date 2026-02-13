import React from 'react'
import photo from '../assets/Mypic.jpg'
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

const Intro = () => {
  return (
    <><div className='flex justify-center gap-65 items-center bg-black py-10 text-white'>
        <div>
            <h1 className='text-6xl'>HI I AM <br/>RAKIB HASSAN</h1>
            <p>A front-end developer passionate about <br/>building accessible and user friendly websites.</p>
            <div className='flex gap-2 mt-4'>
            <button className='border-2 rounded-3xl border-blue-500 p-1 bg-blue-500 text-green-500 '>Contact Me</button>
            <FaLinkedin className='mt-1 h-7 w-7'/>
            <FaGithub className='mt-1 h-7 w-7'/>
            </div>
        </div>

        <div>
            <img className='h-120 w-100' src={photo} alt="" />
        </div>
        
    </div>
  </>
  )
}

export default Intro
