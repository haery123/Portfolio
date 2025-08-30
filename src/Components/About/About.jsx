import React from 'react'
import './About.css'
import p_photo from '../../assets/p_photo.jpg' 
import rangoli from '../../assets/rangoli.png'

const About = () => {
  return (
    <div id="about" className='about'>
        <div className="about-title">
            <h1>About Me</h1>
            <img src={rangoli} alt="Rangoli" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={p_photo} alt="Profile" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                <p>Hello, It's pleasure to share about me through this place. I love the creative works and problem solving. I would love to collaborate with you in different platform or projects.</p>
                <p>My passion for frontend development is not only for creating beautiful user interfaces but also for solving complex problems and improving user experiences.</p>
            </div>
            <div className="about-skills">
                <div className="about-skill"><p>HTML & CSS</p><hr style={{width:"70%"}}/></div>
                <div className="about-skill"><p>Javascript</p><hr style={{width:"70%"}}/></div>
                <div className="about-skill"><p>React JS</p><hr style={{width:"60%"}}/></div>
                <div className="about-skill"><p>Node JS</p><hr style={{width:"40%"}}/></div>
                <div className="about-skill"><p>Next JS</p><hr style={{width:"50%"}}/></div>
          </div>
          </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>Internship at Ekbana</h1>
                <p>3 Months</p>
            </div>
            <hr />
            <div className="about-achievement">

                <h1>10+</h1>

                <p>Projects</p>

            </div>

            <hr />
            <div className="about-achievement">

                <h1>6 Months</h1>

                <p>Half a year of experience</p>

            </div>

            <hr />

        </div>     
      
    </div>
  )
}

export default About
