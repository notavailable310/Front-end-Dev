import React from 'react'
import { MdKeyboardArrowDown } from "react-icons/md";

const Main = () => {

  // Smooth scroll handle karne ke liye function
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        @keyframes fadeInLeft {
          0% { opacity: 0; transform: translateX(-20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes fadeInRight {
          0% { opacity: 0; transform: translateX(20px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        .animate-hero-text {
          opacity: 0;
          animation: fadeInLeft 0.8s ease-out forwards;
        }
        .animate-hero-image {
          opacity: 0;
          animation: fadeInRight 0.8s ease-out forwards;
        }
      `}</style>
    
      <div className='landingpage w-full min-h-screen dark:bg-zinc-950 flex flex-col md:flex-row items-center justify-center gap-5 lg:gap-16 px-6 md:px-12 lg:px-24 py-10 md:py-0'>

        {/* Text Area (Left Side) */}
        <div className='textarea w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1'>
          
          <h3 className='mb-4 md:mb-6 text-sm md:text-base lg:text-lg font-semibold text-[#ff6b2b] tracking-widest uppercase animate-hero-text' style={{ animationDelay: '200ms' }}>
            Available for work
          </h3>

          <h1 className='mb-3 text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-hero-text' style={{ animationDelay: '400ms' }}>
            Hi, I'm <span className='text-[#ff6b2b]'>Talha</span>
          </h1>

          <p className='mb-8 max-w-md text-base md:text-lg lg:text-xl text-[#7d7d86] animate-hero-text' style={{ animationDelay: '600ms' }}>
            Freelance <span className='text-[#0a0a0c] dark:text-[#d4d4d8] font-medium'>UI/UX Designer & Frontend Developer.</span> I design and build digital products that people love to use — fast, clean, and accessible.
          </p>

          <div className='buttons flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-hero-text' style={{ animationDelay: '800ms' }}>
            
            {/* View My Work Button: Projects section par scroll karega */}
            <button 
              onClick={() => scrollToSection('work')}
              className='bg-[#0a0a0c] text-white dark:bg-[#ffffff] dark:text-[#0a0a0c] px-6 py-3 rounded-full flex items-center justify-center gap-2 text-sm font-medium hover:bg-[#3c3c3e] duration-300 w-full sm:w-auto'
            >
              View my work <MdKeyboardArrowDown size={20} />
            </button>

            {/* Get In Touch Button: Contact section par scroll karega */}
            <button 
              onClick={() => scrollToSection('contact')}
              className='dark:bg-transparent dark:text-[#d4d4d8] text-[#0a0a0c] dark:border-[#d4d4d8] border border-[#0a0a0c]/20 rounded-full px-6 py-3 text-sm font-medium hover:bg-[#0a0a0c]/5 dark:hover:bg-white/5 duration-300 w-full sm:w-auto'
            >
              Get in touch
            </button>
          </div>
        </div>

        {/* Image Area (Right Side) */}
        <div className='imagearea w-full md:w-1/2 flex items-center justify-center order-1 md:order-2 mb-6 md:mb-0 animate-hero-image' style={{ animationDelay: '400ms' }}>
          <div className='bg-[#ff6b2b] shadow-[-8px_0px_16px_0px_rgba(255,107,43,0.15)] w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 overflow-hidden rounded-3xl'>
            <img 
              className='w-full h-full object-cover' 
              src="https://images.unsplash.com/photo-1600804889194-e6fbf08ddb39?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Talha's Profile" 
            />
          </div>
        </div>

      </div>
    </>
  )
}

export default Main