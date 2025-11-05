import React from 'react'
import Image from 'next/image'
import image from '../public/image.png'

const Portfolio = () => {
  return (
    <div className="portfolio min-h-screen flex flex-col px-4 py-10 mb-10 z-10 bg-primary text-accent">

      <div className=' font-mono tracking-widest text-sm mb-10 ml-10'>// portfolio</div>

      <h1 className="text-5xl font-extrabold text-center mb-20">My Experience</h1>

        <div className="portfolio-items w-full flex flex-col items-center justify-center gap-8  text-gray-100 z-10">

          {/* Portfolio item */}
          <div className="portfolio-item p-4 max-w-3xl z-10">

            <div className="w-full h-auto bg-white rounded-md mb-4 z-5">
              <Image src={image}  alt="Project Thumbnail" width={1500} height={1500} className=" object-contain"/>
            </div> 

            <div className="portfolio-info w-full">
              
              <div className="badges flex mb-2 space-x-2 py-4">
                <span className="badge badge-outline text-gray-300">Full Stack</span>
                <span className="badge badge-outline text-gray-300">Next.js</span>
                <span className="badge badge-outline text-gray-300">Tailwind CSS</span>
                <span className="badge badge-outline text-gray-300">MongoDB</span>
                <span className="badge badge-outline text-gray-300">App Router</span>
              </div>

              <h2 className="text-2xl font-bold mb-2">Astra Sphere</h2>

              <p className="text-lg text-grey-700 mb-2">Designed and developed a responsive, modern web application leveraging the latest front-end and back-end technologies.</p>

              <p className="text-lg text-grey-700">A clean, responsive landing page with an integrated mini store, built for a design and print agency to showcase and sell their services.</p>
            </div>
            
          </div>

          <div className="portfolio-item p-4 max-w-3xl z-10">

            <div className="w-full h-auto bg-white rounded-md mb-4 z-5">
              <Image src={image}  alt="Project Thumbnail" width={1000} height={1500} className=" object-contain"/>
            </div> 

            <div className="portfolio-info w-full">
              
              <div className="badges flex mb-2 space-x-2 py-4">
                <span className="badge badge-outline text-gray-300">React</span>
                <span className="badge badge-outline text-gray-300">TailwindCSS</span>
                <span className="badge badge-outline text-gray-300">JavaScript</span>
              </div>

              <h2 className="text-xl font-semibold mb-2">Project Title</h2>

              <p className="text-sm text-grey-700">Short description of the project.</p>

            </div>
            
          </div>

        </div>
    </div>
  )
}

export default Portfolio