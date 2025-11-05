import React from 'react'
import Image from 'next/image'

const About = () => {
    return (
        <div className="about min-h-screen flex flex-col px-4 lg:px-20 z-10">
            <div className='text-accent font-mono tracking-widest text-sm mb-4'>// about me</div>
            <div className="about-content w-full h-full flex flex-col lg:flex-row text-grey-700 items-center lg:items-center">
                <div className="avatar-container w-full mb-10 lg:mb-0 lg:w-1/2 flex justify-center">
                    {/* Developer Illustration */}
                    <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                        {/* Background decorative elements */}
                        <div className="absolute top-10 left-10 w-4 h-4 bg-primary rounded-full opacity-60 animate-pulse"></div>
                        <div className="absolute top-20 right-16 w-6 h-6 bg-accent rounded-full opacity-40 animate-bounce"></div>
                        <div className="absolute bottom-20 left-16 w-3 h-3 bg-secondary rounded-full opacity-50 animate-ping"></div>
                        <div className="absolute bottom-32 right-8 w-5 h-5 bg-success rounded-full opacity-45 animate-pulse"></div>
                        
                        {/* Main illustration container */}
                        <div className="relative w-full h-full bg-linear-to-br from-base-200 to-base-300 rounded-2xl shadow-2xl border border-base-300 overflow-hidden">
                            {/* Code editor mockup */}
                            <div className="absolute inset-4 bg-base-100 rounded-lg shadow-inner">
                                {/* Editor header */}
                                <div className="flex items-center gap-2 p-3 border-b border-base-300">
                                    <div className="w-3 h-3 bg-error rounded-full"></div>
                                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                                    <div className="w-3 h-3 bg-success rounded-full"></div>
                                    <div className="flex-1 text-center">
                                        <span className="text-xs font-mono text-base-content/60">developer.js</span>
                                    </div>
                                </div>
                                
                                {/* Code content */}
                                <div className="p-4 font-mono text-xs space-y-2">
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">1</span>
                                        <span className="text-accent">const</span>
                                        <span className="text-primary ml-2">developer</span>
                                        <span className="text-base-content/80 ml-2">= {`{`}</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">2</span>
                                        <span className="text-success ml-4">name:</span>
                                        <span className="text-warning ml-2">'Abdallah'</span>
                                        <span className="text-base-content/80">,</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">3</span>
                                        <span className="text-success ml-4">skills:</span>
                                        <span className="text-info ml-2">['React', 'Node.js'..]</span>
                                        <span className="text-base-content/80">,</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">4</span>
                                        <span className="text-success ml-4">passion:</span>
                                        <span className="text-warning ml-2">'Building Amazing APPs'</span>
                                        <span className="text-base-content/80">,</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">5</span>
                                        <span className="text-success ml-4">coffee:</span>
                                        <span className="text-accent ml-2">false</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">6</span>
                                        <span className="text-success ml-4">tea:</span>
                                        <span className="text-accent ml-2">true</span>
                                    </div>
                                    <div className="flex">
                                        <span className="text-base-content/40 w-6">7</span>
                                        <span className="text-primary">developer</span>
                                        <span className="text-base-content/80">.</span>
                                        <span className="text-accent">code</span>
                                        <span className="text-base-content/80">()</span>
                                        <span className="text-success ml-2">// ✨ Magic happens</span>
                                    </div>
                                </div>
                                
                                {/* Blinking cursor */}
                                <div className="absolute bottom-6 left-20 w-2 h-4 bg-primary animate-pulse"></div>
                            </div>
                            
                            {/* Floating tech icons */}
                            <div className="absolute top-6 right-6 text-2xl animate-bounce">⚛️</div>
                            <div className="absolute bottom-8 left-6 text-xl animate-pulse">🚀</div>
                            <div className="absolute top-1/2 right-4 text-lg animate-ping">💻</div>
                        </div>
                        
                        {/* Additional floating elements */}
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center text-lg animate-spin-slow">
                            ⚡
                        </div>
                        <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-2xl animate-bounce">
                            🎯
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-1/2 py-2 mt-10 lg:mt-0 lg:pl-6 flex flex-col gap-4">
                    <h1 className="text-5xl font-extrabold text-primary mb-2">Hey, I'm Abdallah.</h1>
                    <p className="text-base-200 text-xl text-left font-normal">
                        A passionate <span className='font-bold'>Full Stack developer</span> who enjoys turning ideas into clean and functional websites.
                    </p>
                    <p className="text-base-200 text-xl text-left font-normal">
                        I build modern web apps using <span className=' font-bold'>Next.js, React, Node.js, Express, and Tailwind CSS</span> focusing on performance and smooth user experience.
                    </p>
                    <p className="text-base-200 text-xl text-left font-normal">
                        I love solving problems, learning new technologies, and bringing projects to life from concept to deployment.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default About