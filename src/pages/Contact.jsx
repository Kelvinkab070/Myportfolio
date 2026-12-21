import React from 'react'
import git from '../assets/github.png'
import x from '../assets/x.png'
import linked from '../assets/linkedin.png'

const Contact = () => {
  return (
    <div className='ContactPage'>
         <h2 className='ContactPage_Reachout'>Reach out</h2>
         <div className='ContactPage_Reachout_line' ></div>
        <section className='contact_section'>
           <div className='contact_section_GetinT'>
              <span className='contact_section_GetinT_span'></span>
              <p>GET IN TOUCH</p>
           </div>
           <p className='contact_section_GetinT_p'>Do you have a project in mind or want to connect? fill out the form bellow</p>
           <form>
              <div className='FormName_flex'>
                 <div className='formdiv_name'>
                   <label>Name;</label>
                   <input type="text" placeholder='enter your full name' />
                 </div>
                 <div className='formdiv_name'>
                   <label>Phone;</label>
                   <input type="number" placeholder='+1234' />
                 </div>
              </div>
              <div className='formEmail'>
                 <label>Email;</label>
                 <input type="email" name="" id="" placeholder='you@xmple.com' />
              </div>
              <div className='formMessage'>
                 <label>Message;</label>
                 <textarea placeholder='whats on your mind' name="" id="">kdkvn</textarea>
              </div>
              <button className='formMessageBtn'>send</button>
           </form>

        </section>

           <div className='ContactPage_Reachout_line'></div>

              <div className="letBp">
                     <p>"welcoming all kinds of web projects, collaboration, entry level frontend roles, internships, freelancing and more!.."</p>
                </div>

            <div id="contact" className="connect">
                               <h2>connect with me via;</h2>
                               <div>
                                 <a href="#email">ayodeleabiodun070@gmail.com</a>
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

export default Contact
