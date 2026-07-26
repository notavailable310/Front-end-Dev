import React, { useEffect, useRef, useState } from 'react'

const Footer = () => {

  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current);
    };
  }, []);

  return (
    <>

      <style>{`
        @keyframes footerFadeIn {
          0% { opacity: 0; transform: translateY(15px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-footer {
          opacity: 0;
          animation: footerFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <footer
        ref={footerRef}
        className="w-full bg-[#fafafa] dark:bg-[#0c0c0e] px-6 md:px-16 lg:px-25 py-8 transition-colors duration-300 border-t border-zinc-200 dark:border-zinc-800/40"
      >
        <div className={`max-w-6xl w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs md:text-sm text-zinc-500 dark:text-zinc-500 font-normal tracking-wide ${isVisible ? 'animate-footer' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>

          <div className="flex flex-col gap-1 ">
            <p>© Talha Shakeel. All rights reserved.</p>
            <p>
              Developed by <span className="font-semibold text-zinc-700 dark:text-zinc-300">Talha Shakeel</span> • Maintained & Developed by <a href="your-portfolio-link.com">Talha</a></p>
          </div>

          <div className="text-zinc-400 dark:text-zinc-600">
            Built with Tailwind CSS & React.js
          </div>

        </div>
      </footer>
    </>
  )
}

export default Footer