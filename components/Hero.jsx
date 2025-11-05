import React from 'react'

const Hero = () => {
    return (
        <div className="hero min-h-screen flex px-4 lg:px-30 z-10">
            <div className="hero-content flex text-neutral">
                <div className="text-center lg:text-left pr-0 lg:pr-60">
                    <h1 className="text-5xl font-extrabold mb-5 text-left">Hi, I'm <span className='text-primary'>Abdallah</span> <br /> a passionate <span className='text-primary'>web developer</span> </h1>
                    <p className="text-2xl py-6 mb-5 text-base-200">I transform ideas into fast, responsive, and beautiful websites that drive results for brands and agencies.
                        Let’s build something great together!</p>
                    <a href="#contact" className="btn btn-xl btn-primary mr-4">View my work</a>
                    <a href="#contact" className="btn btn-xl btn-accent font-bold text-primary">Contact Me</a>
                </div>
            </div>
        </div>
    )
}

export default Hero