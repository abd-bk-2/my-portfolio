import React from 'react'

const Footer = () => {
  return (
    <div className="footer bg-primary backdrop-blur-md py-6 mt-10 flex justify-center items-center">
        <footer className="text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Ben Khelifa Abdallah. All rights reserved.</p>
        </footer>
    </div>
  )
}

export default Footer