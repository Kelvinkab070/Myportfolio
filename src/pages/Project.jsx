import learn from '../assets/learningapp.png'
import todo from '../assets/todolist.png'
import weather from '../assets/weatherimg.png'
import webdesign from '../assets/SJ Design.png'



const Project = () => {
     const project = [
      {
        img:`${todo}`,
        link:"https://todo-list-mylist.vercel.app/",
        title:"todoList",
        description:'todoList for day to day activities',
        stack:['react.js','javascript','html'],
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
  return (
    <div className='home'>
        

                     {/* ===== Project Section ====== */}
                <section id="project" className="projectSec">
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
                                    <a href={item.link}>Go Live</a>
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
                </section>
    </div>
  )
}

export default Project
