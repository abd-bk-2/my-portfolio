"use client"
import React from 'react'

const Navbar = () => {
    return (
        <nav className="navbar  w-full py-4 z-50 px-4 bg-white/10 backdrop-blur-md fixed top-0">
            <div className="navbar-start ml-5">
                <a className="text-xl text-primary font-bold hover:scale-105 transition-transform" href='/'>Abdallah <span className='text-accent'>.dev</span></a>
            </div>
            <div className="navbar-end mr-5">
                <a href="#contact" className="btn btn-accent text-primary">
                    Let's talk
                </a>
            </div>
        </nav>
    )
}

export default Navbar