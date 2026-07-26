import React, { useEffect, useRef, useState } from 'react'

const AboutMe = () => {
  const tools = [
    "Tailwind CSS",   
    "HTML / CSS", "JavaScript", "React" , "Next.js"
  ];

  // Scroll visibility track karne ke liye states
  const [isImageVisible, setIsImageVisible] = useState(false);
  const [isContentVisible, setIsContentVisible] = useState(false);

  // References for elements
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const observerOptions = {
      root: null,
      threshold: 0.1, // Jab 10% element screen par aaye toh trigger ho
    };

    const imageObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsImageVisible(true);
      }
    }, observerOptions);

    const contentObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsContentVisible(true);
      }
    }, observerOptions);

    if (imageRef.current) imageObserver.observe(imageRef.current);
    if (contentRef.current) contentObserver.observe(contentRef.current);

    return () => {
      if (imageRef.current) imageObserver.unobserve(imageRef.current);
      if (contentRef.current) contentObserver.unobserve(contentRef.current);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#fafafa] dark:bg-[#0c0c0e] text-slate-900 dark:text-white px-6 md:px-16 lg:px-25 py-20 flex items-center transition-colors duration-300">
      
      {/* Inline Styles for Scroll CSS Transitions */}
      <style>{`
        .scroll-fade-right {
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .scroll-fade-up {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }
        .is-visible {
          opacity: 1;
          transform: translate(0, 0);
        }
      `}</style>

      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center " id='about'>
        
        {/* Left Side: Image Container (Triggers on Scroll) */}
        <div 
          ref={imageRef}
          className={`w-full flex justify-center md:justify-start scroll-fade-right ${isImageVisible ? 'is-visible' : ''}`}
        >
          <div className="w-full max-w-[400px] aspect-square rounded-[32px] overflow-hidden bg-zinc-200 dark:bg-zinc-800 transition-all duration-500 ease-out hover:scale-[1.03] hover:shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1600804889194-e6fbf08ddb39?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Eliott"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side: Content Container (Triggers on Scroll) */}
        <div 
          ref={contentRef}
          className={`flex flex-col gap-6 md:gap-8 scroll-fade-up ${isContentVisible ? 'is-visible' : ''}`}
        >
          
          {/* Section Subheading */}
          <div className="flex flex-col gap-2">
            <h3 className="text-xs md:text-sm font-semibold text-[#ff6b2b] tracking-widest uppercase">
              About Me
            </h3>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              A bit about who I am
            </h1>
          </div>

          {/* Description Paragraphs */}
          <div className="flex flex-col gap-4 text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed font-normal">
            <p>
              I'm Talha, a freelance frontend developer based in Karachi, passionate about turning complex designs into clean, responsive, and pixel-perfect code. With a strong foundation in software engineering, I specialize in crafting modern web experiences using React.js, JavaScript, and Tailwind CSS.
            </p>
            <p>
              I believe a great website isn't just about looking good—it's about fast performance, clean architecture, and seamless user experience. Whether it's converting Figma designs into flawless code or building interactive interfaces from scratch, I build things that last. When I'm not debugging or writing code, you'll probably find me sketching cars or exploring the latest auto trends.
            </p>
          </div>

          {/* Stack & Tools Section */}
          <div className="flex flex-col gap-3 mt-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              Stack & Tools
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {tools.map((tool, idx) => (
                <span 
                  key={idx}
                  className="px-4 py-2 rounded-full text-xs font-medium tracking-wide border border-zinc-200 dark:border-transparent bg-white dark:bg-[#1a1a1e] text-zinc-700 dark:text-zinc-300 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-zinc-50 dark:hover:bg-[#232329] cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default AboutMe