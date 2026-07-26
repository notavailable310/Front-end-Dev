import Navbar from './Components/Navbar'
import Main from './Components/Main';
import React, { useEffect, useState } from 'react'
import Services from './Components/Services';
import Projects from './Components/Projects';
import AboutMe from './Components/AboutMe';
import Contect from './Components/Contect';
import Footer from './Components/Footer';

const App = () => {

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;

    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className='min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white transition-colors duration-300'>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Main />
      <Services />
      <Projects />
      <AboutMe />
      <Contect />
      <Footer />
    </div>
  )
}

export default App