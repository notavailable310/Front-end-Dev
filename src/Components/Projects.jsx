import React, { useEffect, useRef, useState } from 'react'

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Store",
      desc: "A fully responsive and modern e-commerce web application with product listings, smooth shopping experience, and interactive cart functionality.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=600&auto=format&fit=crop",
      tags: ["React", "E-Commerce", "Tailwind CSS"],
      highlightTag: "E-Commerce",
      link: "https://e-commerce-project-jade-omega.vercel.app/"
    },
    {
      id: 2,
      title: "Interactive Photo Gallery",
      desc: "A sleek media gallery application built with React, featuring high-quality image previews, dynamic layout grid, and smooth search filters.",
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop",
      tags: ["React", "Gallery", "UI/UX"],
      highlightTag: "Gallery",
      link: "https://react-gallery-project-nu.vercel.app/"
    },
    {
      id: 3,
      title: "Notes Management App",
      desc: "A productive notes app designed for seamless task tracking, note-taking, and organizing daily routines with an intuitive interface.",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=600&auto=format&fit=crop",
      tags: ["React", "Productivity", "Tailwind CSS"],
      highlightTag: "Productivity",
      link: "https://react-notes-application-one.vercel.app/"
    }
  ];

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
      { threshold: 0.15 } 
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
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-portfolio {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>

      <div 
        id='work'
        ref={sectionRef}
        className='w-full min-h-screen text-slate-900 dark:text-white px-6 md:px-16 lg:px-25 py-20 flex flex-col gap-12 transition-colors duration-300'
      >
      
        {/* Header Section */}
        <div className={`flex justify-between items-end w-full border-b border-zinc-200 dark:border-zinc-800/50 pb-6 ${isVisible ? 'animate-portfolio' : 'opacity-0'}`} style={{ animationDelay: '100ms' }}>
          <div className='headings'>
            <h3 className='text-xs md:text-sm font-semibold text-[#ff6b2b] tracking-widest uppercase'>Portfolio</h3>
            <h1 className='text-4xl md:text-5xl font-bold mt-2 tracking-tight text-slate-900 dark:text-white'>Selected work</h1>
          </div>
          <a href="#work" className='text-zinc-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white text-sm md:text-base font-medium flex items-center gap-1 transition-colors duration-300 group'>
            All projects <span className='group-hover:translate-x-1 duration-300'>&rarr;</span>
          </a>
        </div>

        {/* 3 Projects Layout (1 Big Card + 2 Cards Grid) */}
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-start w-full'>
          
          {/* Main Featured Project (Left Side - Big Card) */}
          <div className='flex flex-col gap-8'>
            <div 
              className={`group bg-white dark:bg-[#131315] rounded-[32px] overflow-hidden flex flex-col border border-zinc-200 dark:border-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 shadow-sm dark:shadow-none ${isVisible ? 'animate-portfolio' : 'opacity-0'}`}
              style={{ animationDelay: '300ms' }}
            >
              <div className='w-full overflow-hidden aspect-[4/3]'>
                <img 
                  src={projects[0].image} 
                  alt={projects[0].title}
                  className='w-full h-full object-cover group-hover:scale-105 duration-700'
                />
              </div>
              <div className='p-8 md:p-10 flex flex-col gap-6'>
                <div className='tags flex flex-wrap gap-3'>
                  {projects[0].tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide ${
                        tag === projects[0].highlightTag 
                          ? 'bg-[#ff6b2b]/10 text-[#ff6b2b]' 
                          : 'bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className='content flex flex-col gap-4'>
                  <h2 className='text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white'>{projects[0].title}</h2>
                  <p className='text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed'>{projects[0].desc}</p>
                </div>
                <a 
                  href={projects[0].link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className='text-sm font-semibold tracking-wide text-slate-900 dark:text-white hover:text-[#ff6b2b] dark:hover:text-[#ff6b2b] flex items-center gap-1.5 transition-colors duration-300 group/link mt-2'
                >
                  View live project <span className='group-hover/link:translate-x-1 duration-300'>&rarr;</span>
                </a>
              </div>
            </div>
          </div>

          {/* Secondary Projects (Right Side - 2 Stacked Cards) */}
          <div className='flex flex-col gap-8'>
            {projects.slice(1).map((project, index) => (
              <div 
                key={project.id} 
                className={`group bg-white dark:bg-[#131315] rounded-[32px] overflow-hidden flex flex-col border border-zinc-200 dark:border-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 shadow-sm dark:shadow-none ${isVisible ? 'animate-portfolio' : 'opacity-0'}`}
                style={{ animationDelay: `${450 + index * 150}ms` }}
              >
                <div className='w-full overflow-hidden aspect-[16/10]'>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className='w-full h-full object-cover group-hover:scale-105 duration-700'
                  />
                </div>
                <div className='p-8 md:p-10 flex flex-col gap-5'>
                  <div className='tags flex flex-wrap gap-3'>
                    {project.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wide ${
                          tag === project.highlightTag 
                            ? 'bg-[#ff6b2b]/10 text-[#ff6b2b]' 
                            : 'bg-zinc-100 dark:bg-zinc-800/50 text-zinc-600 dark:text-zinc-400'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className='content flex flex-col gap-3'>
                    <h2 className='text-2xl font-bold tracking-tight text-slate-900 dark:text-white'>{project.title}</h2>
                    <p className='text-zinc-600 dark:text-zinc-400 text-sm md:text-base leading-relaxed'>{project.desc}</p>
                  </div>
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className='text-sm font-semibold tracking-wide text-slate-900 dark:text-white hover:text-[#ff6b2b] dark:hover:text-[#ff6b2b] flex items-center gap-1.5 transition-colors duration-300 group/link mt-2'
                  >
                    View live project <span className='group-hover/link:translate-x-1 duration-300'>&rarr;</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  )
}

export default Portfolio