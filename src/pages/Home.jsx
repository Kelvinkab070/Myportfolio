import React from "react"
import { Link } from "react-router-dom"
import { useState } from "react"
import {delay, motion} from "framer-motion"
import alien from '../assets/Alien.jpeg'
import abey from '../assets/abey.jpeg'
import synck from '../assets/sync.svg'
import git from '../assets/github.png'
import x from '../assets/x.png'
import linked from '../assets/linkedin.png'
import learn from '../assets/learningapp.png'
import todo from '../assets/todolist.png'
import weather from '../assets/weatherimg.png'
import arrow from '../assets/arrow.svg'
import webdesign from '../assets/SJ Design.png'


function Home(){
     /* ======= Image State ======= */
    const [img, setImg] = useState(alien)
    const [rol, setRol] = useState(false)  
    function rotateBtn(){
       setImg(current => current === alien? abey : alien);
       setRol(!rol);
    }

    /* ======= INVEW ======= */
    const variantContainer = {
      initial : {
        opacity:0, 
        y:100
      },
      whileInView : {
        opacity:1,
        y:0,
      },
      viewport:{
        once:false,
        transition:{
          duration:1
        }
      }
    }

   /* ======= Projects ======= */
    const project = [
    {
      img:`${todo}`,
      link:"https://todo-list-mylist.vercel.app/",
      title:"todoList",
      description:'todoList for day to day activities',
      stack:['react.js','javascript','Html'],
      current:"working"
    },
    {
      img:`${learn}`,
      link:"https://learningapp-black.vercel.app/",
      title:"learning App",
      description:'A,B,C learning app for the kids',
      stack:['react.js','javascript'],
      current:'Building'
    },
    {
      img:`${weather}`,
      link:"https://weatherapp-lake-tau.vercel.app/",
      title:"weather App",
      description:'active weathet app ',
      stack:['react.js','typeScript','tailwind'],
      current:'Building'
    },
    {
      img:`${webdesign}`,
      link:"https://kelvinkab070.github.io/positivuz/#",
      title:"SJ Web Design",
      description:'just a fontend web design for SJ Design world',
      stack:['html','tailwind','css'],
      current:'working'
    }
  ]

    return(
        <div>
              <motion.section
                initial = {{opacity:0, y:30}}
                whileInView={{opacity:1, y:0}}
                viewport={{once:false, amount:0.3}}
                transition={{duration:0.2}}
              >
                <header>
                    <section >
                       <p className="homeHead">Hi! I'm Ayodele Abiodun, a</p>
                        <span className="fontend">Frontend Developer..</span>
                       <p className="HeaderPP">I build clean, performat, and accessible web experiences, focused on React, Javascript and mordern web technologies</p>
                    </section>
                </header>

                <header className="Header_mobile">
                    <div
                     className="AlienDiv">
                        <motion.button
                          drag
                          dragConstraints = {{left:0, right:0, top:0, bottom:0}}
                          dragElastic = {5}
                         onClick={rotateBtn} className="sync_btn"> <img className={`${rol? 'inclick' : 'outClick'}`} src={synck} alt="" />
                        </motion.button>                        
                        <img className="alien" src={img} alt="" />                     
                    </div>
                   
                    <div className="alien_text">
                        <h3 className="fontHead">Hi! I'm Ayodele Abiodun, a </h3>
                        <span className="fontend">Frontend Developer..</span>
                        <p className="HeaderPP">I build clean, performat, and accessible web experiences, focused on React, Javascript and mordern web technologies</p>
                    </div>
                </header>
              </motion.section>

                <motion.div
                    variants={variantContainer}
                    initial="hidden"
                    animate="visible"
                  className="reactOut">
                     <a  href=""><img src={git} alt="" /></a>
                     <a href=""><img src={x} alt="" /></a>
                     <a href=""><img src={linked} alt="" /></a>
                </motion.div>

                 {/* ======= View Project && CV ======= */}

                    <div id="project" className="ViewProject">
                        <Link className="LinkView" to="/project">view my projects</Link>
                        <Link className="LinkView">Download CV</Link>
                    </div>

                     {/* ===== Project Section ====== */}
                <motion.section
                  initial = {{opacity:0, y:50}}
                  whileInView={{opacity:1, y:0}}
                  viewport={{once:false, amount:0.3}}
                  transition={{duration:0.8}}

                  className="projectSec">
                    <h3>Project</h3>
                    <div className="projects">
                      {
                        project.map((item, index)=> (
                          <div className="card" key={index}>
                             <img src={item.img} alt="" />
                             <div className="titile_des">
                              <h6 className="itemTitle">{item.title}</h6>
                              <p className="itemDes">{item.description}</p>
                             </div>
                            <div className="stack"> 
                              <div>{
                                 item.stack.map((tool, index)=>(
                                  <span className={`tool ${tool.toLowerCase().replace(".","")}`} key={index}>
                                      {tool}
                                  </span>
                                 ))
                                }
                              </div>
                               <div className="Golive">
                                    <a className="linkGolive" href={item.link}>Go Live</a>
                                    <div className="current">
                                        <span className="currentDot"></span>
                                        <span className="currentItem">{item.current}</span>
                                    </div>
                               </div>
                                
                             </div>
                          </div>
                        ))
                      }
                    </div>
                </motion.section>

                <div className="divAboutCross"></div>

                 {/* ===== About Me Section ===== */}
                <motion.article
                  initial = {{opacity:0, y:50}}
                  whileInView={{opacity:1, y:0}}
                  viewport={{once:false, amount:0.3}}
                  transition={{duration:0.8}}

                 id="about" className="Aboutme">
                     <h3> About Me</h3>
                     <div className="about">
                         <p> I'm a passionate Frontend Developer with a strong interest in modern
                             technologies. I loce creating beautiful and responsive websites that
                             solve real-world problems and deliver great user experience. I'm currently expanding my knowledge of backend development, particularly
                             Node.js and Express.js, with the goal of understanding how both frontend 
                             and backend systems work together to build complete, scalable applications. 
                             My ambition is to become a well-rounded software developer capable of taking 
                             an idea from concept to completion, creating solutions that are not only visually appealing but also functional, efficient, and meaningful  I'm always eager to learn, collaborate with other developers, take on new challenges, and contribute to projects that make a positive impact.
                         </p>
                     </div>
                     <div className="aboutLink">
                       <Link className="LinkView"  to="/about">know more</Link>
                     </div>
                </motion.article>

                  {/* ===== Stack =====  */}
                <motion.section
                   initial = {{opacity:0, y:50}}
                   whileInView={{opacity:1, y:0}}
                   viewport={{once:false, amount:0.3}}
                   transition={{duration:0.8}}

                 className="allStact">
                   <p>My Stacks</p>
                     <div className="allStactItem1">
                         <span>JavaScript</span>
                         <span>React</span>
                         <span>Git</span>
                         <span>Bootstrap</span>
                     </div>
                     <div className="allStactItem12">
                         <span>Tailwind</span>
                         <span>typeScript</span>
                         <span>node.js</span>
                         <span>Html</span>
                     </div>
                </motion.section>


                 {/* ====== Let's Build ====== */}
                <div className="letBuild">
                    <p>Let's work together🤝</p> 
                </div>

                <div className="letBp">
                     <p>"welcoming all kinds of web projects, collaboration, entry level frontend roles, internships, freelancing and more!.."</p>
                </div>

                <div id="contact" className="connect">
                   <div className="viaArrow">
                    <Link className="LinkReactout" to="/contact">Reach out</Link>
                    <Link to="/contact"><img  className="LinkReact" src={arrow} alt="" /></Link>
                   </div>
                    <div>
                      <a className="ReactoutEmail" href="#email">ayodeleabiodun070@gmail.com</a>
                      <div className="ConnetVia">
                           <a href=""><img src={git} alt="" /></a>
                           <a href=""><img src={x} alt="" /></a>
                           <a href=""><img src={linked} alt="" /></a>
                      </div>
                    </div>
                </div>
        </div>
    )
}

export default Home