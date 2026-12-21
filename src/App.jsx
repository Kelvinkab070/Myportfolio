import React from "react";
import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import light from './assets/lightMode.svg'
import dark from './assets/darkMode.svg'
import Home from './pages/Home'
import About from "./pages/About";
import Cv from "./pages/Cv";
import Contact from "./pages/Contact";
import Project from "./pages/Project";
import home from './assets/home.svg'
import project from './assets/project.svg'
import about from './assets/about.svg'
import contact from './assets/contact.svg'

function App(){
  /* ======= Toggle ======= */
  const [isDark, setIsDark] = useState(true)
  const [click, setClick] = useState(false)
  function Toggletheme(){
    const allDark = !isDark;
    setIsDark(allDark);
    setClick(on => !on)
  }
  /* ======= DATE UPDATE ======= */
  const date = new Date()
  const today = date.getFullYear()
  console.log(today);

  useEffect(()=>{
     document.body.classList.toggle('dark', isDark)
     document.body.classList.toggle('light', !isDark)
  },[isDark])

  return(

     <main className="App">
              <section className="main_sect">

                 <nav id="home" className="navbar">
                      <div className="logo">
                            <span className="spanDot"></span>
                            <span>abiodun</span>
                      </div>
                      <ul className="navlink">
                        <Link id="#home" to="/">Home</Link>
                        <a href="#project">Project</a>
                        <a href="#about">About</a>
                        <Link to="/contact">Contact</Link>
                      </ul>
                      <button className="btn" onClick={Toggletheme}>{isDark? <img src={light} /> : <img className="dark" src={dark}/> } </button>
                      {/* <a className="hireMe" href="#contact">Hire me</a> */}
                      {/* <button ><a href="#"></a> </button> */}
                 </nav>

                  <Routes>
                     <Route path="/" element={<Home />} />
                     <Route path="/project" element={<Project />} />
                     <Route path="/about" element={<About />} />
                     <Route path="/document" element={<Cv />} />
                     <Route path="/contact" element={<Contact />} />
                 </Routes>
   
                

                {/* ====== Footer ====== */}
                <footer>
                     <p>© {today} Abiodun Ayodele. All rights reserved</p>
                </footer>

                {/* Mobile Nav bar */}
                <section className="mobileNavbar">
                  <div className="mobile_bar">
                      <Link to="/" ><img className="MbLik" src={home} alt="home icon" /></Link>
                      <a href="#project"><img className="MbLik" src={project} alt="project icon" /></a>
                      <a href="#about"><img className="MbLik" src={about} alt="about icon" /></a>
                      <a href="#contact"><img className="MbLik" src={contact} alt="contact icon" /></a>
                      <button className="btnn" onClick={Toggletheme}>{isDark? <img className={`${click? "onn":"off"}`} src={light} /> : <img className="dark" src={dark}/> } </button>
                  </div>
                </section>
           </section>
    </main>
  )
}

export default App