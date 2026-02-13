import React from 'react'
import '../App.css'
import logo from '../assets/react.svg'
const NavBar = () => {
    return (
        <>
            <div className='items-center flex justify-around h-15 bg-black'>
                <div>
                    <img src={logo} alt="Logo" className='w-10 h-10' />
                </div>
                <div className='list-none flex justify-between gap-10 text-white'>
                    <li>Home</li>
                    <li>About Me</li>
                    <li>Projects</li>
                    <li>Experience</li>
                    <li>Contact</li>
                </div>
            </div>
        </>
    )
}

export default NavBar
