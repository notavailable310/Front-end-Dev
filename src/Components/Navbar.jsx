import React, { useState } from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import { LuMoon } from "react-icons/lu";
import { RiMenu3Line } from "react-icons/ri";
import { IoClose } from "react-icons/io5";
import { CiLight } from "react-icons/ci";

const Navbar = ({ darkMode, setDarkMode }) => {
    const [open, setOpen] = useState(false);

    const navLinks = ["Services", "Work", "About", "Contact"];

    return (
        <>
            <style>{`
                @keyframes fadeInDown {
                    0% { opacity: 0; transform: translateY(-10px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-desktop-load {
                    opacity: 0;
                    animation: fadeInDown 0.6s ease-out forwards;
                }
                /* Smooth scrolling active karne ke liye */
                html {
                    scroll-behavior: smooth;
                }
            `}</style>

            <nav className='fixed w-full px-6 md:px-25 py-5 flex justify-between items-center bg-white text-black dark:bg-zinc-950 dark:text-white transition-colors duration-300 z-50'>

                {/* Logo */}
                <div className='logo animate-desktop-load' style={{ animationDelay: '100ms' }}>
                    <a href="" ><h1 className='text-xl font-md '>Ta<span className='text-xl text-[#ff6b2b]'>lha</span></h1></a>
                </div>

                {/* Desktop Menu */}
                <div className='items hidden lg:flex'>
                    <ul className='flex gap-10 font-semibold text-[#7d7d86] dark:text-[#7d7d86]'>
                        {navLinks.map((link, index) => {
                            const delays = ['150ms', '300ms', '450ms', '600ms'];

                            return (
                                <li
                                    key={index}
                                    className="animate-desktop-load"
                                    style={{ animationDelay: delays[index] }}
                                >
                                    {/* href ko section ki ID (#id) par redirect kiya */}
                                    <a
                                        className='hover:text-[#ff6b2b] dark:hover:text-[#ff6b2b] transition-colors duration-300'
                                        href={`#${link.trim().toLowerCase()}`}
                                    >
                                        {link}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Right Side Buttons */}
                <div className='buttons gap-3 flex items-center'>

                    {/* Dark Mode Toggle */}
                    <button
                        className='p-2 border border-gray-300 dark:border-zinc-700 rounded-full transition-colors duration-300 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 flex items-center justify-center animate-desktop-load'
                        style={{ animationDelay: '700ms' }}
                        onClick={() => setDarkMode(!darkMode)}
                    >
                        {darkMode ? <CiLight size={22} className="text-yellow-400" /> : <LuMoon size={22} />}
                    </button>

                    {/* Hire Me Button Desktop */}
                    {/* Is par click karne se bhi seedha contact section par scroll hoga */}
                    <a
                        href="#contact"
                        className='px-5 hidden lg:flex bg-[#ff6b2b] py-2 rounded-full items-center hover:bg-[#ff6b2bc2] transition-colors duration-500 ease-in-out gap-2 font-medium text-white animate-desktop-load'
                        style={{ animationDelay: '800ms' }}
                    >
                        Hire me <FaArrowRightLong />
                    </a>

                    {/* Mobile Hamburger Button */}
                    <button
                        onClick={() => setOpen(!open)}
                        className='lg:hidden flex p-2 border border-gray-300 dark:border-zinc-700 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800'
                    >
                        {open ? <IoClose size={22} /> : <RiMenu3Line size={22} />}
                    </button>
                </div>

                {/* Mobile Dropdown Menu */}
                <div className={`absolute flex flex-col gap-3 top-full left-0 px-6 border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 w-full py-5 shadow-lg z-50 transition-all duration-500 ease-in-out ${open
                        ? "opacity-100 translate-y-0 pointer-events-auto"
                        : "opacity-0 -translate-y-5 pointer-events-none"
                    }`}>
                    <ul className='flex flex-col gap-4 font-semibold text-black dark:text-white'>
                        {navLinks.map((link, index) => {
                            const delays = ["delay-100", "delay-200", "delay-300", "delay-400", "delay-500"];
                            return (
                                <li
                                    key={index}
                                    className={`transition-all duration-500 ease-in-out ${delays[index]} ${open ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2.5"
                                        }`}
                                >

                                    <a
                                        onClick={() => setOpen(false)}
                                        className='hover:text-[#ff6b2b] duration-300 block py-1'
                                        href={`#${link.trim().toLowerCase()}`}
                                    >
                                        {link}
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Hire Me Button Mobile */}
                    <div className={`border-t border-gray-200 dark:border-zinc-800 pt-4 w-full transition-all duration-500 delay-600 ease-in-out ${open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2.5"
                        }`}>
                        <a
                            onClick={() => setOpen(false)}
                            href="#contact"
                            className='px-4 bg-[#ff6b2b] py-2 rounded-full inline-flex items-center hover:bg-[#ff6b2bc2] transition-colors duration-500 ease-in-out gap-2 font-medium text-white'
                        >
                            Hire me <FaArrowRightLong />
                        </a>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar