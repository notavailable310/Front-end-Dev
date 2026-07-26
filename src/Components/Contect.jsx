import React, { useEffect, useRef, useState } from 'react'
import emailjs from '@emailjs/browser' // 1. EmailJS import kiya

const Contact = () => {
  const sectionRef = useRef(null);
  const formRef = useRef(null); // Form ke liye ref
  const [isVisible, setIsVisible] = useState(false);
  
  // Form submission states
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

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

  // 2. Form Submit Handler Function
  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);
    setStatusMessage('');

    // Aap ki saari real keys perfectly add kar di hain
    const SERVICE_ID = 'service_d2vbjsl';
    const TEMPLATE_ID = 'template_vm6wwno'; 
    const PUBLIC_KEY = '68WFZ1MbBj28GvEI9'; 

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
          setIsSending(false);
          setStatusMessage('Success! Message sent to Talha.');
          formRef.current.reset(); 
          setTimeout(() => setStatusMessage(''), 5000);
      }, (error) => {
          setIsSending(false);
          setStatusMessage('Failed to send message. Please try again.');
          console.log(error.text);
      });
  };

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInRight {
          0% { opacity: 0; transform: translateX(40px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes scaleIn {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-contact-fadeUp {
          opacity: 0;
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-contact-right {
          opacity: 0;
          animation: fadeInRight 0.8s ease-out forwards;
        }
        .animate-contact-card {
          opacity: 0;
          animation: scaleIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <div 
      id="contact"
        ref={sectionRef}
        className="w-full min-h-screen bg-[#fafafa] dark:bg-[#0c0c0e] px-4 md:px-16 lg:px-25 py-20 flex items-center justify-center transition-colors duration-300"
      >
        
        <div className={`w-full max-w-6xl bg-[#131316] text-white rounded-[32px] p-8 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 relative overflow-hidden border border-zinc-800/60 shadow-xl ${isVisible ? 'animate-contact-card' : 'opacity-0'}`}>
          
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-[#ff6b2b]/10 to-transparent blur-3xl pointer-events-none rounded-full"></div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-10 relative z-10">
            <div className={`flex flex-col gap-4 ${isVisible ? 'animate-contact-fadeUp' : 'opacity-0'}`} style={{ animationDelay: '200ms' }}>
              <h3 className="text-xs md:text-sm font-semibold text-[#ff6b2b] tracking-widest uppercase">
                Get in touch
              </h3>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Let's work<br />together
              </h1>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed mt-2 max-w-sm">
                I'm open to UI/UX and frontend missions, short or long-term. Landing page, full product redesign, or just a second pair of eyes — let's talk.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {/* Email */}
              <a 
                href="mailto:shakeeltalha818@email.com" 
                className={`flex items-center gap-3 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800/50 px-4 py-3 rounded-xl text-sm text-zinc-300 hover:text-white transition-all duration-300 w-fit ${isVisible ? 'animate-contact-fadeUp' : 'opacity-0'}`}
                style={{ animationDelay: '350ms' }}
              >
                <span className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded-md text-xs">✉</span>
                shakeeltalha818@email.com
              </a>

              {/* LinkedIn */}
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className={`flex items-center gap-3 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800/50 px-4 py-3 rounded-xl text-sm text-zinc-300 hover:text-white transition-all duration-300 w-fit ${isVisible ? 'animate-contact-fadeUp' : 'opacity-0'}`}
                style={{ animationDelay: '450ms' }}
              >
                <span className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded-md text-xs font-bold">in</span>
                linkedin.com/in/talha-dev
              </a>

              {/* GitHub */}
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className={`flex items-center gap-3 bg-zinc-900/50 hover:bg-zinc-800/80 border border-zinc-800/50 px-4 py-3 rounded-xl text-sm text-zinc-300 hover:text-white transition-all duration-300 w-fit ${isVisible ? 'animate-contact-fadeUp' : 'opacity-0'}`}
                style={{ animationDelay: '550ms' }}
              >
                <span className="w-5 h-5 flex items-center justify-center bg-zinc-800 rounded-md text-xs">⌨</span>
                github.com/notavailable310
              </a>
            </div>
          </div>

          <form 
            ref={formRef}
            onSubmit={sendEmail}
            className={`lg:col-span-7 flex flex-col gap-5 relative z-10 w-full ${isVisible ? 'animate-contact-right' : 'opacity-0'}`} 
            style={{ animationDelay: '400ms' }}
          >
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-zinc-400">Name *</label>
                <input 
                  type="text" 
                  name="user_name" 
                  placeholder="Jane Smith" 
                  className="w-full bg-[#1c1c21] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff6b2b]/50 transition-colors"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-medium text-zinc-400">Email *</label>
                <input 
                  type="email" 
                  name="user_email" 
                  placeholder="test@example.com" 
                  className="w-full bg-[#1c1c21] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff6b2b]/50 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Subject Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-zinc-400">Subject</label>
              <input 
                type="text" 
                name="subject" 
                placeholder="Project inquiry" 
                className="w-full bg-[#1c1c21] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff6b2b]/50 transition-colors"
              />
            </div>

            {/* Message Field */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-medium text-zinc-400">Message *</label>
              <textarea 
                rows="4" 
                name="message" 
                placeholder="Tell me about your project..." 
                className="w-full bg-[#1c1c21] border border-zinc-800 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#ff6b2b]/50 transition-colors resize-none"
                required
              ></textarea>
            </div>

            {/* Status Feedback Message */}
            {statusMessage && (
              <p className={`text-xs font-medium ${statusMessage.includes('Success') ? 'text-green-400' : 'text-red-400'}`}>
                {statusMessage}
              </p>
            )}

            {/* Submit Button with Loading State */}
            <button 
              type="submit" 
              disabled={isSending}
              className="w-full bg-[#ff6b2b] hover:bg-[#e0591f] disabled:bg-zinc-700 text-white font-medium text-sm py-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 mt-2 shadow-lg shadow-[#ff6b2b]/10 hover:shadow-[#ff6b2b]/20 cursor-pointer disabled:cursor-not-allowed"
            >
              {isSending ? 'Sending...' : 'Send message →'}
            </button>

          </form>

        </div>
      </div>
    </>
  )
}  

export default Contact