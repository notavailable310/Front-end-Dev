import React, { useEffect, useRef, useState } from 'react'
import { LuLayoutTemplate, LuCode, LuRocket } from "react-icons/lu";

const Services = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target); 
                }
            },
            { threshold: 0.2 } 
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <>
            <style>{`
                @keyframes fadeInUp {
                    0% { opacity: 0; transform: translateY(25px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                .animate-service-card {
                    opacity: 0;
                    animation: fadeInUp 0.7s ease-out forwards;
                }
            `}</style>

            <div 
                id="services"
                ref={sectionRef}
                className='w-full min-h-screen bg-[#fafafa] dark:bg-[#101011] flex flex-col gap-10 items-start justify-center px-6 md:px-12 lg:px-25 py-20 md:py-0'
            >
                
                <div className={`headings text-left ${isVisible ? 'animate-service-card' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>
                    <h3 className='text-xs md:text-sm font-semibold text-[#ff6b2b] tracking-widest uppercase'>WHAT I DO</h3>
                    <h1 className='text-4xl md:text-5xl font-semibold mt-1'>Services</h1>
                </div>
                
                <div className='Cards flex flex-col md:flex-row flex-wrap lg:flex-nowrap gap-6 md:gap-8 w-full justify-start items-center md:items-stretch'>

                    <div 
                        className={`${isVisible ? 'animate-service-card' : 'opacity-0'} hover:-translate-y-2.5 transition-all duration-300 border border-transparent hover:border-[#ff6b2b] w-full max-w-90 md:w-[45%] lg:w-90 rounded-3xl bg-white dark:bg-[#18181b] px-8 py-8 md:px-10 md:py-10 flex flex-col gap-5 shadow-[0_15px_30px_-5px_rgba(255,107,43,0.12)] dark:shadow-[0_15px_30px_-5px_rgba(255,107,43,0.2)]`}
                        style={{ animationDelay: '250ms' }}
                    >
                        <div className='icon w-fit px-4 py-3 rounded-xl dark:bg-[#29282b] bg-[#fef6ed]'>
                            <LuLayoutTemplate color='#ff6b2b' size={25} />
                        </div>
                        <div className='textarea flex flex-col gap-3'>
                            <h1 className='font-semibold text-2xl'>UI/UX Design</h1>
                            <p className='text-[#75727e] dark:text-zinc-400 text-sm md:text-base tracking-tight leading-relaxed'>
                                From wireframes to polished Figma prototypes. Intuitive, visually compelling interfaces that convert visitors into users and put usability first.
                            </p>
                        </div>
                    </div>

                    <div 
                        className={`${isVisible ? 'animate-service-card' : 'opacity-0'} hover:-translate-y-2.5 transition-all duration-300 border border-transparent hover:border-[#ff6b2b] w-full max-w-90 md:w-[45%] lg:w-90 rounded-3xl bg-[#18181b] dark:bg-[#27272a] px-8 py-8 md:px-10 md:py-10 flex flex-col gap-5 shadow-[0_15px_30px_-5px_rgba(255,107,43,0.12)] dark:shadow-[0_15px_30px_-5px_rgba(255,107,43,0.2)]`}
                        style={{ animationDelay: '400ms' }}
                    >
                        <div className='icon w-fit px-4 py-3 rounded-xl dark:bg-[#29282b] bg-[#fef6ed]'>
                            <LuCode color='#ff6b2b' size={25} />
                        </div>
                        <div className='textarea flex flex-col gap-3'>
                            <h1 className='font-semibold text-2xl text-white'>Frontend Dev</h1>
                            <p className='text-[#75727e] dark:text-zinc-400 text-sm md:text-base tracking-tight leading-relaxed'>
                                Production-grade code with Tailwind CSS and React.js. Pixel-perfect, fully responsive, SEO-friendly and blazing fast — no bloat, no heavy frameworks.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Landing Pages */}
                    <div 
                        className={`${isVisible ? 'animate-service-card' : 'opacity-0'} hover:-translate-y-2.5 transition-all duration-300 border border-transparent hover:border-[#ff6b2b] w-full max-w-90 md:w-[45%] lg:w-90 rounded-3xl bg-white dark:bg-[#18181b] px-8 py-8 md:px-10 md:py-10 flex flex-col gap-5 shadow-[0_15px_30px_-5px_rgba(255,107,43,0.12)] dark:shadow-[0_15px_30px_-5px_rgba(255,107,43,0.2)]`}
                        style={{ animationDelay: '550ms' }}
                    >
                        <div className='icon w-fit px-4 py-3 rounded-xl dark:bg-[#29282b] bg-[#fef6ed]'>
                            <LuRocket color='#ff6b2b' size={25} />
                        </div>
                        <div className='textarea flex flex-col gap-3'>
                            <h1 className='font-semibold text-2xl'>Landing Pages</h1>
                            <p className='text-[#75727e] dark:text-zinc-400 text-sm md:text-base tracking-tight leading-relaxed'>
                                High-converting pages for SaaS, apps and personal brands. Designed to communicate value instantly and drive action from the first scroll.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Services