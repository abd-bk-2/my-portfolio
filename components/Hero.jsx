import React from 'react'

const Hero = () => {
    return (
        <div className="hero min-h-screen flex py-4 px-2 mt-10 lg:px-30 z-10">
            <div className="hero-content flex text-neutral">
                <div className="text-center">
                    <h1 className="text-3xl sm:text-5xl font-extrabold mb-5 text-center leading-tight"> <span className='text-primary'>Versatile Software Developer </span> <br /> <span className='text-primary'>(Web • AI • Data Science)</span></h1>
                    <p className="text-2xl lg:py-6 mb-5 text-base-200">Computer Science Student exploring ideas, technologies, and possibilities through code.</p>
                    <a href="#portfolio" className="btn btn-xl btn-primary sm:mr-4 mb-2 sm:mb-0">View my work</a>
                    <a href="#contact" className="btn btn-xl btn-accent font-bold text-primary">Contact Me</a>
                </div>
            </div>
        </div>
    )
}

export default Hero