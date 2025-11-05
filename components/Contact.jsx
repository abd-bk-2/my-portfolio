import React from 'react'

const Contact = () => {
    return (
        <div className="contact flex flex-col px-4 md:mb-10 z-0" id="contact">
            <section className="bg-white shadow-md rounded-2xl p-8 w-full max-w-md mx-auto my-16 z-50">
                <h2 className="text-4xl font-extrabold text-primary mb-6 text-center">Contact Me</h2>

                <form className="space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input type="text" id="name" name="name" required
                        className="w-full px-4 py-2 border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" id="email" name="email" required
                        className="w-full px-4 py-2 border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea id="message" name="message" rows="4" required
                        className="w-full px-4 py-2 border border-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                    </div>

                    <button type="submit"
                        className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark transition-colors">
                        Let's talk
                    </button>
                </form>
            </section>
        </div>
    )
}

export default Contact