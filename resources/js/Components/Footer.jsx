import { Link } from '@inertiajs/react'
import React from 'react'
import WebsiteLogo from './WebsiteLogo'

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 py-10 px-10 font-sans tracking-wide">
            <div className="max-w-screen-xl mx-auto">
                <div className="flex flex-wrap items-center md:justify-between max-md:flex-col gap-6">
                    <div>
                        <Link href='/'><WebsiteLogo /></Link>
                    </div>

                    <ul className="flex items-center justify-center flex-wrap gap-y-2 md:justify-end space-x-6">
                        <li><Link  href="/" className="text-gray-300 hover:underline text-base">Home</Link></li>
                        <li><Link  href="/about" className="text-gray-300 hover:underline text-base">About</Link></li>
                        {/* <li><Link  href="/" className="text-gray-300 hover:underline text-base">Services</Link></li> */}
                        <li><Link href="/contact" className="text-gray-300 hover:underline text-base">Contact</Link></li>
                    </ul>
                </div>

                <hr className="my-6 border-gray-500" />

                <p className='text-center text-gray-300 text-base'>© All rights reserved.</p>
            </div>
        </footer>
    )
}

export default Footer
